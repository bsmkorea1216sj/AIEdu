/**
 * 시트 탭 이름과 설정. 업체마다 다를 수 있으니 여기 한 곳만 고친다.
 *
 * API 키는 여기 넣지 않는다. 시트는 사장님이 직원과 공유하기도 해서
 * 시트에 둔 키는 새어 나간다. 키는 스크립트 속성에만 둔다.
 */

var TAB = {
  products: '상품',
  policies: '규정',
  faq: 'FAQ',
  settings: '설정',
  log: '질문로그',
  escalation: '이관'
};

/** 스크립트 속성 키 이름 */
var PROP_API_KEY = 'GEMINI_API_KEY';

/**
 * 지식 시트 ID.
 *
 * 시트에 붙은 스크립트(확장 프로그램 → Apps Script)면 비워 두면 된다.
 * 독립 스크립트로 올릴 때는 여기에 시트 ID 를 넣어야 한다.
 * 스크립트 속성 SHEET_ID 가 있으면 그 값을 먼저 쓴다.
 */
var SHEET_ID = '';

function book_() {
  var id = '';
  try {
    id = PropertiesService.getScriptProperties().getProperty('SHEET_ID') || '';
  } catch (e) { /* 속성을 못 읽어도 아래 상수로 간다 */ }
  if (!id) id = SHEET_ID;

  if (id) {
    try {
      return SpreadsheetApp.openById(id);
    } catch (e) {
      throw new Error('시트를 열지 못했습니다. SHEET_ID 가 맞는지, 이 계정에 '
                    + '열람 권한이 있는지 확인하세요. (' + id + ')');
    }
  }
  // 시트에 붙은 스크립트면 여기로 온다
  var active = SpreadsheetApp.getActive();
  if (!active) {
    throw new Error('시트를 찾지 못했습니다. 이 스크립트는 시트에 붙어 있지 않습니다. '
                  + '스크립트 속성에 SHEET_ID 를 넣거나, 시트에서 '
                  + '[확장 프로그램 → Apps Script] 로 다시 여세요.');
  }
  return active;
}

/** Gemini 모델. 바뀌면 여기만 고친다. 마지막 확인 2026-12-12. */
var GEMINI_MODEL = 'gemini-3.8-flash';

function sheet_(name) {
  var ss = book_();
  var sh = ss.getSheetByName(name);
  if (!sh) throw new Error('시트 탭을 찾지 못했습니다: ' + name);
  return sh;
}

/** 첫 줄을 제목으로 보고 {열이름: 값} 목록으로 읽는다. */
function readTab_(name) {
  var sh = sheet_(name);
  var values = sh.getDataRange().getValues();
  if (values.length < 2) return [];
  var head = values[0];
  var rows = [];
  for (var r = 1; r < values.length; r++) {
    var row = {};
    var empty = true;
    for (var c = 0; c < head.length; c++) {
      var key = String(head[c]).trim();
      if (!key) continue;
      row[key] = values[r][c];
      if (String(values[r][c]).trim()) empty = false;
    }
    if (!empty) rows.push(row);
  }
  return rows;
}

/** 설정 탭을 {항목: 값} 으로. */
function readSettingsRaw_() {
  var rows = readTab_(TAB.settings);
  var out = {};
  for (var i = 0; i < rows.length; i++) {
    out[String(rows[i]['항목']).trim()] = rows[i]['값'];
  }
  return out;
}

/**
 * 세 탭을 읽어 검색용 지식 조각으로 만든다.
 * 조각 하나가 시트 한 행이다. 그래야 답변 근거를 행 단위로 댈 수 있다.
 */
function loadKnowledgeRaw_() {
  var docs = [];

  readTab_(TAB.products).forEach(function (r) {
    docs.push({
      id: '상품/' + r['상품코드'],
      kind: '상품',
      title: String(r['상품명'] || ''),
      text: ['분류 ' + r['분류'], '가격 ' + r['가격'] + '원', '옵션 ' + r['옵션'],
             '재고 ' + r['재고'], r['상세설명']].join('. ')
    });
  });

  readTab_(TAB.policies).forEach(function (r, i) {
    docs.push({
      id: '규정/' + (i + 1),
      kind: '규정',
      title: String(r['항목'] || ''),
      text: String(r['내용'] || '')
    });
  });

  readTab_(TAB.faq).forEach(function (r, i) {
    docs.push({
      id: 'FAQ/' + (i + 1),
      kind: 'FAQ',
      title: String(r['질문'] || ''),
      text: String(r['답변'] || '')
    });
  });

  return docs;
}
