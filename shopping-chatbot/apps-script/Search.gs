/**
 * 지식 검색 — 질문과 관련 있는 시트 행을 골라낸다.
 *
 * 이 파일은 Apps Script 와 Node 양쪽에서 돌아간다. 구글 서비스를 전혀
 * 부르지 않기 때문이다. 그래서 노트북에서 테스트할 수 있고, 테스트한
 * 코드가 그대로 배포된다.
 *
 * 왜 한글에 글자 2개 묶음(바이그램)을 쓰는가:
 * 한국어는 "배송비가" "배송비는" 처럼 조사가 붙어 낱말이 그대로 겹치는
 * 일이 드물다. 낱말만 맞춰보면 "배송비 얼마예요" 가 "배송비는 얼마인가요"
 * 를 못 찾는다. 글자 2개씩 잘라 비교하면 '배송','송비' 가 겹쳐 잡힌다.
 * 형태소 분석기를 쓰면 더 정확하지만 Apps Script 에서는 쓸 수 없다.
 */

/**
 * 점수가 이 값에 못 미치면 아는 게 없다고 보고 사장님께 넘긴다.
 *
 * 0.30 으로 잡은 근거 (test/run.js 실측, 샘플 13문항):
 *   답할 수 있는 질문 10개의 가장 낮은 점수  0.368 (말버릇 낮춤 후 0.436)
 *   답할 수 없는 질문 3개의 가장 높은 점수   0.253 (말버릇 낮춤 후 0.182)
 * 둘 사이를 가른 값이다. 양쪽에 2할쯤 여유가 있다.
 *
 * 주의: 13문항으로 정한 값이다. 업체 자료가 바뀌면 다시 재야 한다.
 * 설치할 때 그 업체 질문으로 test/run.js 를 돌려 확인할 것.
 * 이 값을 올리면 이관이 늘고(답을 못 하고), 내리면 엉뚱한 답이 는다.
 */
var SCORE_FLOOR = 0.30;

/** Gemini 에 넘길 지식 조각 수. 너무 많으면 토큰 비용이 는다. */
var TOP_K = 6;

function normalize_(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .replace(/[^0-9a-z가-힣]+/g, ' ')
    .trim();
}

/** 낱말과 글자 2개 묶음을 함께 만든다. */
function tokens_(s) {
  var text = normalize_(s);
  if (!text) return [];
  var out = [];
  var words = text.split(/\s+/);
  for (var i = 0; i < words.length; i++) {
    var w = words[i];
    if (!w) continue;
    if (w.length >= 2) out.push(w);
    // 한글이 섞인 낱말만 글자 단위로 쪼갠다. 영문·숫자는 그대로 둔다.
    if (/[가-힣]/.test(w)) {
      for (var j = 0; j + 1 < w.length; j++) out.push(w.substr(j, 2));
    }
  }
  return out;
}

/**
 * 질문 끝 말버릇. 이 조각들은 무게를 크게 낮춘다.
 *
 * 왜: 자료가 작으면(FAQ 30줄) "어떻게 되나요" 같은 말도 몇 줄에만 나와서
 * 아래 무게 계산에서 오히려 무겁게 잡힌다. 그래서 "린넨 셔츠 사이즈 어떻게
 * 되나요?" 가 "무료배송 기준이 어떻게 되나요?" 를 1순위로 골랐다(2026-12-12
 * 카카오 실기 확인). 시트만으로 답할 때는 1순위를 그대로 쓰므로 틀린 답이 나갔다.
 * '얼마' '언제' '며칠' 처럼 뜻이 있는 말은 넣지 않는다.
 */
var FILLER_PHRASES = [
  '어떻게 되나요', '어떻게 하나요', '어떤가요', '어떤 게', '무엇인가요', '뭔가요', '뭐예요',
  '알려주세요', '알려 주세요', '궁금해요', '궁금합니다', '있나요', '있어요', '없나요',
  '하나요', '되나요', '되요', '돼요', '인가요', '건가요', '가요', '나요', '할 수 있나요',
  '해주세요', '주세요', '싶어요', '싶은데요', '입니다', '이에요', '예요'
];
var FILLER_WEIGHT = 0.15;
var FILLER_ = null;
function filler_() {
  if (FILLER_) return FILLER_;
  FILLER_ = {};
  for (var i = 0; i < FILLER_PHRASES.length; i++) {
    var ts = tokens_(FILLER_PHRASES[i]);
    for (var j = 0; j < ts.length; j++) FILLER_[ts[j]] = 1;
  }
  return FILLER_;
}

