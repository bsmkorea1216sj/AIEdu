# 지시서 — ChatGPT로 아이린 내레이션 음성 만들기

> 수행: 노트북 Claude Code. 대상 대본: `irene-lecture/1교시_대본_v2.md` (없으면 `1교시_대본.md`)
> 결과 위치: `G:\내 드라이브\유튜브작업\클로드3일과정\1교시\voice\` (폴더가 없으면 만든다)
> 이 지시서는 `WORK_ORDER.md` 4장 3번(음성) 단계를 대신한다. CapCut 음성은 쓰지 않는다.

## 0. 먼저 할 일
1. `G:\내 드라이브\유튜브작업\클로드3일과정\1교시\` 아래에 `voice\`, `clips\`, `out\` 폴더를 만든다.
2. 대본에서 `아이린:` 줄만 뽑아 장면별로 `voice\text\S01.txt` … 로 저장한다.
   - 읽기용 표기로 고친다: "12/5" → "12월 5일", "8,400개" → "팔천사백 개", "70%" → "칠십 퍼센트", "Sonnet" → "소넷", "Haiku" → "하이쿠", "Opus" → "오퍼스", "Projects" → "프로젝트", "/" → "슬래시".
3. **샘플 1개만 먼저** 만들어 보스에게 들려주고 목소리 승인을 받는다. 승인 전에는 전체를 만들지 않는다.

## 방법 A (권장) — OpenAI 음성 API로 자동 생성
품질이 일정하고 장면별 파일이 바로 나온다. 비용은 1교시 전체(약 3,000자)를 기준으로 수백 원 수준이다.

**보스가 할 일 (Claude는 하지 않음)**
- platform.openai.com에서 API 키를 발급하고 결제 수단을 등록한다.
- 노트북 환경변수 `OPENAI_API_KEY`에 키를 넣는다. 명령은 `setx OPENAI_API_KEY "sk-..."`이고, 넣은 뒤 터미널을 다시 연다.
- 키는 채팅에 붙여 넣지 않는다. 저장소와 파일에도 적지 않는다.

**Claude가 할 일**
1. `pip install openai`
2. `voice\make_voice.py`를 아래 내용으로 만들고 실행한다.
```python
import os, glob, pathlib
from openai import OpenAI
client = OpenAI()  # OPENAI_API_KEY 환경변수 사용
VOICE = os.environ.get("IRENE_VOICE", "coral")
INSTR = ("한국어 내레이터. 30대 초반의 밝고 또렷한 여성 강사 톤. "
         "친절하지만 야무지게, 교육 영상처럼 또박또박. 말 속도는 보통보다 약간 빠르게. "
         "문장 끝을 올리지 말고 자연스럽게 마무리. 숫자와 영어 단어는 정확히 발음.")
base = pathlib.Path(__file__).parent
only = os.environ.get("ONLY")  # 예: ONLY=S01 이면 샘플 1개만
for t in sorted(glob.glob(str(base / "text" / "S*.txt"))):
    sid = pathlib.Path(t).stem
    if only and sid != only: continue
    out = base / f"{sid}.mp3"
    with client.audio.speech.with_streaming_response.create(
        model="gpt-4o-mini-tts", voice=VOICE, instructions=INSTR,
        input=open(t, encoding="utf-8").read()) as r:
        r.stream_to_file(out)
    print("ok", out)
```
3. **샘플 만들기:** `set ONLY=S01` 다음 `python make_voice.py`를 실행한다.
   - 목소리 후보 3개(`coral`, `shimmer`, `marin`)로 각각 `S01_coral.mp3`처럼 만든다.
   - 보스에게 들려주고 하나를 고르게 한다.
4. 보스가 고른 목소리로 `IRENE_VOICE`를 지정하고, ONLY 없이 전체 장면을 생성한다.
5. `ffprobe`로 장면별 길이를 재서 `voice\durations.json`으로 저장한다. 장면 하나가 4,000자를 넘으면 나눠서 생성한다.

※ 이 API 모델(gpt-4o-mini-tts)은 OpenAI가 2027년 1월 6일 종료를 예고했다. 1교시~7교시 제작은 그 전에 끝낸다. 이후에는 OpenAI 안내를 따라 바꾼다.

## 방법 B — API 키 없이 ChatGPT 앱의 '소리 내어 읽기'를 녹음
API 결제를 원하지 않을 때 쓴다. 손이 더 많이 가고 품질도 들쭉날쭉할 수 있다.

1. **녹음 준비**
   - Audacity를 설치한다.
   - 녹음 장치를 **Windows WASAPI → 스피커(loopback)**로 정한다. 컴퓨터 소리를 그대로 녹음하는 설정이다.
   - 다른 소리(알림, 음악)는 모두 끈다.
2. **ChatGPT 설정**
   - chatgpt.com의 설정 › 음성에서 목소리를 고른다. 밝은 여성 목소리를 고르고, 샘플 1개로 보스 승인을 받는다.
3. **장면마다 반복**
   1. 새 채팅에 "아래 문장을 그대로 다시 써줘. 한 글자도 바꾸지 마." + 장면 텍스트를 보낸다.
   2. 답변 아래의 **소리 내어 읽기(스피커 아이콘)**를 누른다.
   3. Audacity로 녹음한다.
   4. 앞뒤 무음을 자르고 `voice\S01.mp3` … 로 내보낸다.
4. 답변이 원문과 다르면(단어가 바뀌는 등) 그 장면은 다시 만든다.

## 공통 확인
- 장면별 파일을 모두 들어 보고 확인한다. 잘못 읽은 곳(숫자, 영어, 고유명사)은 표기를 고쳐서 그 장면만 다시 만든다.
- 영상 설명란과 엔딩에 "아이린은 AI 캐릭터이며 음성은 AI로 생성했습니다"라고 표기한다.
- 실존 인물의 목소리를 흉내 내지 않는다. 보스 목소리 복제도 하지 않는다.
- 다 되면 `WORK_ORDER.md` 4장 4번(아이린 장면)으로 넘어간다.
- 작업 결과는 `irene-lecture/1교시_결과.md`에 적는다: 선택한 목소리, 방법 A·B 중 무엇을 썼는지, 총 길이.
