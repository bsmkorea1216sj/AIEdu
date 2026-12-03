# [5교시] CSV로 나만의 홈페이지 만들기 — 바이브코딩 × Apps Script

[← 가이드북 목차](../README.md) · [웹에서 보기](https://bsmkorea1216sj.github.io/AIEdu/week/2/session/1)

## 이 교시를 마치면

- 바이브코딩으로 원하는 화면을 말로 설명해 UI 설계서(ui-spec.md)를 만들 수 있습니다.
- 트랙 CSV와 콘텐츠 CSV를 구글시트로 가져와 홈페이지의 데이터로 쓸 수 있습니다.
- 클로드가 만든 Apps Script 코드로 웹앱을 배포해 나만의 홈페이지 URL을 만들 수 있습니다.

## 한눈에 보기

1. 태스크 0: 사전 준비 확인
2. 태스크 1: 바이브코딩 작업 공간 만들기
3. 태스크 2: UI 설계 — 바이브코딩으로 화면 설계서 만들기
4. 태스크 3: CSV 데이터 준비 — 템플릿 시트 사본 만들기
5. 태스크 4: Apps Script 연결 — 웹앱 코드 만들기
6. 태스크 5: 웹앱 배포 & 갱신 체험

---

> [!TIP]
> 강의자료 **8쪽 5교시**의 실습과제입니다. 코드를 직접 쓰지 않고 **원하는 화면을 말로 설계(바이브코딩)** 한 뒤, **CSV를 구글시트**에 넣고, 클로드가 만든 **Google Apps Script** 코드로 **웹앱**을 배포합니다. 시트를 고치면 홈페이지가 바로 바뀌는 "나만의 업무 홈페이지"가 결과물입니다.
>
> **수업 순서**: UI 설계 → CSV 데이터 준비 → Apps Script 연결 → 웹앱 배포 → 갱신 체험
>
> **예상 시간**: 약 60분 · **결과물**: `ui-spec.md`, 구글시트(홈·데이터 탭), 홈페이지 웹앱 URL

> [!TIP]
> **📦 준비물 — 5교시 압축파일 한 번에 받기**: [5교시_준비물.zip](https://drive.google.com/file/d/1CYrcrQJbyLNro3HADHxxKYY7eTjHP6S6/view) (열리면 왼쪽 위 **↓ 다운로드** 아이콘을 누릅니다 · [바로 받기](https://drive.google.com/uc?export=download&id=1CYrcrQJbyLNro3HADHxxKYY7eTjHP6S6))
> 미리 내려받아 압축을 한 번에 풀어 두면, 이 교시에 쓰는 파일이 모두 한 폴더에 모입니다. 프로젝트 지식·웹앱·구글시트에 올릴 때 이 폴더에서 파일을 고르면 됩니다.
> - 들어 있는 파일: `홈페이지_콘텐츠.csv` · `UI_설계서_예시.md` · `Code.gs` · `Index.html` · 트랙A·B·C CSV 3종

> [!NOTE]
> **위 준비물 폴더의 파일을 열어 쓰고**, 열기 어려우면 단계 안 회색 상자의 **복사** 버튼으로 복사해 프로젝트와 구글시트에 붙여 넣어도 같습니다.
> - `홈페이지_콘텐츠.csv` - 홈페이지 제목·소개·공지·링크·문의 문구 → 3번 단계
> - 내 트랙 CSV - 준비물 폴더의 `트랙A_…`·`B_…`·`C_…` 중 하나
> - 구글시트 템플릿(트랙별) - 태스크 3에서 **사본 만들기** 한 번
> - `UI_설계서_예시.md` - 태스크 2에서 비교용
> - `Code.gs` · `Index.html` - 막혔을 때 비교하는 참고용 완성본 (태스크 4 끝)

> [!NOTE]
> **🏗️ 오늘 만드는 구조**
>
> | 단계 | 하는 일 | 도구 |
> |---|---|---|
> | 1. UI 설계 | 원하는 화면을 말로 설명 → 화면 설계서 | 클로드 웹 (바이브코딩) |
> | 2. CSV → 구글시트 | 트랙 CSV·콘텐츠 CSV를 탭 2개로 가져오기 | Google Sheets |
> | 3. Apps Script 연결 | 시트를 읽어 화면에 넣는 코드 생성 | 클로드 웹 → Apps Script |
> | 4. 웹앱 배포 | 배포 → 웹 앱 → URL 발급 | Google Apps Script |
>
> 프로그램을 설치하지 않고 **무료 계정**만으로 끝까지 진행합니다. 서버를 따로 빌리지 않아도 됩니다. **구글시트가 데이터베이스, Apps Script가 서버** 역할을 합니다.

> [!NOTE]
> **💡 바이브코딩(Vibe Coding)**
>
> 코드를 외우지 않고 **만들고 싶은 화면과 의도(Vibe)를 말로 지시**하면 AI가 코드를 쓰고, 사람은 화면을 보고 **확인·승인**하는 방식입니다. 오늘은 "어떤 화면이 필요한가"를 먼저 글로 정리(UI 설계)하고, 그 설계서를 근거로 코드를 만들게 합니다. **설계가 구체적일수록 한 번에 원하는 화면이 나옵니다.**

## 태스크 0: 사전 준비 확인

1. 왼쪽 메뉴 **⚙️ 사전 준비**의 체크리스트를 확인합니다. 오늘은 **Claude 계정(무료 가능)** 과 **Google 계정**(구글시트·Apps Script)만 있으면 됩니다.

✅ **태스크 완료**: 계정 준비 상태를 확인했습니다.

## 태스크 1: 바이브코딩 작업 공간 만들기

2. claude.ai에서 **Projects → 새 프로젝트**를 만들고 이름을 `나만의 홈페이지`로 정합니다. (무료 계정은 5개까지이니 필요하면 지난 연습용 프로젝트를 정리합니다.)

3. 프로젝트 **지식 → 텍스트 추가**로 **준비물 폴더의 `홈페이지_콘텐츠.csv`와 내 트랙 CSV**를 하나씩 열어 내용을 붙여 넣거나 **파일 업로드**로 올립니다. 제목은 파일 이름과 같게 적습니다.

<!-- sample: homepage/홈페이지_콘텐츠.csv -->
**📄 홈페이지_콘텐츠.csv** (7줄 · 데이터 6행) · [파일 보기](https://drive.google.com/file/d/16IS50tBPSMW3G8dU7y1F9lzUiA0CPWOF/view)

```csv
구역,제목,내용,링크,순서
헤더,생산관리팀 설비 현황 홈,교대 근무자와 팀장이 함께 보는 우리 팀 홈페이지,,1
소개,우리 팀은,A~D 4개 설비를 하루 4번(08·12·16·20시) 점검합니다. 이 홈페이지는 구글시트의 '데이터' 탭을 그대로 보여 줍니다.,,2
공지,12/15 정기 설비 점검,A-프레스·B-냉각수펌프 라인 정지 (09~17시),,3
공지,C-사출기 히터 부품 입고,12/2 입고 예정. 교체 전까지 2시간마다 온도를 수기로 확인합니다.,,4
링크,점검 판단 기준표,온도·진동 임계치와 조치 기준,https://bsmkorea1216sj.github.io/AIEdu/setup,5
문의,담당자,생산관리팀 김OO (내선 1234),,6
```
<!-- /sample -->

4. 프로젝트 **지침**에 아래를 붙여 넣습니다.

```text
너는 코딩을 모르는 실무자와 함께 Google Apps Script 웹앱을 만드는 개발 파트너야.
- 내가 말로 설명하면 먼저 화면 설계를 정리하고, 내가 승인하면 코드를 만든다
- 코드는 Code.gs와 Index.html 두 파일로, 각각 전체를 한 번에 복사할 수 있게 준다
- 데이터는 구글시트의 '홈' 탭(홈페이지_콘텐츠.csv)과 '데이터' 탭(트랙 CSV)에서 읽는다
- 외부 라이브러리 없이, 빈칸이나 글자 값 때문에 화면이 멈추지 않게 만든다
```

> [!NOTE]
> 바이브코딩은 원래 코딩 도구(Claude Code 등)에서도 하지만, 오늘은 **클로드 웹 대화**로 합니다. 코드는 클로드가 쓰고, 우리는 **복사 → 붙여넣기 → 확인**만 합니다. 프로젝트에 CSV와 지침을 넣어 두면 대화마다 설명을 반복하지 않아도 됩니다.

✅ **태스크 완료**: 홈페이지를 만들 프로젝트(지식·지침)를 준비했습니다.

## 태스크 2: UI 설계 — 바이브코딩으로 화면 설계서 만들기

5. 프로젝트 안에서 새 대화를 열고, 내가 원하는 홈페이지를 **말로** 설명합니다. 아직 코드는 만들지 않습니다.

```text
나만의 업무 홈페이지를 만들 거야. 아직 코드는 만들지 말고 화면 설계서(ui-spec.md)부터 같이 정리하자.
- 보는 사람: 우리 팀원과 팀장 (PC와 스마트폰)
- 데이터: 프로젝트 지식의 홈페이지_콘텐츠.csv(제목·소개·공지·링크·문의)와 내 트랙 CSV
- 화면: 헤더 → 소개 카드 → 현황 카드 4개 → 공지 목록 → 최근 데이터 표 → 링크·문의
- 현황 카드와 표의 긴급 표시는 2교시 임계치 기준을 따른다
- 두 CSV를 열어 열 이름을 확인하고, 화면 배치를 글 상자 그림으로 그려줘
```

6. 클로드가 보여 준 설계를 읽고, 바꾸고 싶은 곳을 **말로** 고칩니다. 예:

```text
공지는 현황 카드보다 위로 올려줘. 표는 최근 20행만, 긴급 행은 빨간 배경으로.
스마트폰에서는 카드를 2열로 보여줘.
```

7. 마음에 들면 설계서 정리를 요청하고, 결과를 복사해 메모장에 `ui-spec.md`로 저장해 둡니다(제출물).

```text
좋아. 지금 설계를 ui-spec.md 문서로 정리해줘. 목적, 화면 구성 그림, 규칙, 디자인, 기술(Google Apps Script 웹앱) 순서로.
```

> [!NOTE]
> 막히면 아래 `UI_설계서_예시.md`와 비교합니다. 설계서에 **데이터가 어디서 오는지(시트 탭 이름·열 이름)** 가 적혀 있어야 다음 태스크에서 코드가 한 번에 맞게 나옵니다.

<!-- sample: homepage/UI_설계서_예시.md -->
**📄 UI_설계서_예시.md** (48줄) · [파일 보기](https://drive.google.com/file/d/1WwaanUi6KdS9xIgNav-lc9G7ERs27LaG/view)

<details><summary>📂 펼쳐 보기 (48줄) — 펼친 뒤 상자 오른쪽 위 복사 버튼</summary>

````markdown
# UI 설계서 — 나만의 업무 홈페이지 (예시: 트랙 A 생산관리팀)

> 5교시 태스크 2에서 클로드 웹 대화로 만드는 `ui-spec.md`의 예시입니다.
> 태스크 4에서 클로드는 이 설계서를 읽고 Apps Script 코드(`Code.gs`, `Index.html`)를 만듭니다.

## 1. 목적
- 누가 보나: 교대 근무자, 생산관리팀장 (PC와 스마트폰)
- 무엇을 보나: 우리 팀 소개·공지, 이번 주 설비 점검 현황
- 데이터 출처: 구글시트 한 개
  - `홈` 탭 = `홈페이지_콘텐츠.csv` (구역, 제목, 내용, 링크, 순서)
  - `데이터` 탭 = 내 트랙 CSV (예: `트랙A_설비점검_로그.csv`)

## 2. 화면 구성 (위에서 아래로)

```
┌──────────────────────────────────────────────┐
│ 헤더: [홈 탭 '헤더' 제목]                      │
│       [헤더 내용 한 줄]                         │
├──────────────────────────────────────────────┤
│ 소개 카드: [홈 탭 '소개' 제목 · 내용]           │
├───────────┬───────────┬───────────┬──────────┤
│ 전체 건수  │ 긴급 건수  │ 최근 기록  │ 대상 수   │  ← 현황 카드 4개 (데이터 탭에서 계산)
├───────────┴───────────┴───────────┴──────────┤
│ 공지 목록: [홈 탭 '공지' 행들, 순서대로]         │
├──────────────────────────────────────────────┤
│ 데이터 표: 데이터 탭 최근 20행                  │
│            긴급 행은 빨간 배경                   │
├──────────────────────────────────────────────┤
│ 링크 · 문의: [홈 탭 '링크', '문의' 행]          │
└──────────────────────────────────────────────┘
```

## 3. 규칙
- 긴급 기준(트랙 A): 온도 100℃ 이상, 진동 7.1mm/s 이상, 메모에 냄새·연기·이상음·소음·경고·누수
  - 트랙 B: 반품사유 "초기 불량" 행을 긴급으로 표시
  - 트랙 C: 사용시각 22:00~05:59 또는 휴일 10만 원 이상을 긴급으로 표시
- 빈칸·글자("측정불가")는 계산에서 빼고 "데이터 확인 필요 n건"으로 표시
- 홈 탭의 `순서` 열 순서대로 보여 준다

## 4. 디자인
- 색: 남색(#1E3A8A) 헤더, 흰 카드, 긴급은 빨강(#DC2626)
- 글꼴: 시스템 기본(맑은 고딕)
- 스마트폰(가로 390px)에서 카드는 2열, 표는 가로 스크롤

## 5. 기술
- Google Apps Script 웹앱 (`doGet` + `HtmlService`)
- 화면은 `Index.html` 한 파일, 데이터는 `google.script.run`으로 시트에서 읽음
- 외부 라이브러리 없이 동작
````

</details>
<!-- /sample -->

✅ **태스크 완료**: 바이브코딩으로 `ui-spec.md` 화면 설계서를 만들었습니다.

## 태스크 3: CSV 데이터 준비 — 템플릿 시트 사본 만들기

8. 내 트랙의 **템플릿 사본 만들기** 링크를 누릅니다. 강사가 공유한 구글시트(`홈`·`데이터` 탭에 CSV가 이미 들어 있음)를 내 드라이브로 복사하는 화면이 뜹니다.

| 트랙 | 템플릿 |
|---|---|
| **A** 제조·설비·품질 | [템플릿 사본 만들기](https://docs.google.com/spreadsheets/d/1s0ayYILAqB1BHnalc3rM3mCBrOaZxsw1UFNIKBgSPDQ/copy) |
| **B** 영업·마케팅·CS | [템플릿 사본 만들기](https://docs.google.com/spreadsheets/d/1yv8DXplBfAtsznRXQyH7Zi11JjoXDi6TH2lvqINX3Xw/copy) |
| **C** 경영지원·인사·총무 | [템플릿 사본 만들기](https://docs.google.com/spreadsheets/d/16Cp3KUrN_gyCzFCabN7BJXhBg8a8tWAypf93blrAZuk/copy) |

9. **사본 만들기**를 누르고, 이름을 `나만의 홈페이지 데이터`로 바꿉니다. 이제 이 시트는 **내 것**이라 마음대로 고칠 수 있습니다. (강사 원본은 보기 전용이라 바뀌지 않습니다.)

10. 아래쪽에 `홈`, `데이터` 탭이 있는지 확인합니다.

| 들어 있는 CSV | 탭 이름 |
|---|---|
| `홈페이지_콘텐츠.csv` | `홈` |
| 내 트랙 CSV | `데이터` |

> [!IMPORTANT]
> 탭 이름이 `홈`, `데이터`와 한 글자라도 다르면 홈페이지가 비어 보입니다. 실제 회사 데이터를 쓸 때는 4교시처럼 **개인정보를 지운 뒤** 가져옵니다.

✅ **태스크 완료**: `홈`·`데이터` 탭이 준비된 내 구글시트를 만들었습니다. 파일을 내려받거나 붙여 넣을 필요가 없습니다.

## 태스크 4: Apps Script 연결 — 웹앱 코드 만들기

11. 같은 대화에서 코드를 만들게 합니다.

```text
위 ui-spec.md대로 Google Apps Script 웹앱 코드를 만들어줘.
- Code.gs: doGet()으로 Index.html을 보여주고, getSiteData()로 구글시트의 '홈'·'데이터' 탭을 읽어서 돌려줘
- Index.html: google.script.run으로 getSiteData()를 불러 ui-spec.md의 화면을 그려줘
- 외부 라이브러리 없이, 파일 두 개로
- 시트의 빈칸이나 글자 값 때문에 화면이 멈추지 않게 해줘
```

12. 클로드가 준 `Code.gs`와 `Index.html` 코드 블록을 확인합니다. 코드 블록 오른쪽 위의 **복사** 버튼으로 한 번에 복사할 수 있습니다.

13. 구글시트로 돌아가 메뉴 **확장 프로그램 → Apps Script**를 엽니다.

14. 편집기의 `Code.gs` 내용을 모두 지우고, 클로드가 만든 `Code.gs` 내용을 붙여 넣습니다.

15. 왼쪽 **파일** 옆 **+ → HTML**을 눌러 이름을 `Index`로 입력하고(.html은 자동으로 붙음), 클로드가 만든 `Index.html` 내용을 붙여 넣습니다.

16. 💾 **저장**을 누릅니다.

> [!TIP]
> 함수 선택 상자에서 `getSiteData`(또는 테스트 함수)를 골라 **실행**해 보면 시트를 제대로 읽는지 **실행 로그**로 확인할 수 있습니다. 처음 실행하면 **권한 검토**가 뜹니다 → 내 계정 선택 → **고급 → (프로젝트 이름)(으)로 이동(안전하지 않음)** → **허용**. 내가 만든 스크립트가 내 시트를 읽겠다는 요청입니다.

> [!NOTE]
> 클로드가 만든 코드가 잘 안 되면 아래 **참고용 완성본**을 붙여 넣어 먼저 동작을 확인한 뒤, 내 코드와 다른 점을 클로드에게 물어봅니다.

<!-- sample: homepage/Code.gs -->
**📄 Code.gs** (46줄) · [파일 보기](https://drive.google.com/file/d/1_OEFuNo1VJPwTTgtp5Ek_0650i7lEc8m/view)

<details><summary>📂 펼쳐 보기 (46줄) — 펼친 뒤 상자 오른쪽 위 복사 버튼</summary>

```javascript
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
```

</details>
<!-- /sample -->

<!-- sample: homepage/Index.html -->
**📄 Index.html** (117줄) · [파일 보기](https://drive.google.com/file/d/1qFIc41BwIQvBSEI8eslk2liApU4NDa7P/view)

<details><summary>📂 펼쳐 보기 (117줄) — 펼친 뒤 상자 오른쪽 위 복사 버튼</summary>

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<base target="_top">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  :root { --navy:#1e3a8a; --ink:#0f172a; --body:#334155; --muted:#64748b; --line:#e2e8f0; --bg:#f8fafc; --red:#dc2626; --red-bg:#fef2f2; --amber:#b45309; --amber-bg:#fffbeb; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:"Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif; background:var(--bg); color:var(--ink); }
  header { background:var(--navy); color:#fff; padding:28px 20px; }
  header h1 { margin:0; font-size:24px; }
  header p { margin:6px 0 0; opacity:.85; }
  main { max-width:1000px; margin:0 auto; padding:16px; }
  .card { background:#fff; border:1px solid var(--line); border-radius:12px; padding:16px; margin:12px 0; }
  .card h2 { margin:0 0 8px; font-size:17px; }
  .card p { margin:0; color:var(--body); line-height:1.6; }
  .kpis { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
  .kpi { background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px; }
  .kpi b { display:block; font-size:24px; }
  .kpi span { color:var(--muted); font-size:13px; }
  .kpi.hot b { color:var(--red); }
  .notice { list-style:none; margin:0; padding:0; }
  .notice li { padding:10px 0; border-bottom:1px solid var(--line); }
  .notice li:last-child { border-bottom:0; }
  .notice b { display:block; }
  .warn { background:var(--amber-bg); color:var(--amber); border:1px solid #fde68a; border-radius:10px; padding:10px 14px; margin:12px 0; font-size:14px; }
  .table-wrap { overflow-x:auto; }
  table { border-collapse:collapse; width:100%; font-size:13px; }
  th, td { border-bottom:1px solid var(--line); padding:8px; text-align:left; white-space:nowrap; }
  th { background:#f1f5f9; }
  tr.hot td { background:var(--red-bg); color:var(--red); font-weight:700; }
  a { color:var(--navy); }
  footer { color:var(--muted); font-size:12px; text-align:center; padding:20px; }
  #loading { padding:40px; text-align:center; color:var(--muted); }
  @media (max-width:700px) { .kpis { grid-template-columns:1fr 1fr; } header h1 { font-size:20px; } }
</style>
</head>
<body>
<header><h1 id="title">나만의 업무 홈페이지</h1><p id="subtitle"></p></header>
<main>
  <div id="loading">구글시트에서 불러오는 중…</div>
  <div id="app" hidden>
    <section class="card" id="intro"></section>
    <section class="kpis" id="kpis"></section>
    <div id="warn"></div>
    <section class="card"><h2>공지</h2><ul class="notice" id="notices"></ul></section>
    <section class="card"><h2>최근 데이터 <span style="font-weight:400;color:var(--muted);font-size:13px">(최근 20행 · 긴급은 빨간색)</span></h2>
      <div class="table-wrap"><table id="table"></table></div></section>
    <section class="card" id="links"></section>
  </div>
</main>
<footer id="footer"></footer>

<script>
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v) => { const s = String(v ?? '').replace(/,/g, '').trim(); if (s === '') return null; const n = Number(s); return Number.isFinite(n) ? n : null; };

  // 트랙별 긴급 판단 (ui-spec.md 3. 규칙)
  const RULES = {
    A: { detect: (h) => h.includes('설비명'), dateKey: '점검일시', who: '설비명', label: '설비',
         check(r, warns, i) {
           const t = num(r['온도(℃)']), v = num(r['진동(mm/s)']), memo = r['메모'] || '';
           if (t === null || v === null) warns.push(i);
           return (t !== null && t >= 100) || (v !== null && v >= 7.1) || ['냄새', '연기', '이상음', '소음', '경고', '누수'].some((w) => memo.includes(w));
         } },
    B: { detect: (h) => h.includes('지점') && h.includes('품목'), dateKey: '거래일', who: '지점', label: '지점',
         check(r, warns, i) { if (num(r['매출액(원)']) === null) warns.push(i); return r['반품사유'] === '초기 불량'; } },
    C: { detect: (h) => h.includes('부서') && h.includes('지출항목'), dateKey: '사용일자', who: '부서', label: '부서',
         check(r, warns, i) {
           const amt = num(r['금액(원)']), hh = parseInt(r['사용시각'], 10);
           if (amt === null || isNaN(hh)) warns.push(i);
           return (!isNaN(hh) && (hh >= 22 || hh < 6)) || (r['휴일여부'] === 'Y' && amt !== null && amt >= 100000);
         } },
  };

  function render(site) {
    const content = (site.content || []).slice().sort((a, b) => (+a['순서'] || 0) - (+b['순서'] || 0));
    const pick = (zone) => content.filter((r) => r['구역'] === zone);
    const head = pick('헤더')[0];
    if (head) { document.getElementById('title').textContent = head['제목']; document.getElementById('subtitle').textContent = head['내용']; document.title = head['제목']; }
    const intro = pick('소개')[0];
    document.getElementById('intro').innerHTML = intro ? `<h2>${esc(intro['제목'])}</h2><p>${esc(intro['내용'])}</p>` : '';
    document.getElementById('notices').innerHTML = pick('공지').map((r) => `<li><b>${esc(r['제목'])}</b>${esc(r['내용'])}</li>`).join('') || '<li>공지가 없습니다</li>';
    document.getElementById('links').innerHTML = '<h2>링크 · 문의</h2>' + [...pick('링크'), ...pick('문의')].map((r) =>
      r['링크'] ? `<p><a href="${esc(r['링크'])}" target="_blank" rel="noopener">${esc(r['제목'])}</a> — ${esc(r['내용'])}</p>` : `<p><b>${esc(r['제목'])}</b> ${esc(r['내용'])}</p>`).join('');

    const data = site.data || [];
    const headers = data.length ? Object.keys(data[0]) : [];
    const rule = Object.values(RULES).find((x) => x.detect(headers));
    const warns = [];
    const hot = rule ? data.map((r, i) => rule.check(r, warns, i + 1)) : data.map(() => false);
    const dates = rule ? data.map((r) => r[rule.dateKey]).filter(Boolean).sort() : [];
    const kpis = [
      ['전체 건수', data.length],
      ['긴급 건수', hot.filter(Boolean).length, true],
      ['최근 기록', dates.length ? dates[dates.length - 1] : '-'],
      [rule ? rule.label + ' 수' : '열 수', rule ? new Set(data.map((r) => r[rule.who])).size : headers.length],
    ];
    document.getElementById('kpis').innerHTML = kpis.map(([k, v, h]) => `<div class="kpi ${h && v > 0 ? 'hot' : ''}"><b>${esc(v)}</b><span>${k}</span></div>`).join('');
    document.getElementById('warn').innerHTML = warns.length ? `<div class="warn">데이터 확인 필요 ${warns.length}건 (시트 ${warns.slice(0, 5).map((i) => i + 1 + '행').join(', ')}${warns.length > 5 ? ' 외' : ''}) — 빈칸·글자 값은 계산에서 뺐습니다</div>` : '';

    const start = Math.max(0, data.length - 20);
    document.getElementById('table').innerHTML = `<tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>` +
      data.slice(start).map((r, k) => `<tr class="${hot[start + k] ? 'hot' : ''}">${headers.map((h) => `<td>${esc(r[h])}</td>`).join('')}</tr>`).join('');
    document.getElementById('footer').textContent = `구글시트 기준 · 불러온 시각 ${site.updatedAt || ''} · 시트를 고치고 새로고침하면 바로 반영됩니다`;
    document.getElementById('loading').hidden = true;
    document.getElementById('app').hidden = false;
  }

  google.script.run
    .withSuccessHandler(render)
    .withFailureHandler((e) => { document.getElementById('loading').textContent = '불러오기 실패: ' + e.message + ' (시트에 홈·데이터 탭이 있는지 확인하세요)'; })
    .getSiteData();
</script>
</body>
</html>
```

</details>
<!-- /sample -->

✅ **태스크 완료**: 시트를 읽어 홈페이지를 그리는 Apps Script 코드를 넣었습니다.

## 태스크 5: 웹앱 배포 & 갱신 체험

17. Apps Script 편집기 오른쪽 위 **배포 → 새 배포**를 누릅니다.

18. **유형 선택(⚙️) → 웹 앱**을 고르고 아래처럼 설정한 뒤 **배포**를 누릅니다.

| 항목 | 값 |
|---|---|
| 설명 | 나만의 홈페이지 1차 |
| 다음 사용자 인증 정보로 실행 | 나 |
| 액세스 권한이 있는 사용자 | **나만** (팀과 공유할 때는 회사 계정 범위로) |

19. 발급된 **웹 앱 URL**을 눌러 홈페이지를 엽니다. 스마트폰으로도 열어 봅니다.

> [!NOTE]
> **실행 결과 예시**
> ```
> 웹 앱 URL: https://script.google.com/macros/s/AKfycb.../exec
> ```

20. **갱신 체험**: 구글시트 `홈` 탭의 공지 제목을 바꾸고, `데이터` 탭의 온도 값 하나를 `105`로 바꾼 뒤 홈페이지를 **새로고침**합니다. 공지와 긴급 건수가 바로 바뀌면 성공입니다.

| 체크 | 확인할 것 |
|---|---|
| ☐ | 헤더·소개·공지에 `홈` 탭 문구가 나온다 |
| ☐ | 현황 카드의 전체 건수가 `데이터` 탭 행 수와 같다 (A 112 / B 320 / C 122) |
| ☐ | 긴급 행이 빨간색으로 보인다 |
| ☐ | 시트를 고치고 새로고침하면 바로 반영된다 |
| ☐ | 스마트폰에서도 깨지지 않는다 |

> [!WARNING]
> 코드를 고친 뒤에는 **배포 → 배포 관리 → ✏️ 수정 → 버전: 새 버전 → 배포**를 해야 같은 URL에 반영됩니다. 시트 **데이터**만 바꿨을 때는 다시 배포할 필요가 없습니다. 접근 권한을 "모든 사용자"로 바꾸면 링크를 아는 누구나 시트 데이터를 볼 수 있으니 주의합니다.

✅ **태스크 완료**: CSV로 채운 나만의 홈페이지를 웹앱으로 배포했습니다.

## 확인 질문

- UI 설계서 없이 "홈페이지 만들어줘" 한 줄로 시켰다면 결과가 어떻게 달랐을까요?
- 이 홈페이지에서 "데이터베이스", "서버", "화면"은 각각 무엇이었나요?
- 다음 주에 새 CSV가 오면 무엇만 하면 될까요? (힌트: 코드는 그대로)

## 제출물

1. `ui-spec.md`
2. 웹 앱 URL과 홈페이지 화면 캡처 (PC·스마트폰)
3. 갱신 체험 전·후 캡처

> [!NOTE]
> 6교시에는 오늘 설계한 화면과 4교시 `PRD.md`를 바탕으로, 시트 없이 **CSV를 끌어다 놓기만 하면 분석하는 BI 웹앱**을 만들고 7교시에 GitHub Pages로 배포합니다.

---

[← 4교시 · AI 거짓말 잡기 & PRD](../04-verify-prd/README.md) · [목차](../README.md) · [6교시 · BI 웹앱 풀코스 →](../06-bi-webapp/README.md)
