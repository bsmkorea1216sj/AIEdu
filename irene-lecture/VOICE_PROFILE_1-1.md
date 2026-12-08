# 1-1 본인 음성 재사용 가이드

## 저장 위치

| 위치 | 내용 |
| --- | --- |
| C 드라이브의 Codex 작업 폴더 아래 `work/local-tts/` | 파이썬 가상 환경 `venv/`, 공개 모델 `model/`, 설치 캐시 |
| G 드라이브의 `내 드라이브/유튜브작업/클로드3일과정/` | 원본 `1.1.m4a`, `1.2.m4a` |
| 같은 G 드라이브 폴더의 `voice-profile/` | 재사용용 `lecture-voice-v1.safetensors` |
| 같은 G 드라이브 폴더의 `1교시/voice/` | 승인 원고 JSON, 속도를 적용한 WAV, 조립용 정규화 WAV. 속도 적용 전 WAV는 `raw/` |
| AIEdu `irene-lecture/` | 이 가이드와 [실행 스크립트](./voice_synthesis.py) |

목소리 프로필은 본인 음성을 재현할 수 있는 개인 데이터다. 원본 녹음, 프로필, 합성 WAV는 지정된 G 드라이브에서 관리한다. 프로필을 보유하면 후속 강의마다 원본을 다시 읽거나 녹음할 필요가 없다.

## 승인된 합성 설정

| 항목 | 값 |
| --- | --- |
| 모델 | [Qwen3-TTS-12Hz-0.6B-Base](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base), 리비전 `5d83992436eae1d760afd27aff78a71d676296fc` |
| 실행 환경 | Windows, Python 3.12.10, CPU용 PyTorch 2.15.0, qwen-tts 0.1.1, FFmpeg 실행 파일은 imageio-ffmpeg 0.8.2에서 제공 |
| 추론 | 오프라인, CPU, float32, SDPA, 한국어 지정 |
| 참조 구간 | `1.1.m4a`의 3.5초부터 5.5초간, `1.2.m4a`의 35초부터 10초간, 사이에 0.25초 무음, 24kHz 모노 |
| 목소리 데이터 | Qwen의 `x_vector_only_mode=True`에서 추출한 화자 임베딩을 safetensors로 저장 |
| 합성 | 승인 원고의 장면과 파트 순서를 유지, 문장 사이 0.12초 간격, 장면 난수 시드는 `42 + 구간 번호 - 2` |
| 속도 | FFmpeg `atempo=1.1`로 음높이를 유지하며 후처리 |
| 조립용 음량 | `loudnorm=I=-16:TP=-1.5:LRA=11`, 48kHz 모노 PCM16, 파일명 `vNN_n.wav` |

구간 2는 기존 두 참조의 임베딩으로 만든 샘플을 승인받았다. 원속도 21.00초, 배속 적용 후 19.07초다. 첫 시험의 CPU 합성은 170.9초였고, 모델 초기화와 다운로드는 별도로 측정했다. 원본 육성이 필요한 오프닝은 기존 `1.1.m4a`를 사용한다. 보존된 WAV가 승인본의 기준이다. 라이브러리나 CPU가 바뀌면 같은 설정으로 재합성한 WAV의 바이트 단위 일치를 기대하지 않는다.

## 새 원고로 실행

기존 노트북에서는 아래 설치 폴더의 모델과 가상 환경을 재사용한다. 설치 폴더의 전체 경로는 PowerShell에서 `$envRoot`를 출력해 확인할 수 있다. 같은 강의에서 새 구간을 시작하거나 중단 후 재개할 때는 `--scenes`의 번호를 조정한다.

```powershell
$envRoot = Join-Path $env:USERPROFILE 'Documents\Codex\2026-12-08\aiedu-pull-irene-lecture-codex-handoff\work\local-tts'
$project = 'G:\내 드라이브\유튜브작업\클로드3일과정'
$repo = Join-Path $project 'AIEdu'
$voice = Join-Path $project '1교시\voice'
$profile = Join-Path $project 'voice-profile\lecture-voice-v1.safetensors'
$env:HF_HOME = Join-Path $envRoot 'hf-cache'
$env:NUMBA_CACHE_DIR = Join-Path $envRoot 'numba-cache'

& (Join-Path $envRoot 'venv\Scripts\python.exe') -u (Join-Path $repo 'irene-lecture\voice_synthesis.py') --model (Join-Path $envRoot 'model') --profile $profile --script (Join-Path $voice 'capcut_1-1_chunks.json') --output $voice --scenes 3 4 5 6 7 8 9
```

후속 강의마다 `--script`와 `--output`을 해당 강의 폴더로 바꾼다. 원고는 `scene`(구간 번호), `part`(구간 안의 순번), `text`(승인된 내레이션)를 가진 JSON 객체의 배열이다. 처음에는 한 구간만 실행해 발음과 목소리를 점검한다. 파일이 존재하는 구간은 기존 파일을 사용하므로 다시 합성할 구간은 별도의 시험 출력 폴더로 보낸다. 구간별 WAV는 임시 파일을 완성한 뒤 확정 이름으로 이동한다.

프로필을 복구해야 하고 원본 두 파일이 있는 경우에만 위 명령에 `--references $project`를 붙인다. 원본 폴더와 새 프로필 파일을 지정하는 것만으로 프로필 생성까지 할 수 있다. 이 경우 `--script`, `--output`, `--scenes`는 생략한다.

## 새 PC에 설치

Python 3.12와 uv가 있는 Windows PC의 로컬 작업 폴더를 `$envRoot`로 지정한다. 프로필과 원고는 G 드라이브에서 참조한다. 설치와 모델 다운로드가 끝나면 음성 합성은 오프라인으로 실행한다. 모델 다운로드 용량은 약 2.52GB다.

```powershell
New-Item -ItemType Directory -Force -Path $envRoot | Out-Null
$env:UV_CACHE_DIR = Join-Path $envRoot 'uv-cache'
$env:UV_TOOL_DIR = Join-Path $envRoot 'uv-tools'
$env:UV_TOOL_BIN_DIR = Join-Path $envRoot 'uv-bin'
$env:HF_HOME = Join-Path $envRoot 'hf-cache'
$env:HF_HUB_DISABLE_TELEMETRY = '1'
$env:UV_LINK_MODE = 'copy'
$venv = Join-Path $envRoot 'venv'
uv venv --python 3.12 $venv
$python = Join-Path $venv 'Scripts\python.exe'
uv pip install --python $python --index-url https://download.pytorch.org/whl/cpu torch==2.15.0+cpu torchaudio==2.11.1+cpu
uv pip install --python $python qwen-tts==0.1.1 transformers==4.57.3 imageio-ffmpeg==0.8.2
uv tool run --from huggingface-hub hf download Qwen/Qwen3-TTS-12Hz-0.6B-Base `
    --revision 5d83992436eae1d760afd27aff78a71d676296fc `
    --local-dir (Join-Path $envRoot 'model')
```

## Claude 검수

합성 WAV를 승인 원고와 대조한다. 특히 대시보드, 말투 스킬, 숫자, Claude 모델 이름을 들어본다. `raw/`의 원속도 WAV로 발음과 생성 결과를 확인할 수 있다. [조립 가이드](./BUILD_GUIDE_1-1.md)에 따라 승인된 WAV로 조립하고, 구간 1·4·5·7·9의 검수용 정지 화면을 준비해 검수 c에서 멈춘다. 게시 단계에서는 당시 유튜브의 합성 콘텐츠 기준을 적용한다.
