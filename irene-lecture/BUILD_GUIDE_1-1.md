# 1-1 영상 조립 세부 가이드 — 어제(EP1) 방식 그대로

> 읽는 사람: ChatGPT(Codex). 작성: Claude, 12/8 21:30. 보고는 [STATUS.md](./STATUS.md) '최신 보고'에 한 줄로 한다.
> 기준: EP1을 만든 방식([VIDEO_PIPELINE.md](./VIDEO_PIPELINE.md), [ep1_build_reference.py](./ep1_build_reference.py))을 1-1 보스 진행판([1-1_대본_보스.md](./1-1_대본_보스.md))에 적용한다.
> 결과물: `G:\내 드라이브\유튜브작업\클로드3일과정\1교시\out\[김성진]1-1. 팀장님 말투 그대로.mp4` (9:30~10:30, 1920x1080, 30fps)

## 0. 지금 상태와 남은 재료 (12/8 21:21 보고 기준)

| 재료 | 상태 | 파일 |
|---|---|---|
| 구간 1 시작 클립 | ✅ 완료 (40.30초, 자막 포함) | `clips\boss_01_전체육성_정지시안.mp4`, `.srt` |
| 원형 진행자 이미지(PIP) | ✅ | `boss\boss_living_pip.png` |
| 거실 이미지 3장 | ✅ 승인 | `boss\boss_living_front/side/smile.png` |
| 구간 2~9 음성 | ⏳ 캡컷 '본인 음성'으로 제작(보스 승인) | → `voice\v02.wav` ~ `v09.wav` |
| 실습 화면 녹화 | ⏳ Chrome 연결 대기 | → `caps\`, `clips\rec_*.mp4` |
| 드리미나 립싱크(구간 5·9) | ⏳ Chrome 연결 대기 | → `clips\boss_05.mp4`, `boss_09.mp4` |

**Chrome 막힘 해결:** Codex에서 작업 폴더를 `G:\내 드라이브\유튜브작업\클로드3일과정`으로 다시 열고 Chrome 도구를 재시작한다. 그래도 안 되면 STATUS에 한 줄 보고한다. 보스가 Chrome 확장을 다시 연결해야 할 수 있다. 녹화를 기다리지 말고 음성 → 카드 → 조립 준비를 먼저 끝낸다.

## 1. 폴더 구조 (어제와 같다)
```
1교시\
  voice\   v01_시작.m4a, v02.wav … v09.wav, durations.json
  boss\    boss_living_front/side/smile.png, boss_living_pip.png
  caps\    가이드·클로드 캡처 PNG (구간별 접두사: c02_, c03_, …)
  cards\   PIL 카드 PNG (제목 바, 문장 카드, 엔딩)
  clips\   boss_01_*.mp4, boss_05.mp4, boss_09.mp4, rec_04_*.mp4 …
  scenes\  S01.mp4 … S10.mp4  (구간별 완성 조각)
  out\     최종 mp4, srt, 썸네일, check_01~05.jpg
