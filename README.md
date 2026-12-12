# AIEdu — 빅데이터 김교수 AI 교육 가이드북 모음

> 가이드북은 모두 이 저장소에 모읍니다. 아래 표에서 과정을 골라 들어가세요.

| 과정 | 한 줄 소개 | 가이드북 | 웹 |
|---|---|---|---|
| 클로드 입문교육 (7시간) | 무료 계정으로 CSV 분석·바이브코딩·GitHub Pages 배포 | [📘 열기](./claude-intro/guidebook/README.md) | [사이트](https://bsmkorea1216sj.github.io/AIEdu/) |
| 하루상점 AI 상담 챗봇 | 시트 + Apps Script + Gemini 챗봇, 카카오톡 연결 | [📘 열기](./shopping-chatbot/guidebook/README.md) | — |
| Self-serve AI Analytics | AICA ⑤ 단원4~6 실습 노트북 | [열기](./self-serve-ai-analytics) | [사이트](https://bsmkorea1216sj.github.io/AIEdu/self-serve-ai-analytics/) |
| AI활용 클라우드 입문 | K-MOOC 차시별 퀴즈·시험 문제 은행 | [열기](./ai-cloud-intro) | — |

새 과정은 `과정폴더/guidebook/`에 단계별 폴더(`00-setup`, `01-…`)로 만들고 이 표에 한 줄을 추가합니다. 과정별 폴더 이름은 옮기지 않습니다(웹 배포 경로가 걸려 있음).

---

# AIEdu — Agentic AI로 돈 되는 웹앱 만들기

3일(1일 3시간 x 3일) 과정에서 만드는 "문의접수 웹앱" 저장소.

- 전체 설계는 [`PLAN.md`](./PLAN.md)를 따른다 — 작업을 시작하기 전에 반드시 먼저 읽는다.
- 교육 과정 슬라이드: https://docs.google.com/presentation/d/16tGynGPmL71UsK5N798315jIKfVT2I3hMxLz_uTlbS0/edit

## 다른 과정

- [`claude-intro/`](./claude-intro) — 한국스마트미디어협회- 클로드 입문교육 (7시간) — [📘 따라하기 가이드북](./claude-intro/guidebook/README.md) · 웹: https://bsmkorea1216sj.github.io/AIEdu/
- [`self-serve-ai-analytics/`](./self-serve-ai-analytics) — AICA ⑤ 비즈니스 개발자를 위한 'Self-serve AI Analytics' (단원4~6 실습 ipynb 10종) — 웹: https://bsmkorea1216sj.github.io/AIEdu/self-serve-ai-analytics/
- [`shopping-chatbot/`](./shopping-chatbot) — 시트 하나로 만드는 우리 가게 AI 상담 챗봇 (구글 시트 + Apps Script + Gemini, 카카오톡 연결) — [📘 따라하기 가이드북](./shopping-chatbot/guidebook/README.md)
- [`ai-cloud-intro/`](./ai-cloud-intro) — 한양대 ERICA K-MOOC "AI활용 클라우드 입문" 차시별 퀴즈·중간/기말고사 문제 은행

## 에이전트 협업 방식

이 저장소는 두 에이전트가 역할을 분리해서 작업한다.

| | Claude Code | ChatGPT Codex |
|---|---|---|
| 역할 | 메인 작업 | GitHub 이슈 기반 위임 작업 |
| 작업 방식 | 로컬에서 실시간 pair-programming (지시 → 승인 → 실행) | GitHub 이슈를 읽고 PR로 작업을 올리는 비동기 작업 |
| 담당 | 진단·설계·구현·배포 전부 | PLAN.md에 명시된 2일차·3일차의 작은 위임 작업 2건만 |

Codex가 처음 이 저장소를 열면 [`AGENTS.md`](./AGENTS.md)를 먼저 읽는다.

## 진행 상태

- [x] 1일차-A: PLAN.md 초안 작성
- [ ] 1일차-B/C: 환경설정 + GitHub 연동 테스트 (학생 실습)
- [ ] 2일차: DB 연동 + AI 분류·요약 + 알림 + Codex 위임 1건
- [ ] 3일차: GCP/오라클 배포 + Codex 위임 2건째
