/**
 * 카카오톡 채널 챗봇 연결 (카카오 i 오픈빌더 스킬 서버).
 *
 * 웹 챗봇과 같은 두뇌(askBot)를 쓴다. 여기서는 카카오가 보낸 JSON 을
 * 질문으로 바꾸고, 답을 카카오 응답 형식(스킬 응답 v2.0)으로 바꾸는 일만 한다.
 *
 * 공식 문서 (2026-12-12 확인):
 *   요청·응답 형식  https://kakaobusiness.gitbook.io/main/tool/chatbot/skill_guide/answer_json_format
 *   스킬 만들기     https://kakaobusiness.gitbook.io/main/tool/chatbot/skill_guide/make_skill
 *   콜백            https://kakaobusiness.gitbook.io/main/tool/chatbot/skill_guide/ai_chatbot_callback_guide
 *
 * 지킬 제한 (공식 문서 기준):
 *   - 스킬 서버는 5초 안에 답해야 한다
 *   - outputs 는 1~3개, simpleText 는 1000자까지 (500자 넘으면 '전체 보기'로 접힘)
 *   - quickReplies 는 10개까지
 */

/** 오픈빌더 응답 제한 5초 중, Gemini 를 부를지 판단할 때 쓰는 예산(밀리초). */
var KAKAO_TIME_LIMIT_MS = 5000;
/** 이 시간이 지나 있으면 Gemini 를 부르지 않고 시트 원문으로 바로 답한다. */
var KAKAO_GEMINI_CUTOFF_MS = 1500;

var KAKAO_TEXT_MAX = 1000;
var KAKAO_OUTPUTS_MAX = 3;
var KAKAO_QUICK_MAX = 10;
/** 빠른 답변 버튼 글자 수. 공식 문서에 quickReplies 라벨 한도가 명시돼 있지 않아
 *  버튼 라벨 한도(14자)에 맞춘다. */
var KAKAO_QUICK_LABEL_MAX = 14;

/** 웹 채팅 화면의 빠른 질문과 같은 목록. 설정 탭 '빠른 질문' 이 있으면 그걸 쓴다(줄바꿈 구분). */
var KAKAO_DEFAULT_QUICK = ['배송비 얼마예요?', '반품은 며칠 안에 해야 하나요?', '제주도 배송되나요?'];

/** 카카오 요청 본문에서 필요한 것만 꺼낸다. 형식이 아니면 null. */
function parseKakaoRequest(body) {
  if (!body || typeof body !== 'object' || !body.userRequest) return null;
  var ur = body.userRequest;
  return {
    utterance: String(ur.utterance || '').trim(),
    userId: ur.user && ur.user.id ? String(ur.user.id) : '',
    callbackUrl: ur.callbackUrl ? String(ur.callbackUrl) : ''
  };
}

/** 긴 글을 카카오 말풍선 한도에 맞게 나눈다. 문장 끝(. ! ? 줄바꿈)에서 우선 자른다. */
function splitForKakao(text, max, count) {
  max = max || KAKAO_TEXT_MAX;
  count = count || KAKAO_OUTPUTS_MAX;
  text = String(text || '').trim();
  var parts = [];
  while (text.length > max && parts.length < count - 1) {
    var cut = -1;
    var seps = ['\n', '. ', '! ', '? ', '다. ', '요. '];
    for (var i = 0; i < seps.length; i++) {
      var at = text.lastIndexOf(seps[i], max - 1);
      if (at > max * 0.5) cut = Math.max(cut, at + seps[i].length);
    }
    if (cut <= 0) cut = max;
    parts.push(text.substring(0, cut).trim());
    text = text.substring(cut).trim();
  }
  if (text.length > max) text = text.substring(0, max - 1) + '…';
  if (text) parts.push(text);
  return parts;
}

/** 빠른 답변 버튼 목록. 누르면 그 질문이 그대로 다시 들어온다. */
function kakaoQuickReplies(questions) {
  var out = [];
  for (var i = 0; i < questions.length && out.length < KAKAO_QUICK_MAX; i++) {
    var q = String(questions[i] || '').trim();
    if (!q) continue;
    var label = q.length > KAKAO_QUICK_LABEL_MAX ? q.substring(0, KAKAO_QUICK_LABEL_MAX - 1) + '…' : q;
    out.push({ label: label, action: 'message', messageText: q });
  }
  return out;
}

/** 설정 탭에서 빠른 질문 목록을 정한다. */
function kakaoQuestions_(settings) {
  var raw = settings && settings['빠른 질문'];
  if (raw) {
    var list = String(raw).split(/\n|\|/).map(function (s) { return s.trim(); }).filter(String);
    if (list.length) return list;
  }
  return KAKAO_DEFAULT_QUICK;
}

/**
 * askBot 결과를 카카오 응답 JSON 으로 바꾼다.
 * 이관이면 안내문 뒤에 "사장님께 전달했습니다" 를 한 번 더 분명히 붙인다.
 */
