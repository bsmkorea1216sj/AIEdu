---
title: '[5교시] 코딩 0% 바이브코딩 입문 — Claude Code'
week: 2
session: 1
awsServices:
  - Claude Code
  - VS Code
  - PapaParse
learningObjectives:
  - VS Code 터미널에서 Claude Code를 설치하고 로그인할 수 있습니다.
  - PRD.md를 근거로 첫 명령을 내려 CSV 뷰어 index.html을 만들 수 있습니다.
  - 데이터가 내 PC 브라우저 안에서만 처리되는 구조를 설명할 수 있습니다.
---

# [5교시] 코딩 0% 바이브코딩 입문 — Claude Code

> [!TIP]
> 강의자료 **7쪽 5교시**의 실습과제입니다. 4교시에 만든 `PRD.md`와 트랙 CSV를 내 PC 폴더에 넣고, **Claude Code**에 첫 명령을 내려 CSV를 끌어다 놓으면 표로 보여 주는 웹앱 1차 버전을 만듭니다. 코드는 한 줄도 직접 쓰지 않습니다.
>
> **예상 시간**: 약 60분 · **결과물**: 내 PC에서 열리는 `index.html` (CSV 뷰어 1차 버전)

> [!DOWNLOAD]
> [week2-1-claude-code-start-kit.zip](/files/week2/week2-1-claude-code-start-kit.zip)
> - `PRD_예시_트랙A.md` - 4교시 PRD를 못 끝낸 경우 쓰는 예시 PRD
> - `트랙A·B·C CSV` - 2교시와 같은 트랙 샘플 CSV 3종
> - `함정 CSV 3종` - 4교시와 같은 함정 CSV (6교시 디버깅에서 사용)

> [!ARCHITECTURE] 서버 없는 정적 웹앱 구조
>
> | 단계 | 하는 일 | 도구 |
> |---|---|---|
> | 1. 업로드 | CSV 드래그&드롭 (외부 서버 전송 X) | 브라우저 |
> | 2. 파싱 | CSV를 표 데이터로 변환, 한글 인코딩 처리 | PapaParse |
> | 3. 계산 | KPI·임계치 초과 자동 탐지 | 자바스크립트 |
> | 4. 출력 | 카드·차트·리포트 | Chart.js |
>
> 데이터가 **내 PC 브라우저 안에서만** 처리되므로 사내 보안 정책과 부딪히지 않습니다.

## 태스크 0: 사전 준비 확인

1. 왼쪽 메뉴 **⚙️ 사전 준비**의 체크리스트를 확인합니다. Claude Code는 **Claude Pro 이상** 유료 계정이 필요합니다(무료 플랜 불가).

✅ **태스크 완료**: 계정과 프로그램 준비 상태를 확인했습니다.

## 태스크 1: VS Code & Claude Code 환경 세팅

> [!CONCEPT] 바이브코딩(Vibe Coding)
>
> 코드를 외우지 않고 **만들고 싶은 기능과 의도(Vibe)를 말로 지시**하면 AI가 코드를 쓰고, 사람은 화면을 보고 확인·승인하는 협업 방식입니다. 사람의 역할은 **지시 → 확인 → 승인**입니다.

2. 바탕화면에 실습 폴더를 만듭니다. 이름은 영어로: `csv-webapp`

3. VS Code를 열고 **파일 → 폴더 열기**로 `csv-webapp`을 엽니다.

4. 상단 메뉴 **터미널 → 새 터미널**을 엽니다.

5. Claude Code를 설치합니다. 내 컴퓨터에 맞는 명령 하나만 실행합니다.

