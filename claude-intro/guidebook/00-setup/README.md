# 사전 준비 & 실습 키트

[← 가이드북 목차](../README.md) · [웹에서 보기](https://bsmkorea1216sj.github.io/AIEdu/setup)

---

> [!TIP]
> 7시간 동안 실습 비중이 70% 이상입니다. 강의 전날까지 아래 체크리스트를 끝내 두면 5교시 세팅 시간이 크게 줄어듭니다.

## 1. 필수 계정

| 계정 | 용도 | 비고 |
|---|---|---|
| **Claude Pro 이상** 유료 계정 | Styles·Projects·Artifacts, 5~7교시 Claude Code | 무료 플랜은 Claude Code를 쓸 수 없습니다 |
| **Google** 계정 | 5교시 구글시트 · Apps Script 홈페이지 | Gmail 계정이면 됩니다 |
| **GitHub** 무료 계정 | 7교시 GitHub Pages 배포 | [github.com](https://github.com)에서 **사전 가입 필수** |

## 2. 노트북 & 소프트웨어

| 준비물 | 확인 방법 |
|---|---|
| 개인 노트북 (Windows 10 이상 / macOS 13 이상) | — |
| 최신 **Chrome** 브라우저 | 주소창에 `chrome://version` |
| **VS Code** | [code.visualstudio.com](https://code.visualstudio.com) 에서 설치 |
| **Git** | [git-scm.com/downloads](https://git-scm.com/downloads) 설치 후 터미널에서 `git --version` |
| (선택) **Node.js** | npm으로 Claude Code를 설치할 때만 필요. 기본 설치 방법은 Node.js가 필요 없습니다 |

> [!NOTE]
> Claude Code 설치는 5교시 태스크 1에서 함께 합니다. 미리 해 보고 싶다면 아래 명령을 터미널에서 실행합니다.
>
> - Windows PowerShell: `irm https://claude.ai/install.ps1 | iex`
> - macOS: `curl -fsSL https://claude.ai/install.sh | bash`
>
> 설치 후 새 터미널에서 `claude --version`이 나오면 성공입니다. 자세한 내용은 [Claude Code 설치 문서](https://code.claude.com/docs/en/setup)를 참고합니다.

## 3. 강사 제공 실습 키트

| 교시 | 다운로드 | 내용 |
|---|---|---|
| 1교시 | [week1-1-prompt-style-kit.zip](../../public/files/week1/week1-1-prompt-style-kit.zip) | 회의메모, 스타일용 글 샘플 |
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
