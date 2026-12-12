/**
 * 웹앱 입구와 답변 흐름.
 *
 * 흐름:
 *   질문 → 시트 검색 → 점수 낮으면 이관
 *        → Gemini 호출 → 모델이 근거없음 표시를 주면 이관
 *        → 답변 + 로그
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('chat')
    .setTitle('문의 응대')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * 카카오톡 채널(오픈빌더 스킬)이 POST 로 부르는 입구. 웹 챗봇의 doGet 은 그대로다.
 * 변환은 Kakao.gs 가 맡는다.
 */
function doPost(e) {
  return kakaoDoPost_(e);
}

/** 이번 실행에서 로그에 붙일 표시 (예: '카카오 u:1a2b3c'). 실행마다 새로 시작된다. */
var REQUEST_TAG_ = '';

/**
 * 채팅 화면이 부르는 함수. google.script.run 으로 들어온다.
 *
 * opts (선택, 카카오 입구에서만 씀):
 *   tag          — 질문로그·이관 기록에 붙일 표시
 *   geminiCutoff — 이 시각(ms)이 지났으면 Gemini 를 부르지 않고 시트 원문으로 답한다.
 *                  카카오는 5초 안에 답해야 해서 둔 장치다.
 */
function askBot(question, opts) {
  opts = opts || {};
  REQUEST_TAG_ = opts.tag ? String(opts.tag) : '';
  question = String(question || '').trim();
  if (!question) return { ok: false, text: '질문을 입력해 주세요.' };

  var settings = readSettings();
  try {
    var docs = loadKnowledge();
    var found = searchKnowledge(question, docs);

    // 1차 관문: 시트에 비슷한 내용조차 없다
    if (!isGrounded(found)) {
      return escalate_(question, settings, '검색 결과 없음', found);
    }

    // 키가 아직 없으면 미리보기 모드: Gemini 대신 검색 1순위 자료 원문으로 답한다.
    // 설치 직후 시연용이다. 키를 넣는 순간 자동으로 정상 모드가 된다.
    if (!hasApiKey_()) {
      var raw = sheetAnswer_(found);
      logQuestion_(question, '미리보기', found, raw);
      return { ok: true, text: raw, sources: sourceIds_(found), preview: true };
    }

    // 시간이 모자라면(카카오 5초 제한) Gemini 를 건너뛰고 시트 원문으로 답한다
    if (opts.geminiCutoff && Date.now() > opts.geminiCutoff) {
      var quick = sheetAnswer_(found);
      logQuestion_(question, '빠른답변', found, quick);
      return { ok: true, text: quick, sources: sourceIds_(found), fast: true };
    }

    var answer = callGemini(buildPrompt(question, found.hits, settings));

    // 2차 관문: 자료는 걸렸지만 답할 근거가 아니었다
    if (answer.indexOf(UNKNOWN_MARK) >= 0) {
      return escalate_(question, settings, '모델이 근거 없다고 판단', found);
    }

    logQuestion_(question, '답변', found, answer);
    return { ok: true, text: answer, sources: sourceIds_(found) };

  } catch (e) {
    // 오류는 지어낸 답보다 낫다. 손님에게는 짧게, 로그에는 그대로.
    logQuestion_(question, '오류', null, String(e.message || e));
    return { ok: false, text: '지금 답변을 드리기 어렵습니다. 잠시 후 다시 시도해 주세요.' };
  }
}

/** 검색 1순위 자료 원문으로 만든 답. Gemini 없이 바로 낼 수 있다. */
function sheetAnswer_(found) {
  var top = found.hits[0].doc;
  return '고객님, ' + (top.kind === '상품' ? top.title + ' — ' + top.text : top.text);
}

function hasApiKey_() {
  return !!PropertiesService.getScriptProperties().getProperty(PROP_API_KEY);
}

function sourceIds_(found) {
  return found.hits.map(function (h) { return h.doc.id; });
}