**Windows (PowerShell, 프롬프트가 `PS C:\`로 시작)**

```powershell
irm https://claude.ai/install.ps1 | iex
```

**macOS**

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

6. 터미널을 **닫았다가 새로 열고** 설치를 확인합니다.

```bash
claude --version
```

> [!OUTPUT]
> ```
> 2.x.x (Claude Code)
> ```

> [!TROUBLESHOOTING]
> - `claude` 명령을 찾을 수 없다고 나오면: VS Code를 완전히 껐다 켭니다. 그래도 안 되면 강사에게 손을 듭니다.
> - Windows에서 `'irm' is not recognized`가 나오면: PowerShell이 아니라 CMD입니다. 터미널 오른쪽 위 ∨ 메뉴에서 **PowerShell**을 고릅니다.
> - Node.js가 이미 설치되어 있다면 `npm install -g @anthropic-ai/claude-code` 로도 설치할 수 있습니다.

7. Claude Code를 실행하고 로그인합니다.

```bash
claude
```

8. 처음 실행하면 브라우저가 열립니다. **Claude 계정(Pro 이상)** 으로 로그인하고 승인한 뒤 터미널로 돌아옵니다.

9. 이 폴더를 신뢰하느냐고 물으면 **Yes**를 고릅니다.

✅ **태스크 완료**: VS Code 터미널에서 Claude Code가 실행됩니다.

## 태스크 2: 설계도 투입

10. `csv-webapp` 폴더에 아래 두 파일을 넣습니다. (VS Code 왼쪽 탐색기로 끌어다 놓으면 됩니다.)
    - 4교시에 만든 `PRD.md` (없으면 `PRD_예시_트랙A.md`를 `PRD.md`로 이름 바꿔 사용)
    - 내 트랙 CSV 1개

11. Claude Code에 폴더 내용을 확인시킵니다.

```text
이 폴더에 있는 파일들을 확인하고, PRD.md를 읽은 다음 내가 만들 앱을 세 줄로 요약해줘. 아직 코드는 만들지 마.
```

12. 요약이 내 의도와 다르면 바로잡습니다. 예: "아니야, 서버 없이 브라우저에서만 처리해야 해."

✅ **태스크 완료**: Claude Code가 PRD.md를 읽고 만들 앱을 이해했습니다.

## 태스크 3: 첫 명령으로 CSV 뷰어 뼈대 실행

13. 첫 개발 명령을 보냅니다.

```text
PRD.md를 읽고, CSV 파일을 드래그&드롭하면 표로 띄우는 index.html을 만들어줘.
- 파일 하나(index.html)로 만들고, PapaParse는 CDN으로 불러와
- 지금은 표 보여주기까지만. 차트와 알람은 다음 단계에서 할 거야
- 데이터는 외부로 보내지 마
```

14. Claude Code가 파일을 만들거나 고치기 전에 **허락을 물으면** 내용을 읽고 승인합니다.

> [!NOTE]
> 승인 화면에서 무엇을 만드는지 한 번은 꼭 읽습니다. "이 폴더 밖의 파일을 지우겠다"처럼 이상한 요청은 거절합니다. 사람의 역할은 **확인·승인**입니다.

15. 탐색기에서 만들어진 `index.html`을 **Chrome으로 엽니다.** (파일 우클릭 → 파일 탐색기에서 표시 → 더블클릭)

16. 트랙 CSV를 화면에 끌어다 놓고 표가 나오는지 확인합니다.

| 체크 | 확인할 것 |
|---|---|
| ☐ | CSV를 끌어다 놓으면 표가 나온다 |
| ☐ | 한글이 깨지지 않는다 |
| ☐ | 행 수가 엑셀과 같다 (A 112 / B 320 / C 122) |
| ☐ | 인터넷 연결을 끊어도 이미 열린 화면에서 CSV가 읽힌다 → 외부 전송이 없다는 증거 |

17. 안 되는 것이 있으면 **그대로 말로** 알립니다.

```text
CSV를 끌어다 놓아도 아무 반응이 없어. 원인을 찾아서 고쳐줘.
```

✅ **태스크 완료**: 내 첫 웹앱(CSV 뷰어 1차 버전)이 브라우저에서 동작합니다.

## 확인 질문

- 오늘 내가 직접 쓴 코드는 몇 줄인가요? 대신 내가 한 일은 무엇이었나요?
- PRD.md에 없던 기능을 Claude Code가 임의로 넣었나요? 그렇다면 PRD에 무엇을 더 적어야 할까요?

## 제출물

1. `claude --version` 결과 캡처
2. CSV 표가 보이는 브라우저 화면 캡처
