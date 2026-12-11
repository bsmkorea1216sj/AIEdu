# CODEX_BRIEF — 아이린 영상 제작: 어제(12/7) 방식, 사이트, 계정 한 장 정리

> 읽는 사람: 노트북의 Codex(ChatGPT)와 Claude Code. `irene-lecture/` 작업을 할 때 **이 파일을 가장 먼저 읽는다.**
> 이어서 읽을 파일: `VIDEO_PIPELINE.md`(제작 절차) → `WORK_ORDER.md`(1교시 장면표) → `CHATGPT_VOICE.md`(음성)
> 김교수가 출연하는 영상은 편집 전에 [고정 입 모양 참조와 10초 검수 루틴](./VIDEO_PIPELINE.md#7-김교수-입-모양-제작-루틴)을 확인한다.
> 이 작업은 보스가 직접 맡긴 일이다. 따라서 AGENTS.md의 "이슈로 위임된 작업만" 규칙에서 예외다.

## 1. 누구를 위해, 무엇을
- **보스:** 김성진. 한국스마트미디어협회 이사(회장)다. 호칭은 "보스".
- **브랜드:** AI노마드연구소. 로고는 주황색 원형이다.
- **진행자 아이린:** 한국스마트미디어협회 AI 책임연구원 역할의 **AI 캐릭터**다.
  - 영상에는 "※ 아이린은 협회의 AI 캐릭터입니다"를 항상 표기한다.
- **현재 작업:** 클로드 입문 3일·7교시 강의 영상. 아이린이 진행하고, 1교시부터 하나씩 완성한다.

## 2. 사이트와 계정 (로그인은 보스의 Chrome에 이미 되어 있다. 비밀번호는 묻지도 입력하지도 않는다)

| 용도 | 사이트 / 주소 | 계정·채널 |
|---|---|---|
| 강의 기준 사이트 | https://bsmkorea1216sj.github.io/AIEdu/dashboard | GitHub Pages (저장소 bsmkorea1216sj/AIEdu) |
| 1교시 가이드북 | https://bsmkorea1216sj.github.io/AIEdu/week/1/session/1 (2교시는 session/2 …) | 같은 사이트 |
| 작업 기록·지시서 | https://github.com/bsmkorea1216sj/AIEdu → `irene-lecture/` | GitHub `bsmkorea1216sj` |
| 실습 화면 | https://claude.ai | 보스 계정. 스킬 `실무보고체`, `임원-3줄요약체`가 이미 있다 |
| 아이린 그림·썸네일 | https://chatgpt.com | 보스 계정 |
| 음성 | ChatGPT(CHATGPT_VOICE.md) 또는 CapCut 웹 https://www.capcut.com (12/7 EP1 음성은 '야무진 언니') | 보스 계정 |
| **아이린 말하는 클립** | **드리미나 Dreamina** https://dreamina.capcut.com (이미지 + 음성 → 립싱크 영상) | 보스 캡컷 계정 |
| 짧은 예고 영상 | Gemini / NotebookLM | 보스 구글 계정 |
| 유튜브 | YouTube Studio, 채널 **AI노마드연구소** (채널 ID UC56jdn5srhpuR4KQKnzO0iw). EP1 영상: https://youtu.be/j0crhN1nCTQ | bsmkorea1216@gmail.com |
| 블로그 | https://netk.tistory.com | 보스 티스토리 |
| 페이스북 개인 | https://www.facebook.com/sjnetk (김성진 실명·본인 얼굴 유지) | 메인 계정 |
| 페이스북 협회 페이지 | https://www.facebook.com/kosm2011 (한국스마트미디어협회) | sjnetk에서 관리 |
| 인스타그램 / 틱톡 | https://www.instagram.com/bsmkorea1216/ · 틱톡 bsmkorea1216 | 보스 계정 |
| 쇼핑몰 | https://bsmshop.cafe24.com (관리자 bsmshop) | ※ 강의 영상과는 연결하지 않는다 |
| 협회 홈페이지 | https://kosmedia.or.kr | — |
| 파일 저장 | `G:\내 드라이브\유튜브작업\` (Google Drive, bsmkorea1216@gmail.com) | 강의: `…\클로드3일과정\1교시\` |
| 캐릭터 원본 | 저장소 `irene-lecture/irene.png`, `irene_badge.png` | — |

## 3. 어제(12/7) 아이린 영상을 만든 방식 — 요약 (자세한 절차는 VIDEO_PIPELINE.md)
1. **보스 할 일부터 알린다.** 녹화·캡처·로그인처럼 보스가 해야 할 일을 시작 전에 목록으로 한 번에 말한다.
2. **대본은 장면 단위로 쓴다.** `## [장면 N]`, 그 아래 `[화면 지시]`, 그 아래 내레이션. 분량은 1분에 약 300자. 숫자는 읽는 소리대로 적는다(0원 → "영 원").
3. **음성은 장면마다 따로 만든다.** CapCut의 '야무진 언니' 목소리로, 한 번에 450자 이하씩 넣었다. 강의부터는 ChatGPT 음성(CHATGPT_VOICE.md)을 쓴다. 장면 길이는 음성 길이 + 0.8초로 맞춘다.
4. **화면 재료는 Python(PIL)으로 만든다.** 1920x1080, 남색 배경에 노랑·흰색·시안 글자. 아이린 배지와 로고를 넣고, 캡처는 액자 형태로 넣는다.
   - 아이린 장면은 전신 이미지와 얼굴 확대 크롭을 번갈아 쓴다. **확대(줌) 효과는 쓰지 않는다.**
5. **ffmpeg로 조립한다.**
   - 컷 하나는 최대 5.5초. 장면마다 mp4 파일을 하나씩 만든다.
   - concat으로 이어 붙이고, 음성은 0.3초 늦춰 합친다.
   - 인코딩: H.264, CRF 20, veryfast, 30fps.
   - 참고 코드: `ep1_build_reference.py`
6. **쇼츠:** 1080x1920 세로 크롭 + 상단 큰 제목, 약 37초.
7. **썸네일:** ChatGPT로 그리고 보스 확인 후 확정한다.
8. **업로드:** 유튜브는 비공개로 올린다(합성 콘텐츠 '예', AI 캐릭터 표기). 공개는 보스가 확인한 뒤에 한다. 블로그는 임시저장한다. 인스타·페북 릴스는 AI 라벨을 켠다.
9. **기록:** 결과를 `irene-lecture/1교시_결과.md`에 커밋하고, 보스에게는 링크만 짧게 보고한다.

## 4. 지금 Codex가 할 일 (1교시)
1. `git pull` 후 이 파일 → VIDEO_PIPELINE.md → WORK_ORDER.md → CHATGPT_VOICE.md 순서로 읽는다.
2. 대본은 저장소의 `irene-lecture/1교시_대본_v2.md`(커밋 ea1abcf)를 기준으로 쓴다. 이미 올라와 있다.
3. `G:\내 드라이브\유튜브작업\클로드3일과정\1교시\` 아래에 `voice\`, `clips\`, `out\` 폴더를 만든다.
4. WORK_ORDER 장면표대로 가이드북 화면과 claude.ai 실습 화면을 녹화한다.
5. 음성 샘플(S01)을 만들어 보스 승인을 받는다. API 키가 없으면 B안(ChatGPT '소리 내어 읽기' 녹음)을 쓴다.
6. 영상을 조립하고 썸네일을 만든다. 유튜브는 비공개, 블로그는 임시저장으로 올리고 결과를 커밋한다.

## 5. 금지와 원칙
- **보스가 직접 하는 일:** 비밀번호·API 키 발급·결제·약관 동의. Codex는 해당 화면을 열지 않는다. 키는 채팅이나 파일에 적지 않는다.
- **공개 게시는 보스 확인 후에만 한다.** 유튜브는 비공개, 블로그는 임시저장까지.
- **강의 영상 내용:** 돈·수익·주가 이야기 금지. 빅데이터 김교수 노출 금지. 보스 얼굴 변형 금지.
- **녹화 화면:** 대화 목록, 메일 주소 같은 개인정보는 가린다. 실습 데이터는 가이드북의 가상 데이터만 쓴다.
- **보고:** 토큰과 스크린샷은 최소로. 짧게 보고하고, 되돌릴 수 없는 작업은 하기 전에 확인한다.