/** 사장님께 넘긴다. 시트에 적고 메일로 알린다. */
function escalate_(question, settings, why, found) {
  var now = new Date();
  try {
    sheet_(TAB.escalation).appendRow([
      now, question, why + (REQUEST_TAG_ ? ' [' + REQUEST_TAG_ + ']' : ''),
      found ? found.top.toFixed(3) : '', '미처리', ''
    ]);
  } catch (e) { /* 이관 탭이 없어도 답변 흐름은 멈추지 않는다 */ }

  var to = settings['이관 알림 이메일'];
  if (to) {
    try {
      MailApp.sendEmail({
        to: String(to),
        subject: '[' + (settings['가게이름'] || '챗봇') + '] 답변하지 못한 문의',
        body: '손님 질문: ' + question + '\n사유: ' + why + '\n시각: ' + now
            + '\n\n시트의 ' + TAB.escalation + ' 탭에서 처리하실 수 있습니다.'
      });
    } catch (e) { /* 메일 한도 초과 등 — 시트 기록은 이미 남았다 */ }
  }

  logQuestion_(question, '이관', found, why);
  return {
    ok: true,
    escalated: true,
    text: settings['이관 안내문'] || '죄송합니다, 사장님께 전달해 두었습니다.'
  };
}

/** 질문을 모두 쌓는다. 자주 묻는 질문 리포트의 재료이자 유지보수의 근거다. */
function logQuestion_(question, kind, found, note) {
  try {
    sheet_(TAB.log).appendRow([
      new Date(), question, kind,
      found ? found.top.toFixed(3) : '',
      found ? sourceIds_(found).join(', ') : '',
      ((REQUEST_TAG_ ? '[' + REQUEST_TAG_ + '] ' : '') + String(note || '')).substring(0, 500)
    ]);
  } catch (e) { /* 로그 실패로 답변을 막지 않는다 */ }
}

/**
 * 자주 묻는 질문 집계. 메뉴에서 실행한다.
 * 이관된 질문이 많은 주제가 곧 시트에 추가해야 할 지식이다.
 */
function buildReport() {
  var rows = readTab_(TAB.log);
  var byKind = {};
  var escalated = {};
  rows.forEach(function (r) {
    var kind = String(r['구분'] || '');
    byKind[kind] = (byKind[kind] || 0) + 1;
    if (kind === '이관') {
      var q = String(r['질문'] || '').trim();
      escalated[q] = (escalated[q] || 0) + 1;
    }
  });
  var list = Object.keys(escalated).map(function (q) {
    return { question: q, count: escalated[q] };
  }).sort(function (a, b) { return b.count - a.count; });

  var lines = ['질문 ' + rows.length + '건'];
  Object.keys(byKind).forEach(function (k) { lines.push('  ' + k + ' ' + byKind[k] + '건'); });
  lines.push('');
  lines.push('답하지 못한 질문 (많은 순) — 이 주제를 시트에 추가하면 됩니다');
  list.slice(0, 20).forEach(function (x) { lines.push('  ' + x.count + '회  ' + x.question); });

  var text = lines.join('\n');
  var ui = ui_();
  if (ui) ui.alert(text); else Logger.log(text);
  return text;
}

/** 시트에 붙은 스크립트일 때만 메뉴가 생긴다. 독립 스크립트에는 메뉴가 없다. */
function onOpen() {
  var ui = ui_();
  if (!ui) return;
  ui.createMenu('챗봇')
    .addItem('질문 리포트 보기', 'buildReport')
    .addItem('필요한 탭 만들기', 'setupTabs')
    .addToUi();
}

/**
 * 화면(메뉴·알림창)을 쓸 수 있으면 돌려주고, 아니면 null.
 *
 * 독립 스크립트에는 붙은 시트가 없어 getUi() 가 예외를 던진다.
 * 그것 때문에 전체가 멈추면 안 된다. 메뉴는 곁다리이고 웹앱이 본체다.
 */
function ui_() {
  try { return SpreadsheetApp.getUi(); } catch (e) { return null; }
}

/**
 * 로그·이관 탭이 없으면 만든다. 설치할 때 한 번 실행한다.
 * 메뉴에서도, 편집기에서 직접 실행해도 된다.
 */
function setupTabs() {
  var ss = book_();
  var made = [];
  if (!ss.getSheetByName(TAB.log)) {
    ss.insertSheet(TAB.log).appendRow(['시각', '질문', '구분', '점수', '근거', '메모']);
    made.push(TAB.log);
  }
  if (!ss.getSheetByName(TAB.escalation)) {
    ss.insertSheet(TAB.escalation).appendRow(['시각', '질문', '사유', '점수', '처리상태', '사장님 답변']);
    made.push(TAB.escalation);
  }
  var msg = made.length ? ('만든 탭: ' + made.join(', ')) : '필요한 탭이 이미 모두 있습니다.';
  var ui = ui_();
  if (ui) ui.alert(msg); else Logger.log(msg);
  return msg;
}
