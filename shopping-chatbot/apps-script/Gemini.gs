/**
 * Gemini 호출.
 *
 * 지침의 핵심은 두 가지다.
 *  - 준 자료 밖의 내용을 지어내지 않는다
 *  - 자료가 모자라면 정해진 표시를 돌려준다. 그 표시가 보이면 이관한다
 *
 * 검색 점수만으로 거르면 "비슷한 낱말이 있지만 답은 없는" 질문이 새어
 * 나간다. 모델이 직접 모른다고 말하게 하는 관문이 하나 더 필요하다.
 */

/** 모델이 모를 때 돌려주는 표시. 손님에게는 보이지 않는다. */
var UNKNOWN_MARK = '[근거없음]';

function buildPrompt(question, hits, settings) {
  var lines = [];
  lines.push('당신은 "' + (settings['가게이름'] || '우리 가게') + '" 의 문의 응대 담당입니다.');
  lines.push('');
  lines.push('말투: ' + (settings['말투'] || '정중한 존댓말을 씁니다.'));
  lines.push('지켜야 할 것: ' + (settings['금지사항'] || '모르는 내용을 추측해서 답하지 않습니다.'));
  lines.push('답변은 ' + (settings['답변 최대 길이'] || 400) + '자 이내로 씁니다.');
  lines.push('');
  lines.push('아래 [자료] 에 있는 내용만으로 답하십시오.');
  lines.push('자료에 없는 것은 추측하지 말고, 그 경우 다른 말 없이 ' + UNKNOWN_MARK + ' 만 쓰십시오.');
  lines.push('가격·기간·금액은 자료에 적힌 숫자를 그대로 쓰십시오.');
  lines.push('');
  lines.push('[자료]');
  for (var i = 0; i < hits.length; i++) {
    var d = hits[i].doc;
    lines.push('- (' + d.kind + ') ' + d.title + ': ' + d.text);
  }
  lines.push('');
  lines.push('[손님 질문]');
  lines.push(question);
  return lines.join('\n');
}

function callGemini(prompt) {
  var key = PropertiesService.getScriptProperties().getProperty(PROP_API_KEY);
  if (!key) throw new Error('스크립트 속성에 ' + PROP_API_KEY + ' 가 없습니다. INSTALL.md 를 보세요.');

  var url = 'https://generativelanguage.googleapis.com/v1beta/models/'
          + GEMINI_MODEL + ':generateContent';
  var res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json; charset=utf-8',
    headers: { 'x-goog-api-key': key },
    payload: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2 }
    }),
    muteHttpExceptions: true
  });

  var code = res.getResponseCode();
  var body = res.getContentText();
  if (code === 429) throw new Error('Gemini 사용 한도에 걸렸습니다. 잠시 후 다시 시도해 주세요.');
  if (code === 401 || code === 403) throw new Error('Gemini 키가 올바르지 않습니다. 스크립트 속성을 확인하세요.');
  if (code >= 400) throw new Error('Gemini 오류 ' + code + ': ' + body.substring(0, 160));

  var json = JSON.parse(body);
  var parts = ((json.candidates || [])[0] || {}).content;
  parts = parts ? parts.parts || [] : [];
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].text) return parts[i].text.trim();
  }
  throw new Error('Gemini 응답에 글이 없습니다.');
}

/**
 * Gemini 연결 확인 — 편집기에서 실행하고 '실행 로그'를 본다. (INSTALL-KAKAO.md 6-1)
 * 키 값은 어디에도 찍지 않는다. 키가 있는지, 응답 코드·시간·답 앞부분만 남긴다.
 */
function checkGemini() {
  var lines = [];
  var key = PropertiesService.getScriptProperties().getProperty(PROP_API_KEY);
  lines.push('키 저장: ' + (key ? '있음 (' + key.length + '자)' : '없음 → 스크립트 속성에 ' + PROP_API_KEY + ' 추가'));
  lines.push('모델: ' + GEMINI_MODEL);
  if (!key) { Logger.log(lines.join('\n')); return lines.join('\n'); }

  var qs = ['린넨 셔츠 사이즈 어떻게 되나요?', '배송비 얼마예요?'];
  var docs = loadKnowledge();
  var settings = readSettings();
  qs.forEach(function (q) {
    var t0 = Date.now();
    try {
      var found = searchKnowledge(q, docs);
      var a = callGemini(buildPrompt(q, found.hits, settings));
      lines.push('성공 ' + (Date.now() - t0) + 'ms  ' + q + '  →  ' + a.substring(0, 60));
    } catch (e) {
      lines.push('실패 ' + (Date.now() - t0) + 'ms  ' + q + '  →  ' + String(e.message || e).substring(0, 120));
    }
  });
  lines.push('카카오 기준: 성공 시간이 2,500ms 를 자주 넘으면 카카오에서는 시트 원문 답(빠른답변)이나 늦음 안내가 나간다.');
  Logger.log(lines.join('\n'));
  return lines.join('\n');
}