```
받아쓰기 도구, 모델, 임시 파일은 G 드라이브에 두지 않는다. `C:\Users\bsmko\` 아래 로컬 폴더에 둔다.

## 2. 음성 (캡컷 '본인 음성', 구간 2~9)
1. 원고는 [1-1_녹음원고.md](./1-1_녹음원고.md)의 구간 2~9를 그대로 쓴다. 숫자는 이미 읽는 소리대로 적혀 있다.
2. 캡컷 텍스트 읽기에서 **보스 본인 음성**을 고른다. 한 번에 450자 이하로 넣는다. 구간마다 `v02.wav`처럼 내보낸다.
   - 본인 음성을 등록하는 절차(보스 녹음 샘플, 동의)는 보스가 한다. 등록이 막히면 STATUS에 "캡컷 본인 음성 등록 필요"라고 한 줄 남기고 멈춘다.
   - 다른 목소리로 바꾸지 않는다.
3. 정리: `ffmpeg -i vNN.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 -ac 1 vNN_n.wav`
4. 길이 기록: `ffprobe -v error -show_entries format=duration -of csv=p=0 vNN_n.wav` → `durations.json`
5. 구간 1(실제 육성)과 2~9(합성)의 음량 차이가 2dB 안쪽이 되도록 구간 1도 같은 loudnorm으로 맞춘 사본을 쓴다.

## 3. 카드 (PIL, EP1 디자인 재사용 — `ep1_build_reference.py`의 bg/slide/card 함수)
- 1920x1080, 남색 그라데이션 배경. 제목은 노랑, 본문은 흰색, 강조는 시안.
- 우상단에 `G:\내 드라이브\유튜브작업\logo_ai_nomad.png`를 넣는다. **아이린 배지는 쓰지 않는다.**
- 만들 카드:
  - `cards\bar_NN.png`: 상단 자막 바. 투명 PNG, 높이 90px. 문구 "1-1 · 태스크 N — 제목"
  - `cards\quote_NN_k.png`: 문장 카드. 긴 문장의 앞부분을 큰 글씨로 넣는다. 구간마다 1~2장.
  - `cards\kw_05.png`: 구간 5에 쓰는 키워드 패널. "팀장 보고 / 임원 3줄 / 고객 안내", 화면 왼쪽 1/3.
  - `cards\kw_09.png`: 구간 9에 쓰는 키워드 패널. "① 템플릿 저장 ② 팀 말투 스킬 ③ 외부 메일 점검"
  - `cards\ending.png`: 엔딩 카드. 가이드 주소 `bsmkorea1216sj.github.io/AIEdu` · "다음: 1-2 엑셀 노가다 탈출" · "진행 영상 일부는 본인 사진·음성으로 AI 생성"
  - `cards\name.png`: 이름표. 투명 PNG. "김성진 · 한국스마트미디어협회 / AI노마드연구소"

## 4. 구간별 화면 계획 (어제의 plan 표와 같은 방식)

| 구간 | 음성 | 화면 재료 (순서대로 돌려 쓰기) | 오버레이 |
|---|---|---|---|
| S01 시작 | v01 (완성 클립 그대로) | `boss_01_전체육성_정지시안.mp4` | 이미 들어 있음 |
| S02 가이드 | v02 | c02_대시보드, c02_1-1목록, c02_준비물 | bar_02, PIP |
| S03 태스크 0 | v03 | c03_가이드표, rec_03_모델메뉴(또는 캡처) | bar_03, PIP |
| S04 태스크 1 | v04 | c04_메모, rec_04_요청1, c04_응답1, c04_응답2, c04_응답3(고객 메일 확대), quote_04 | bar_04, PIP |
| S05 중간 | v05 | boss_05(드리미나) 또는 side 정지 화면 + kw_05 | name |
| S06 태스크 2 | v06 | c06_샘플, c06_스킬요청, c06_스킬목록, rec_06_슬래시, c06_결과비교 | bar_06, PIP |
| S07 태스크 3 | v07 | c07_비포, c07_4요소, c07_애프터, c07_숫자확대(12월 5일·8,400개·70%) | bar_07, PIP |
| S08 확인 | v08 | c08_확인질문, c08_제출물 | bar_08, PIP |
| S09 종료 | v09 | boss_09(드리미나) 또는 smile 정지 화면 + kw_09 | name |
| S10 엔딩 | 구독·좋아요 멘트 후 사운드 페이드 아웃 | ending | 빅데이터 김교수 · 구독 · 좋아요 |

## 5. 조립 (ffmpeg, 어제 규칙)

오프닝 사운드 페이드 인, 엔딩 멘트, 마지막 페이드 아웃은 [시작·종료 음향과 엔딩 멘트](./VIDEO_PIPELINE.md#6-시작종료-음향과-엔딩-멘트)를 적용한다.
공통: `-c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -r 30`, 오디오는 `-c:a aac -b:a 192k -ar 48000`.

**① 컷 나누기**
- 구간 길이 = 음성 길이 + 0.8초.
- 그 길이를 문장 글자 수 비율로 나눠 컷마다 배정한다. **한 컷은 최대 5.5초**이고, 더 길면 재료를 바꿔 한 번 더 쓴다.
- 녹화 클립이 컷보다 길면 `setpts=PTS/2`~`/4`로 2~4배속하거나 잘라 쓴다. 대기 화면은 잘라 낸다.

**② 정지 이미지 컷** (줌 금지, 화면 그대로):
```
ffmpeg -y -framerate 30 -i in.png -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x0B1730,format=yuv420p,loop=-1:1,trim=duration=D" -c:v libx264 -crf 20 -preset veryfast -an cut.mp4
```

**③ 캡처 '액자'**: 어제 함수 `framed()`를 그대로 쓴다. 둥근 테두리 안에 축소한 캡처를 넣고, 위에 노란 설명 한 줄을 단다.

**④ 오버레이** (실습 구간):
- 상단 바: `overlay=0:0`
- 원형 진행자(PIP): `boss_living_pip.png`를 320px로 줄여 **오른쪽 아래**(`overlay=W-w-40:H-h-40`)에 둔다. 입력창이나 응답을 가리면 왼쪽 아래로 옮긴다.
- 구간 5·9의 이름표: 하단 왼쪽.

**⑤ 구간 묶기**:
- 컷을 concat demuxer와 `-c copy`로 이어 `scenes\SNN_v.mp4`를 만든다.
- 음성을 0.3초 늦춰 합친다: `-filter_complex "[1:a]adelay=300|300[a]" -map 0:v -map "[a]" -c:v copy -shortest`
- 결과는 `scenes\SNN.mp4`. 임시 이름으로 만들고, ffmpeg 종료 코드가 0일 때만 이름을 바꾼다.

**⑥ 전체 합치기**: `S01`~`S10`을 concat(`-c copy`)해서 `out\1-1_무자막.mp4`를 만든다. 해상도, fps, 코덱이 모두 같아야 한다.

**⑦ 자막**:
- 구간 1의 srt와 구간 2~9의 원고로 전체 srt를 만든다. 문장마다 시작과 끝을 음성 길이 비율로 배정한다.
- 자막을 영상에 새길 때는 최종 1회만 재인코딩한다:
```
ffmpeg -i out\1-1_무자막.mp4 -vf "subtitles=1-1.srt:force_style='FontName=Noto Sans CJK KR,FontSize=22,PrimaryColour=&HFFFFFF,BackColour=&H80000000,BorderStyle=3,Outline=0,MarginV=40'" -c:a copy out\[김성진]1-1. 팀장님 말투 그대로.mp4
```
- 업로드용 `.srt`는 따로 저장한다.

**⑧ 렌더 전 확인**: 구간 1·4·5·7·9의 대표 프레임을 `out\check_01~05.jpg`로 뽑아 본 뒤 최종 렌더를 **한 번만** 한다.
```
ffmpeg -ss T -i out\1-1_무자막.mp4 -frames:v 1 out\check_0N.jpg
```

## 6. 자체 검수 (ChatGPT) → Claude 검수 지점 c
1. 처음부터 끝까지 한 번 본다. 다음을 확인한다.
   - 음성과 자막 싱크
   - 숫자(12월 5일, 8,400개, 70%)가 화면과 맞는지
   - 대화 목록, 메일 주소, 금액이 가려졌는지
   - 아이린, 돈 이야기, 줌 효과가 없는지
   - 길이가 9:30~10:30인지
2. STATUS '최신 보고'에 한 줄로 쓴다: `날짜 / ChatGPT / 1-1 렌더 완료 (길이 mm:ss, check_01~05 경로) / Claude 검수 대기`
3. **업로드하지 않고 멈춘다.** Claude가 정지 화면 5장과 길이를 검수한 뒤 진행한다.

## 7. 검수 통과 후
- 썸네일: 1280x720. 거실 정면 사진 + "클로드 1-1 / 팀장님 말투 그대로" + "무료 계정 · 가이드북 따라하기". 돈 관련 문구는 넣지 않는다.
- 유튜브 AI노마드연구소 채널에 **비공개**로 올린다.
  - 제목: `[클로드 입문 1-1] 팀장님 말투 그대로 — 프롬프트 4요소 & 말투 스킬 | 무료 계정 따라하기`
  - 설명: 타임스탬프(구간 시작 시각), 1-1 가이드 링크, "진행 영상 일부는 본인 사진·음성으로 AI 생성"
  - 합성 콘텐츠: 예. srt도 함께 올린다.
- STATUS에 비공개 링크를 한 줄로 남기고 `1-1_결과.md`를 작성한다. **공개 전환은 보스가 한다.**
- 1.2.m4a는 1-2 시작 클립에 쓴다(SERIES_PART1_PLAN 다음 강).
