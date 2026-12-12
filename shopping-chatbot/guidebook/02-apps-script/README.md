# 02. Apps Script 연결

[← 가이드북 목차](../README.md) · 강의 슬라이드 23번

## 이 단계를 마치면
- 시트에 챗봇 코드를 붙이고 권한을 허용할 수 있습니다.

## 따라 하기
1. 시트 메뉴 **확장 프로그램 → Apps Script**를 엽니다.
2. [`../../apps-script/`](../../apps-script)의 `.gs` 파일을 같은 이름으로 만들어 내용을 붙여 넣습니다.
3. **+ → HTML**로 `chat` 파일을 만들고 [`chat.html`](../../apps-script/chat.html) 내용을 붙여 넣습니다.
4. 저장한 뒤 `readSettings`를 한 번 실행하고 권한을 허용합니다.
5. 시트와 따로 만든 프로젝트라면 시트 주소의 `/d/` 뒤 ID를 코드의 `SPREADSHEET_ID`에 넣습니다.

> [!NOTE]
> "Google에서 인증하지 않은 앱" 화면이 뜨는 것은 본인이 만든 스크립트에서 정상입니다. 아래쪽 작은 링크(안전하지 않음)로 이동한 뒤 허용합니다.

✅ **완료 기준**: `readSettings` 실행이 오류 없이 끝납니다.

다음: [03. Gemini 키](../03-gemini-key/README.md)
