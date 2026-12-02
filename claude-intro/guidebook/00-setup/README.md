# 사전 준비 & 실습 키트

[← 가이드북 목차](../README.md) · [웹에서 보기](https://bsmkorea1216sj.github.io/AIEdu/setup)

---

> [!TIP]
> 이 과정은 **Claude 무료 계정** 기준입니다. 프로그램을 설치하지 않고 **Chrome 브라우저만으로** 1~7교시를 모두 실습합니다. 강의 전날까지 아래 계정 세 개만 만들어 두면 됩니다.

## 1. 필수 계정 (모두 무료)

| 계정 | 용도 | 비고 |
|---|---|---|
| **Claude** 무료 계정 | 1~7교시 전체 (Skills·Projects·Artifacts) | [claude.ai](https://claude.ai) 가입 |
| **Google** 계정 | 5교시 구글시트 · Apps Script 홈페이지 | Gmail 계정이면 됩니다 |
| **GitHub** 무료 계정 | 7교시 GitHub Pages 배포 | [github.com](https://github.com)에서 **사전 가입 필수** |

## 2. 무료 계정에서 알아 둘 점

| 항목 | 무료 계정 | 수업에서 하는 방법 |
|---|---|---|
| 사용량 | 5시간마다·주간 한도가 있음 | 태스크마다 새 대화를 열고, 수정은 "바뀐 부분만"으로 짧게 지시 |
| 모델 | **Sonnet · Haiku** | 기본은 Sonnet, 단순 반복은 Haiku (Opus는 유료) |
| Projects | **5개까지** | 2교시 1개 + 5교시 1개면 충분. 연습용은 정리 |
| Skills | 사용 가능 | 1교시 말투 스킬 2종 |
| Artifacts | 사용 가능 | 3교시 대시보드, 6교시 웹앱 |
| Claude Code | **사용 불가 (유료)** | 5~7교시 바이브코딩은 클로드 웹 대화 + 아티팩트로 진행 |

> [!NOTE]
> 사용량 한도에 걸리면 안내된 시간 뒤에 다시 쓸 수 있습니다. 그동안은 짝과 화면을 함께 보며 진행하고, 강사가 준비한 참고 결과물로 다음 단계를 이어 갑니다. 유료(Pro) 계정이 있다면 같은 실습을 그대로 하되, 원하면 5~7교시를 Claude Code로 해 봐도 됩니다.

## 2-1. 노트북 & 브라우저

| 준비물 | 확인 방법 |
|---|---|
| 개인 노트북 (Windows / macOS) | — |
| 최신 **Chrome** 브라우저 | 주소창에 `chrome://version` |
| 엑셀 또는 구글시트 | CSV를 열어 보기 위해 |
| 스마트폰 | 5·7교시에 내 홈페이지·웹앱 열어 보기 |

## 3. 강사 제공 실습 키트

| 교시 | 다운로드 | 내용 |
|---|---|---|
| 1교시 | [week1-1-prompt-style-kit.zip](../../public/files/week1/week1-1-prompt-style-kit.zip) | 회의메모, 스킬용 글 샘플 |
| 2교시 | [week1-2-csv-projects-kit.zip](../../public/files/week1/week1-2-csv-projects-kit.zip) | 트랙별 샘플 CSV 3종, 스톱워치 CSV, Projects 지식 파일 2종 |
| 4교시 | [week1-4-verify-prd-kit.zip](../../public/files/week1/week1-4-verify-prd-kit.zip) | 함정 CSV 3종, PRD 템플릿 |
| 5교시 | [week2-1-csv-homepage-kit.zip](../../public/files/week2/week2-1-csv-homepage-kit.zip) | 홈페이지 콘텐츠 CSV, UI 설계서 예시, Apps Script 참고 코드, 트랙 CSV |
| 6교시 | [week2-2-bi-webapp-kit.zip](../../public/files/week2/week2-2-bi-webapp-kit.zip) | 예시 PRD, 샘플·함정 CSV |

- 모든 CSV는 **가상 데이터**이며 UTF-8(BOM)로 저장되어 있습니다.
- 3·7교시는 앞 교시 결과물을 그대로 이어서 씁니다.

## 4. 직군별 실습 트랙 (택 1)

| 트랙 | 대상 | 핵심 알람 |
|---|---|---|
| **A** 제조·설비·품질 | 생산·설비·품질 담당 | 온도 100℃ 이상 긴급 알람 |
| **B** 영업·마케팅·CS | 영업·마케팅·고객응대 | 전월 대비 매출 급락 경고 |
| **C** 경영지원·인사·총무 | 재무·인사·총무 | 예산 초과·심야·중복결제 경고 |

## 5. 보안 안심 가이드 (1장 요약)

> [!IMPORTANT]
> - 실제 회사 파일은 **올리기 전에** 이름·연락처·사번·계좌번호를 지우거나 가명으로 바꿉니다.
> - 오늘 만드는 웹앱은 CSV를 **내 브라우저 안에서만** 처리하고 외부 서버로 보내지 않습니다.
> - 공개 GitHub 저장소에는 코드(`index.html`)만 올리고, 실제 데이터는 올리지 않습니다.
> - 회사의 AI 사용 규정이 있다면 그것이 우선입니다.

---

[목차](../README.md) · [1교시 · 프롬프트 & 스타일 →](../01-prompt-style/README.md)
