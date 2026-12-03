# 📘 클로드 입문 가이드북 — 따라하기

**한국스마트미디어협회- 클로드 입문교육** (초보자 대상 8시간 · 실습 70% 이상 · **Claude 무료 계정과 브라우저만으로 진행**)의 실습을 GitHub에서 읽으며 그대로 따라 하는 가이드북입니다.
강의 슬라이드 5쪽 이후의 실습 내용을 교시별로 정리했고, 필요한 **샘플 자료는 모두 이 저장소에** 들어 있습니다.

- 웹으로 보기: https://bsmkorea1216sj.github.io/AIEdu/
- 강의 슬라이드: [입문자 대상 클로드 8시간 실습 커리큘럼](https://docs.google.com/presentation/d/1MREnJb7XAv1yxVP9LSbUQWF4khwpEy_A/edit)

## 이렇게 따라 하세요

1. **[00. 사전 준비](./00-setup/README.md)** 에서 계정과 프로그램을 준비합니다.
2. 내 업무와 비슷한 **실습 트랙 하나**를 고릅니다 (아래 표). 2교시부터 7교시까지 같은 CSV로 이어집니다.
3. 교시별 README를 위에서부터 읽으며 번호 순서대로 실행합니다. 각 태스크 끝의 ✅ 줄이 그 단계의 완료 기준입니다.
4. **실습 자료는 각 단계 안에 들어 있습니다.** 내려받지 말고, 상자 오른쪽 위 **복사** 버튼으로 복사해 클로드 대화·프로젝트·구글시트에 붙여 넣습니다. 긴 자료는 **펼쳐 보기**를 눌러 엽니다. CSV는 **구글시트로 보기**로 보고, 파일이 필요한 6교시만 **CSV 파일 받기** 링크를 누릅니다. 5교시는 템플릿 시트 **사본 만들기** 한 번이면 됩니다.

## 목차

| 교시 | 따라하기 | 핵심 결과물 |
|---|---|---|
| 준비 | [00. 사전 준비 & 실습 자료](./00-setup/README.md) | 계정 체크리스트, 자료 쓰는 법 |
| 1교시 | [01. 팀장님 말투 그대로 — 프롬프트 & 스킬](./01-prompt-style/README.md) | 말투 스킬 2종, 4요소 주간보고 |
| 2교시 | [02. 엑셀 노가다 탈출 — CSV 분석 & Projects](./02-csv-projects/README.md) | 전용 Project, 주간 요약 리포트 |
| 3교시 | [03. PPT 대신 살아있는 화면 — Artifacts](./03-artifacts-dashboard/README.md) | 인터랙티브 대시보드 시안 |
| 4교시 | [04. AI 거짓말 잡기 — 검증·보안·앱 설계](./04-verify-prd/README.md) | 환각 방어 프롬프트, PRD.md |
| 5교시 | [05. CSV로 나만의 홈페이지 — 바이브코딩 × Apps Script](./05-csv-homepage/README.md) | UI 설계서, 홈페이지 웹앱 URL |
| 6교시 | [06. 실무용 BI 웹앱 풀코스](./06-bi-webapp/README.md) | CSV 드래그&드롭 BI 웹앱 (Artifacts) |
| 7교시 | [07. 내 폰으로 여는 배포 쇼케이스](./07-github-pages/README.md) | GitHub Pages 배포 URL |
| 8교시 | [08. 우리 회사 적용 사례 공유](./08-case-sharing/README.md) | 사례 카드, 현업 적용 계획서 |

```
1~4교시 클로드 웹                        5~7교시 클로드 웹 바이브코딩                                    8교시
말투 복제 → CSV 분석 → 대시보드 → 검증·PRD  →  UI 설계 → CSV 구글시트 → Apps Script 홈페이지 → BI 웹앱 → 배포  →  사례 공유
```

## 실습 트랙 (택 1)

| 트랙 | 샘플 CSV | 핵심 알람 |
|---|---|---|
| **A** 제조·설비·품질 | [트랙A_설비점검_로그.csv](../lab-kit/data/트랙A_설비점검_로그.csv) | 온도 100℃ 이상, 진동 7.1mm/s 이상, 메모 이상 징후 |
| **B** 영업·마케팅·CS | [트랙B_월간_매출_및_고객VOC.csv](../lab-kit/data/트랙B_월간_매출_및_고객VOC.csv) | 전월 대비 매출 30% 이상 급락, 초기 불량 반품 |
| **C** 경영지원·인사·총무 | [트랙C_부서별_경비_및_근태.csv](../lab-kit/data/트랙C_부서별_경비_및_근태.csv) | 예산 초과, 심야·휴일 사용, 중복결제 의심 |

## 샘플 자료 전체 목록

모든 데이터는 **가상 데이터**이며, CSV는 UTF-8(BOM)이라 엑셀에서 바로 열어도 한글이 깨지지 않습니다.

| 교시 | 파일 | 용도 |
|---|---|---|
| 1 | [1교시_회의메모.txt](../lab-kit/materials/1교시_회의메모.txt) | 톤 변신·주간보고 재료 |
| 1 | [1교시_샘플_보고서_이메일.md](../lab-kit/materials/1교시_샘플_보고서_이메일.md) | 말투 스킬 만들기용 글 샘플 |
| 2 | [스톱워치_대결_설비점검.csv](../lab-kit/data/스톱워치_대결_설비점검.csv) | 사람 vs 클로드 이상치 찾기 (30행) |
| 2 | [주간_요약_리포트_양식.md](../lab-kit/project-knowledge/주간_요약_리포트_양식.md) | Projects 지식 ① 사내 보고서 양식 |
| 2 | [임계치_판단기준표.md](../lab-kit/project-knowledge/임계치_판단기준표.md) | Projects 지식 ② 트랙별 알람 기준 |
| 2~7 | [lab-kit/data/](../lab-kit/data/) | 트랙 A·B·C 샘플 CSV |
| 4 | 함정 CSV 3종 ([A](../lab-kit/data/함정_트랙A_설비점검_로그.csv) · [B](../lab-kit/data/함정_트랙B_월간_매출_및_고객VOC.csv) · [C](../lab-kit/data/함정_트랙C_부서별_경비_및_근태.csv)) | 누락·훼손 데이터로 환각 확인 |
| 4·6 | [PRD_템플릿.md](../lab-kit/materials/PRD_템플릿.md) · [PRD_예시_트랙A.md](../lab-kit/materials/PRD_예시_트랙A.md) | 웹앱 기능 명세서 |
| 5 | [홈페이지_콘텐츠.csv](../lab-kit/homepage/홈페이지_콘텐츠.csv) | 홈페이지 문구 (구글시트 '홈' 탭) |
| 5 | [UI_설계서_예시.md](../lab-kit/homepage/UI_설계서_예시.md) | 바이브코딩으로 만드는 화면 설계서 예시 |
| 5 | [Code.gs](../lab-kit/homepage/Code.gs) · [Index.html](../lab-kit/homepage/Index.html) | Apps Script 홈페이지 참고용 완성본 |
| 6 | [sample-app/index.html](../public/sample-app/index.html) | CSV BI 웹앱 참고용 완성본 ([바로 열기](https://bsmkorea1216sj.github.io/AIEdu/sample-app/)) |


## 공유 구글시트 (보기 전용)

강사 구글 드라이브의 시트를 **링크가 있는 사람 누구나 보기**로 공유했습니다. 수강생은 보기·CSV 받기만 하고, 고쳐야 할 때는 **사본 만들기**로 내 드라이브에 복사합니다.

| 시트 | 쓰는 곳 |
|---|---|
| [스톱워치 대결](https://docs.google.com/spreadsheets/d/1wo-3-H7LAn68W0yj-GSoNRPm5gdpFkH7ZkBvYDixFk4/edit) | 2교시 사람 라운드 |
| [트랙 A](https://docs.google.com/spreadsheets/d/1B9G0rx6I0O33bPjYnhPTI7x5E-abSaadZaN-XdtHoM0/edit) · [트랙 B](https://docs.google.com/spreadsheets/d/1SFpkMn27IxcXPkSIFeaDK9qgn7i9Zzyo0Me-CngbVoE/edit) · [트랙 C](https://docs.google.com/spreadsheets/d/1Se7X9bO2_2dO9RCx70oOvDTKH1O3F-AUOmcslh9al-E/edit) | 2~7교시 내 트랙 데이터 |
| [함정 A](https://docs.google.com/spreadsheets/d/185G1GyidXHs5IL6aqwoXdoGoHbfFvjtmSxUBacV6ZuE/edit) · [함정 B](https://docs.google.com/spreadsheets/d/1L4EdXj-ZbgJBZBCgcdqYbQUCzFrarUiZnxcOjdywhSA/edit) · [함정 C](https://docs.google.com/spreadsheets/d/1cpBNNeW0Zp0sKHpCvjfxzQBfDhXQPYNA0egXhDi-7lI/edit) | 4교시 환각 확인, 6교시 디버깅 |
| 홈페이지 템플릿 사본 만들기: [트랙 A](https://docs.google.com/spreadsheets/d/1s0ayYILAqB1BHnalc3rM3mCBrOaZxsw1UFNIKBgSPDQ/copy) · [트랙 B](https://docs.google.com/spreadsheets/d/1yv8DXplBfAtsznRXQyH7Zi11JjoXDi6TH2lvqINX3Xw/copy) · [트랙 C](https://docs.google.com/spreadsheets/d/16Cp3KUrN_gyCzFCabN7BJXhBg8a8tWAypf93blrAZuk/copy) | 5교시 (`홈`·`데이터` 탭) |

## 수료 조건

1교시 말투 스킬 2종 · 2교시 주간 리포트와 검증표 · 3교시 대시보드 · 4교시 PRD.md · 5교시 홈페이지 웹앱 URL · 6교시 BI 웹앱 · **7교시 배포 URL** · **8교시 사례 카드·현업 적용 계획서**

> [!NOTE]
> 이 가이드북은 웹 가이드(`public/content`)에서 자동으로 만듭니다. 내용을 고칠 때는 `public/content/*.md`를 고친 뒤 `claude-intro` 폴더에서 `python3 lab-kit/tools/build_guidebook.py`를 실행합니다.
