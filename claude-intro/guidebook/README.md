# 📘 클로드 입문 가이드북 — 따라하기

**한국스마트미디어협회- 클로드 입문교육** (초보자 대상 7시간 · 실습 70% 이상 · **Claude 무료 계정과 브라우저만으로 진행**)의 실습을 GitHub에서 읽으며 그대로 따라 하는 가이드북입니다.
강의 슬라이드 5쪽 이후의 실습 내용을 교시별로 정리했고, 필요한 **샘플 자료는 모두 이 저장소에** 들어 있습니다.

- 웹으로 보기: https://bsmkorea1216sj.github.io/AIEdu/
- 강의 슬라이드: [입문자 대상 클로드 7시간 실습 커리큘럼](https://docs.google.com/presentation/d/1MREnJb7XAv1yxVP9LSbUQWF4khwpEy_A/edit)

## 이렇게 따라 하세요

1. **[00. 사전 준비](./00-setup/README.md)** 에서 계정과 프로그램을 준비합니다.
2. 내 업무와 비슷한 **실습 트랙 하나**를 고릅니다 (아래 표). 2교시부터 7교시까지 같은 CSV로 이어집니다.
3. 교시별 README를 위에서부터 읽으며 번호 순서대로 실행합니다. 각 태스크 끝의 ✅ 줄이 그 단계의 완료 기준입니다.
4. 실습 파일은 각 교시의 **📦 실습 자료** 상자에서 받습니다. 파일을 누른 뒤 오른쪽 위 다운로드 버튼(Download raw file)을 누르거나, zip으로 한 번에 받습니다.

## 목차

| 교시 | 따라하기 | 핵심 결과물 |
|---|---|---|
| 준비 | [00. 사전 준비 & 실습 키트](./00-setup/README.md) | 계정·프로그램 체크리스트 |
| 1교시 | [01. 팀장님 말투 그대로 — 프롬프트 & 스킬](./01-prompt-style/README.md) | 말투 스킬 2종, 4요소 주간보고 |
| 2교시 | [02. 엑셀 노가다 탈출 — CSV 분석 & Projects](./02-csv-projects/README.md) | 전용 Project, 주간 요약 리포트 |
| 3교시 | [03. PPT 대신 살아있는 화면 — Artifacts](./03-artifacts-dashboard/README.md) | 인터랙티브 대시보드 시안 |
| 4교시 | [04. AI 거짓말 잡기 — 검증·보안·앱 설계](./04-verify-prd/README.md) | 환각 방어 프롬프트, PRD.md |
| 5교시 | [05. CSV로 나만의 홈페이지 — 바이브코딩 × Apps Script](./05-csv-homepage/README.md) | UI 설계서, 홈페이지 웹앱 URL |
| 6교시 | [06. 실무용 BI 웹앱 풀코스](./06-bi-webapp/README.md) | CSV 드래그&드롭 BI 웹앱 (Artifacts) |
| 7교시 | [07. 내 폰으로 여는 배포 쇼케이스](./07-github-pages/README.md) | GitHub Pages 배포 URL |

```
1~4교시 클로드 웹                        5~7교시 클로드 웹 바이브코딩
말투 복제 → CSV 분석 → 대시보드 → 검증·PRD  →  UI 설계 → CSV 구글시트 → Apps Script 홈페이지 → BI 웹앱 → 배포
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

교시별 zip: [1교시](../public/files/week1/week1-1-prompt-style-kit.zip) · [2교시](../public/files/week1/week1-2-csv-projects-kit.zip) · [4교시](../public/files/week1/week1-4-verify-prd-kit.zip) · [5교시](../public/files/week2/week2-1-csv-homepage-kit.zip) · [6교시](../public/files/week2/week2-2-bi-webapp-kit.zip)

## 수료 조건

1교시 말투 스킬 2종 · 2교시 주간 리포트와 검증표 · 3교시 대시보드 · 4교시 PRD.md · 5교시 홈페이지 웹앱 URL · 6교시 BI 웹앱 · **7교시 배포 URL**

> [!NOTE]
> 이 가이드북은 웹 가이드(`public/content`)에서 자동으로 만듭니다. 내용을 고칠 때는 `public/content/*.md`를 고친 뒤 `claude-intro` 폴더에서 `python3 lab-kit/tools/build_guidebook.py`를 실행합니다.
