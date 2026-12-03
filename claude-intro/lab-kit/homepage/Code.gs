/**
 * 나만의 업무 홈페이지 — Apps Script 서버 코드 (5교시 참고용 완성본)
 *
 * 준비: 구글시트에 '홈' 탭(홈페이지_콘텐츠.csv)과 '데이터' 탭(내 트랙 CSV)을 만든다.
 * 사용: 시트 메뉴 [확장 프로그램 → Apps Script] → 이 코드를 Code.gs에 붙여넣기
 *       → [+] → HTML → 이름 'Index' → Index.html 붙여넣기 → 저장
 *       → [배포 → 새 배포 → 웹 앱] → 내 홈페이지 URL
 */

/** 웹앱 주소로 들어오면 Index.html 화면을 돌려준다 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('나만의 업무 홈페이지')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** 화면(Index.html)이 google.script.run 으로 부르는 함수: 두 탭을 한 번에 읽어 돌려준다 */
function getSiteData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    content: readSheet_(ss, '홈'),
    data: readSheet_(ss, '데이터'),
    updatedAt: Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm'),
  };
}

/** 탭 하나를 [{열이름: 값}, ...] 목록으로 바꾼다. 화면에 보이는 그대로(문자)를 읽는다 */
function readSheet_(ss, name) {
  const sheet = ss.getSheetByName(name);
  if (!sheet) return [];
  const values = sheet.getDataRange().getDisplayValues();
  const header = values.shift() || [];
  return values
    .filter((row) => row.join('') !== '')
    .map((row) => {
      const obj = {};
      header.forEach((key, i) => (obj[String(key).trim()] = row[i]));
      return obj;
    });
}

/** 편집기에서 실행해 보는 테스트: 보기 → 로그에서 결과 확인 */
function test_getSiteData() {
  const d = getSiteData();
  Logger.log('홈 %s행, 데이터 %s행, 첫 데이터 행: %s', d.content.length, d.data.length, JSON.stringify(d.data[0]));
}