function countBy_(list) {
  var m = {};
  for (var i = 0; i < list.length; i++) m[list[i]] = (m[list[i]] || 0) + 1;
  return m;
}

/**
 * 조각마다 무게를 매긴다. 여러 문서에 흔히 나오는 조각일수록 가볍다.
 *
 * 이게 없으면 "나요", "가요", "하시" 같은 말버릇 조각이 아무 문서에나
 * 걸려 점수를 올린다. 그래서 "도매로 100개 사면 단가가 얼마인가요" 처럼
 * 자료에 아예 없는 질문도 점수가 붙어 답할 수 있는 것처럼 보였다.
 *
 * 어느 문서에도 없는 조각('도매', '단가')은 무게가 가장 크다. 그래서
 * 그런 조각을 못 맞히면 점수가 크게 깎인다 — 모르는 질문이 제대로 걸러진다.
 */
function buildWeights_(docs) {
  var df = {};
  for (var i = 0; i < docs.length; i++) {
    var seen = {};
    var ts = tokens_(docs[i].title + ' ' + docs[i].text);
    for (var j = 0; j < ts.length; j++) {
      if (!seen[ts[j]]) { seen[ts[j]] = 1; df[ts[j]] = (df[ts[j]] || 0) + 1; }
    }
  }
  var n = docs.length || 1;
  var fill = filler_();
  return function (token) {
    var d = df[token] || 0;
    var w = Math.log((n + 1) / (d + 1)) + 1;   // 안 나오는 조각이 가장 무겁다
    return fill[token] ? w * FILLER_WEIGHT : w;  // 말버릇은 거의 안 친다
  };
}

/**
 * 질문 조각 중 맞은 것들의 무게 합 ÷ 질문 전체 조각의 무게 합. 0~1.
 * 분모를 질문 쪽에 두는 이유: 긴 문서라고 유리해지면 안 된다.
 */
function overlap_(qTokens, docTokens, weight) {
  if (!qTokens.length) return 0;
  var doc = countBy_(docTokens);
  var hit = 0, all = 0;
  var counted = {};
  for (var i = 0; i < qTokens.length; i++) {
    var t = qTokens[i];
    if (counted[t]) continue;
    counted[t] = 1;
    var w = weight(t);
    all += w;
    if (doc[t]) hit += w;
  }
  return all ? hit / all : 0;
}

/**
 * @param question 손님 질문
 * @param docs [{id, kind, title, text}] — 시트에서 읽어 만든 지식 조각
 * @return {hits:[{doc, score}], top: number}
 */
function searchKnowledge(question, docs) {
  var q = tokens_(question);
  var weight = buildWeights_(docs);
  var scored = [];
  for (var i = 0; i < docs.length; i++) {
    var d = docs[i];
    var titleScore = overlap_(q, tokens_(d.title), weight);
    var bodyScore = overlap_(q, tokens_(d.title + ' ' + d.text), weight);
    // 제목이 맞으면 더 쳐준다. FAQ 질문란이 제목으로 들어오기 때문이다.
    var score = Math.max(bodyScore, titleScore * 1.15);
    if (score > 0) scored.push({ doc: d, score: score });
  }
  scored.sort(function (a, b) { return b.score - a.score; });
  var hits = scored.slice(0, TOP_K);
  return { hits: hits, top: hits.length ? hits[0].score : 0 };
}

/**
 * 답할 수 있는 질문인가.
 * 여기서 거르는 것은 1차 관문일 뿐이다. 2차 관문은 Gemini 가
 * 근거가 없을 때 돌려주는 모름 표시다. 둘 중 하나라도 걸리면 이관한다.
 */
function isGrounded(result) {
  return result.top >= SCORE_FLOOR;
}

// Node 테스트에서 쓰기 위한 내보내기. Apps Script 에서는 module 이 없으므로 건너뛴다.
if (typeof module !== 'undefined') {
  module.exports = {
    searchKnowledge: searchKnowledge,
    isGrounded: isGrounded,
    tokens_: tokens_,
    FILLER_WEIGHT: FILLER_WEIGHT,
    SCORE_FLOOR: SCORE_FLOOR,
    TOP_K: TOP_K
  };
}
