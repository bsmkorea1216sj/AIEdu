/**
 * 응답 속도 — 시트 읽기 캐시와 주기적 깨우기.
 *
 * 문제 (2026-12-12 측정): 한동안 안 쓰다가 처음 들어온 질문은 카카오 중계 경유 5.1초.
 * 중계의 안전 컷(4.5초)에 걸려 "답변이 늦어지고 있습니다" 가 나갔다. 이어진 질문은 3.1~3.9초.
 *
 * 대책 두 가지:
 *  1) 설정·지식 탭 읽기를 5분 동안 캐시한다. 질문마다 시트 네 탭을 다시 읽지 않는다.
 *     대신 시트를 고치면 최대 5분 뒤에 반영된다. 바로 반영하려면 clearKnowledgeCache 실행.
 *     질문로그 탭은 캐시하지 않는다(리포트가 늦어지면 안 됨).
 *  2) 5분마다 깨운다. **권장: Cloudflare 중계의 Cron(relay/worker.js scheduled, INSTALL-KAKAO 4-1).**
 *     중계가 웹 앱을 user.id = keep-warm 빈 말로 부르면 Kakao.gs 가 지식 캐시도 채운다.
 *     아래 keepWarm/installKeepWarm(Apps Script 시간 트리거)은 대안이다. 2026-12-12 하루상점에서는
 *     (a) 트리거 관리 권한(script.scriptapp)이 승인 화면에 안 떠서 설치가 실패했고,
 *     (b) 트리거 안에서 ScriptApp.getService().getUrl() 이 /exec 가 아닌 주소를 돌려줘 401 이 났다.
 *     쓰려면 매니페스트에 script.scriptapp 범위를 넣고, 스크립트 속성 WEBAPP_URL 에 /exec 주소를 넣는다.
 *
 * 비용: 하루 288회 실행, 회당 2~4초 → 트리거 실행 시간 하루 약 10~20분.
 *       무료 구글 계정의 트리거 실행 한도(하루 90분) 안이다.
 */
var KNOWLEDGE_CACHE_SEC = 300;
var CACHE_MAX_CHARS = 90000; // CacheService 한 항목 100KB 한도보다 조금 작게

function cached_(key, load) {
  var cache = CacheService.getScriptCache();
  var hit = cache.get(key);
  if (hit) {
    try { return JSON.parse(hit); } catch (e) { /* 깨진 캐시는 무시하고 새로 읽는다 */ }
  }
  var value = load();
  try {
    var s = JSON.stringify(value);
    if (s.length < CACHE_MAX_CHARS) cache.put(key, s, KNOWLEDGE_CACHE_SEC);
  } catch (e) { /* 캐시 실패해도 답은 한다 */ }
  return value;
}

/** 설정 탭을 {항목: 값} 으로 (5분 캐시). */
function readSettings() {
  return cached_('settings', readSettingsRaw_);
}

/** 검색용 지식 조각 (5분 캐시). */
function loadKnowledge() {
  return cached_('knowledge', loadKnowledgeRaw_);
}

/** 시트를 고친 뒤 바로 반영하고 싶을 때 편집기에서 실행. */
function clearKnowledgeCache() {
  CacheService.getScriptCache().removeAll(['settings', 'knowledge']);
}

/** 5분마다 트리거가 부른다. 캐시를 새로 채우고 웹 앱을 한 번 깨운다. */
function keepWarm() {
  var t0 = Date.now();
  clearKnowledgeCache();
  readSettings();
  loadKnowledge();
  var url = PropertiesService.getScriptProperties().getProperty('WEBAPP_URL') || ScriptApp.getService().getUrl();
  var code = '-';
  if (url) {
    // 빈 말 → 인사말만 돌려준다. 질문로그·Gemini·메일을 건드리지 않는다.
    var res = UrlFetchApp.fetch(url, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ userRequest: { utterance: '', user: { id: 'keep-warm' } } })
    });
    code = res.getResponseCode();
  }
  Logger.log('keepWarm ' + (Date.now() - t0) + 'ms, 웹앱 응답 ' + code + ', 주소 ' + (url ? (/\/exec$/.test(url) ? '/exec' : '기타') : '없음'));
}

/** 편집기에서 한 번 실행: keepWarm 5분 트리거를 (중복 없이) 만든다. */
function installKeepWarm() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'keepWarm') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('keepWarm').timeBased().everyMinutes(5).create();
  keepWarm();
}

/** 끄고 싶을 때 편집기에서 실행. */
function removeKeepWarm() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'keepWarm') ScriptApp.deleteTrigger(t);
  });
}