function buildKakaoResponse(result, questions) {
  result = result || {};
  var text = String(result.text || '지금 답변을 드리기 어렵습니다. 잠시 후 다시 시도해 주세요.');
  if (result.escalated && text.indexOf('전달') < 0) {
    text += '\n\n사장님께 전달했습니다. 확인 후 안내드리겠습니다.';
  }
  var outputs = splitForKakao(text).map(function (t) { return { simpleText: { text: t } }; });
  var res = { version: '2.0', template: { outputs: outputs } };
  var quick = kakaoQuickReplies(questions || KAKAO_DEFAULT_QUICK);
  if (quick.length) res.template.quickReplies = quick;
  return res;
}

/** 사용자 식별자는 원문 대신 짧은 해시만 남긴다. digest 는 바이트 배열을 돌려주는 함수. */
function hashUserId(id, digest) {
  if (!id) return '';
  var bytes = digest(String(id));
  var hex = '';
  for (var i = 0; i < 6; i++) {
    var b = bytes[i] < 0 ? bytes[i] + 256 : bytes[i];
    hex += (b < 16 ? '0' : '') + b.toString(16);
  }
  return hex;
}

/**
 * doPost 가 부르는 본체. 요청 JSON → 응답 JSON.
 * deps 는 테스트에서 바꿔 끼우기 위한 것 (ask, settings, digest, now).
 */
function handleKakao(body, deps) {
  var start = deps.now();
  var req = parseKakaoRequest(body);
  if (!req) return { version: '2.0', template: { outputs: [{ simpleText: { text: '요청 형식을 읽지 못했습니다.' } }] } };

  var settings = {};
  try { settings = deps.settings() || {}; } catch (e) { /* 설정을 못 읽어도 기본값으로 답한다 */ }
  var questions = kakaoQuestions_(settings);

  if (!req.utterance) {
    return buildKakaoResponse({ text: settings['인사말'] || '안녕하세요. 무엇을 도와드릴까요?' }, questions);
  }

  var tag = '카카오' + (req.userId ? ' u:' + hashUserId(req.userId, deps.digest) : '');
  var result = deps.ask(req.utterance, {
    tag: tag,
    // 이 시각이 지나 있으면 Gemini 대신 시트 원문으로 답한다 (5초 제한 대비)
    geminiCutoff: start + KAKAO_GEMINI_CUTOFF_MS
  });
  var res = buildKakaoResponse(result, questions);
  res.data = { elapsedMs: deps.now() - start };
  return res;
}

/* ── Apps Script 쪽 연결 ─────────────────────────────────────────── */

/** Code.gs 의 doPost 에서 부른다. */
function kakaoDoPost_(e) {
  var body = null;
  try { body = JSON.parse(e && e.postData ? e.postData.contents : ''); } catch (err) { body = null; }
  // 깨우기 호출(Cloudflare 5분 크론, user.id = keep-warm) 이면 지식 캐시도 채운다 (Warm.gs)
  if (body && body.userRequest && body.userRequest.user && body.userRequest.user.id === 'keep-warm') {
    try { loadKnowledge(); } catch (err2) { /* 무시 */ }
  }
  var res = handleKakao(body, {
    now: function () { return Date.now(); },
    settings: readSettings,
    ask: askBot,
    digest: function (s) {
      return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8);
    }
  });
  return ContentService.createTextOutput(JSON.stringify(res))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * 편집기에서 실행해 응답 시간을 잰다. 결과는 실행 로그에 나온다.
 * 웹 주소를 거치는 시간(카카오→구글 서버)은 빠져 있으므로, 실제는 이보다 조금 더 걸린다.
 */
function measureKakaoLatency() {
  var qs = ['배송비 얼마예요?', '린넨 셔츠 사이즈 어떻게 되나요?', '도매로 100개 구매하면 단가가 얼마인가요?'];
  var lines = [];
  qs.forEach(function (q) {
    var t0 = Date.now();
    var out = kakaoDoPost_({ postData: { contents: JSON.stringify({
      userRequest: { utterance: q, user: { id: 'latency-test' } }
    }) } });
    var json = JSON.parse(out.getContent());
    lines.push((Date.now() - t0) + 'ms  ' + q + '  →  ' + json.template.outputs[0].simpleText.text.substring(0, 40));
  });
  Logger.log(lines.join('\n'));
  return lines.join('\n');
}

// Node 테스트용 내보내기. Apps Script 에서는 module 이 없으므로 건너뛴다.
if (typeof module !== 'undefined') {
  module.exports = {
    parseKakaoRequest: parseKakaoRequest,
    splitForKakao: splitForKakao,
    kakaoQuickReplies: kakaoQuickReplies,
    buildKakaoResponse: buildKakaoResponse,
    hashUserId: hashUserId,
    handleKakao: handleKakao,
    KAKAO_TEXT_MAX: KAKAO_TEXT_MAX,
    KAKAO_DEFAULT_QUICK: KAKAO_DEFAULT_QUICK
  };
}
