# AGENTS.md — ChatGPT Codex 작업 가이드

> **아이린 강의 영상 작업(`irene-lecture/`)은 보스가 직접 맡긴 작업이다.** 아래 이슈 규칙의 예외이며, **역할: Claude가 흐름·검수, Codex/ChatGPT가 대량 실행([`irene-lecture/ROLES.md`](./irene-lecture/ROLES.md)). 전체 순서는 [`irene-lecture/SERIES_PART1_PLAN.md`](./irene-lecture/SERIES_PART1_PLAN.md)(1-1→1-4 한 강씩), 지금 할 일은 [`irene-lecture/KICKOFF_1-1.md`](./irene-lecture/KICKOFF_1-1.md) → [`irene-lecture/WORK_ORDER_BOSS_1-1.md`](./irene-lecture/WORK_ORDER_BOSS_1-1.md).** **보고는 [`irene-lecture/STATUS.md`](./irene-lecture/STATUS.md) '최신 보고'에 한 줄로만 남긴다(보스 지시: 보고 링크 하나).** 먼저 STATUS.md로 담당을 확인하고 [`irene-lecture/CODEX_BRIEF.md`](./irene-lecture/CODEX_BRIEF.md)를 읽고 그대로 진행한다.

이 저장소에서 Codex는 **GitHub 이슈로 명시 위임된 작업만** 처리한다. 이슈에 없는 작업을 임의로 시작하지 않는다.

## 시작하기 전에

1. [`PLAN.md`](./PLAN.md)를 전체 읽고 이 프로젝트의 3일 범위, 오늘(해당 Day) 범위, 완료 조건을 파악한다.
2. 작업 대상 GitHub 이슈를 읽는다 — 이슈 본문에 대상 파일과 맥락이 적혀 있다.
3. Claude Code가 이미 끝낸 작업 위에서만 움직인다. 처음부터 다시 만들지 않는다.

## 작업 범위 규칙

- PLAN.md 기준으로 정해진 위임 지점은 **2일차 1건**(입력검증 보완 등), **3일차 1건**(배포 후 발견된 이슈)뿐이다.
- 한 이슈당 하나의 작은 PR만 만든다. 여러 기능을 한 PR에 묶지 않는다.
- 기존 구조(FastAPI + Jinja2 + SQLite, 또는 해당 시점까지 Claude Code가 만든 구조)를 유지한다 — 프레임워크나 아키텍처를 바꾸지 않는다.
- 저장소에 비밀번호·API 키를 커밋하지 않는다(수료 조건 7번).

## PR 규칙

- PR 제목에 대상 이슈 번호를 포함한다 (예: `Fix #3: 입력폼 빈 값 검증 보완`).
- PR 설명에 변경 이유와 변경 파일을 간단히 적는다.
- 자동 머지하지 않는다 — 학생(저장소 소유자)의 리뷰를 기다린다.

## 연락

이슈 내용이 모호하거나 PLAN.md와 충돌하면, 추측해서 진행하지 말고 이슈에 질문 코멘트를 남긴다.
