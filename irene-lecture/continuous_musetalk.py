"""Render the private 1-1 continuous portrait. Run on an authorized Linux CUDA host."""
import argparse
from pathlib import Path
import os
import shutil
import subprocess
import sys
import time

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("job_folder", type=Path)
parser.add_argument("--cache", type=Path, required=True, help="Writable scratch directory on the GPU host")
options=parser.parse_args()
job=options.job_folder.resolve()
ROOT=options.cache.resolve()
ROOT.mkdir(parents=True,exist_ok=True)
if not shutil.which("nvidia-smi"):
    raise SystemExit("Run on a host with a CUDA GPU and at least 8 GB of VRAM.")
gpu_mem = subprocess.check_output(["nvidia-smi","--query-gpu=memory.total","--format=csv,noheader,nounits"],text=True).splitlines()
if not gpu_mem or int(gpu_mem[0])<7680:
    raise SystemExit("The selected first GPU has less than 8 GB of VRAM.")

portrait=job/"portrait_closed_40s.mp4"
narration=job/"narration_60_to_300.wav"
opening=job/"approved_opening.mp4"
lesson=job/"practice_base.mp4"
for f in (portrait,narration,opening,lesson):
    if not f.is_file():
        raise FileNotFoundError(f)


import json

def run(*argv, cwd=None, env=None):
    subprocess.run([str(arg) for arg in argv], cwd=cwd, env=env, check=True)

env = os.environ.copy()
env.update({
    "HF_HOME": str(ROOT / "huggingface"),
    "HF_HUB_DISABLE_TELEMETRY": "1",
    "TORCH_HOME": str(ROOT / "torch"),
    "UV_CACHE_DIR": str(ROOT / "uv_cache"),
    "UV_PYTHON_INSTALL_DIR": str(ROOT / "python"),
    "PIP_CACHE_DIR": str(ROOT / "pip_cache"),
    "MPLCONFIGDIR": str(ROOT / "matplotlib"),
    "MPLBACKEND": "Agg",
})
for executable in ("ffmpeg", "ffprobe", "git"):
    if not shutil.which(executable):
        raise RuntimeError(f"GPU 작업 환경에서 {executable}을 찾을 수 없습니다.")
if not shutil.which("uv"):
    run(sys.executable, "-m", "pip", "install", "-q", "uv")
uv = shutil.which("uv") or str(Path(sys.executable).with_name("uv"))

def venv(name):
    home = ROOT / name
    python = home / "bin" / "python"
    if not python.is_file():
        run(uv, "python", "install", "3.10", env=env)
        run(uv, "venv", "--seed", "--python", "3.10", home, env=env)
    return python

def pip(python, *packages, cwd=None):
    run(python, "-m", "pip", "install", "--disable-pip-version-check", *packages, cwd=cwd, env=env)



def source_tree(name, url, revision):
    repo = ROOT / name
    if not (repo / ".git").is_dir():
        repo.mkdir(exist_ok=True)
        run("git", "init", cwd=repo)
        run("git", "remote", "add", "origin", url, cwd=repo)
    try:
        head = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=repo, stderr=subprocess.DEVNULL, text=True).strip()
    except subprocess.CalledProcessError:
        head = ""
    if head != revision:
        run("git", "fetch", "--depth", "1", "origin", revision, cwd=repo)
        run("git", "checkout", "--detach", revision, cwd=repo)
    return repo

def cli_requirements(repo):
    requirements = (repo / "requirements.txt").read_text(encoding="utf-8")
    output = ROOT / f"{repo.name}_cli_requirements.txt"
    output.write_text("\n".join(
        line for line in requirements.splitlines()
        if not line.strip().lower().startswith(("gradio==", "gradio>=", "gradio<"))
    ) + "\n", encoding="utf-8")
    return output

def weights(python, entries):
    run(python, "-c", "from huggingface_hub import hf_hub_download; import sys, json; "
        "[hf_hub_download(repo_id=r, filename=f, local_dir=d) for r, f, d in json.loads(sys.argv[1])]",
        json.dumps([(repo, name, str(folder)) for repo, name, folder in entries]), env=env)

def check_gpu(python):
    run(python, "-c", "import torch; assert torch.cuda.is_available(), 'CUDA GPU unavailable'; "
        "print('CUDA:', torch.version.cuda, '|', torch.cuda.get_device_name(0))", env=env)



def prepare_musetalk():
    repo = source_tree("MuseTalk", "https://github.com/TMElyralab/MuseTalk.git",
                       "c7513c27150a86d8c11222a5058940269fd06196")
    python = venv("env_musetalk")
    ready = python.parent.parent / ".ready"
    if not ready.exists():
        pip(python, "setuptools<81", "torch==2.0.1", "torchvision==0.15.2",
            "torchaudio==2.0.2", "--index-url", "https://download.pytorch.org/whl/cu118",
            "--extra-index-url", "https://pypi.org/simple")
        pip(python, "-r", cli_requirements(repo))
        pip(python, "openmim")
        mim = python.with_name("mim")
        run(mim, "install", "mmengine", cwd=repo, env=env)
        pip(python, "--only-binary=mmcv", "--find-links",
            "https://download.openmmlab.com/mmcv/dist/cu118/torch2.0/index.html", "mmcv==2.0.1", cwd=repo)
        pip(python, "wheel", cwd=repo)
        pip(python, "--no-build-isolation", "--no-deps", "chumpy==0.70", cwd=repo)
        run(mim, "install", "mmdet==3.1.0", "mmpose==1.1.0", cwd=repo, env=env)
        check_gpu(python)
        ready.touch()
    models = repo / "models"
    weights(python, [
        ("TMElyralab/MuseTalk", "musetalkV15/musetalk.json", models),
        ("TMElyralab/MuseTalk", "musetalkV15/unet.pth", models),
        ("stabilityai/sd-vae-ft-mse", "config.json", models / "sd-vae"),
        ("stabilityai/sd-vae-ft-mse", "diffusion_pytorch_model.bin", models / "sd-vae"),
        ("openai/whisper-tiny", "config.json", models / "whisper"),
        ("openai/whisper-tiny", "preprocessor_config.json", models / "whisper"),
        ("openai/whisper-tiny", "pytorch_model.bin", models / "whisper"),
        ("yzd-v/DWPose", "dw-ll_ucoco_384.pth", models / "dwpose"),
    ])
    parser_models = models / "face-parse-bisent"
    parser_models.mkdir(parents=True, exist_ok=True)
    bisenet = parser_models / "79999_iter.pth"
    if not bisenet.is_file():
        run(python, "-c", "import gdown, sys; assert gdown.download(id='154JgKpzCPW82qINcVieuPH3fZ2e0P812', "
            "output=sys.argv[1], quiet=False)", bisenet, env=env)
    resnet = parser_models / "resnet18-5c106cde.pth"
    if not resnet.is_file():
        run("curl", "-fsSL", "--retry", "2", "-o", resnet,
            "https://download.pytorch.org/models/resnet18-5c106cde.pth", env=env)
    return repo, python, models


GUARD_SOURCE = '"""Composite lip-sync video over the filmed source and verify the protected pixels."""\n\nimport argparse\nfrom fractions import Fraction\nfrom hashlib import sha256\nimport json\nfrom pathlib import Path\nimport subprocess\n\nimport cv2\nimport numpy as np\n\n\nLIP_OUTLINE = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291,\n               375, 321, 405, 314, 17, 84, 181, 91, 146]\n\n\ndef probe_video(path):\n    metadata = subprocess.check_output([\n        "ffprobe", "-v", "error", "-select_streams", "v:0",\n        "-show_entries", "stream=width,height,avg_frame_rate,pix_fmt,nb_frames",\n        "-of", "json", str(path),\n    ])\n    return json.loads(metadata)["streams"][0]\n\n\ndef speech_envelope(audio, fps, frames):\n    import webrtcvad\n\n    pcm = subprocess.check_output([\n        "ffmpeg", "-nostdin", "-v", "error", "-i", str(audio),\n        "-vn", "-ac", "1", "-ar", "16000", "-f", "s16le", "-",\n    ])\n    vad = webrtcvad.Vad(2)\n    packet = 640  # 20 ms of mono 16 kHz, 16-bit PCM\n    voiced = []\n    for i in range(0, len(pcm), packet):\n        chunk = pcm[i:i + packet].ljust(packet, b"\\x00")\n        # The energy check suppresses the detector\'s hangover on quiet tails.\n        amplitude = np.frombuffer(chunk, dtype="<i2").astype(np.float32) / 32768\n        active = np.sqrt(np.mean(amplitude * amplitude)) > .006\n        voiced.append(bool(active and vad.is_speech(chunk, 16000)))\n    if not voiced or not any(voiced):\n        return np.zeros(frames, dtype=np.float32)\n    weights = np.zeros(len(voiced), dtype=np.float32)\n    i = 0\n    while i < len(voiced):\n        if not voiced[i]:\n            i += 1\n            continue\n        j = i + 1\n        while j < len(voiced) and voiced[j]:\n            j += 1\n        for k in range(i, j):\n            phase = min(1.0, (k - i + 1) / 3, (j - k) / 3)\n            weights[k] = phase * phase * (3 - 2 * phase)\n        i = j\n    return np.asarray([\n        weights[min(int((frame + .5) / fps / .02), len(weights) - 1)]\n        for frame in range(frames)\n    ], dtype=np.float32)\n\n\ndef decoded_frames(path, width, height, count, filters=()):\n    args = [\n        "ffmpeg", "-nostdin", "-v", "error", "-i", str(path),\n        "-map", "0:v:0", "-an",\n    ]\n    if filters:\n        args += ["-vf", ",".join(filters)]\n    args += [\n        "-frames:v", str(count), "-c:v", "rawvideo",\n        "-threads", "1", "-pix_fmt", "yuv420p", "-f", "rawvideo", "-",\n    ]\n    size = width * height * 3 // 2\n    with subprocess.Popen(args, stdout=subprocess.PIPE) as decoder:\n        assert decoder.stdout is not None\n        for i in range(count):\n            data = decoder.stdout.read(size)\n            if len(data) != size:\n                raise RuntimeError(f"{path.name}: {i + 1}번째 프레임을 읽지 못했습니다.")\n            yield data\n        decoder.stdout.close()\n        if decoder.wait():\n            raise RuntimeError(f"{path.name}: 프레임 읽기에 실패했습니다.")\n\n\ndef generated_filters(width, height, fps, advance):\n    timing = [f"fps={fps}", f"scale={width}:{height}:flags=bicubic", "setsar=1"]\n    if advance > 0:\n        timing += [f"trim=start_frame={advance}", "setpts=PTS-STARTPTS"]\n    elif advance < 0:\n        timing += [f"tpad=start_mode=clone:start={-advance}"]\n    return timing + ["tpad=stop_mode=clone:stop=3"]\n\n\ndef mouth_mask(points, width, height):\n    outline = points[LIP_OUTLINE] * [width, height]\n    left, upper = outline.min(axis=0)\n    right, lower = outline.max(axis=0)\n    span = float(right - left)\n    mask = np.zeros((height, width), np.uint8)\n    if span < 4:\n        return mask\n\n    # Keep the face contour, nose and neck out of the affected set.\n    chin = min(height - 1, float(points[152, 1] * height) - 1)\n    nose = float(points[2, 1] * height)\n    outer_top = max(0.0, nose + 1, upper - .16 * span)\n    inner_top = max(outer_top + .5, upper - .045 * span)\n    outer_bottom = chin\n    inner_bottom = chin - np.clip(.10 * span, 2, 9)\n    if inner_top > upper or inner_bottom < lower:\n        return mask\n\n    center = (left + right) / 2\n    half = .68 * span\n    fade = max(2.0, .13 * span)\n    x1 = max(0, int(np.floor(center - half - fade)))\n    x2 = min(width, int(np.ceil(center + half + fade)) + 1)\n    y1 = max(0, int(np.floor(outer_top)))\n    y2 = min(height, int(np.ceil(outer_bottom)) + 1)\n    if x1 >= x2 or y1 >= y2:\n        return mask\n\n    y, x = np.ogrid[y1:y2, x1:x2]\n    taper_start = min(inner_bottom - 1, lower + .14 * span)\n    taper = np.clip((y - taper_start) / max(1, outer_bottom - taper_start), 0, 1)\n    core_half = half * (1 - .46 * taper)\n    horizontal = np.clip((core_half + fade - np.abs(x - center)) / fade, 0, 1)\n    upper_edge = np.clip((y - outer_top) / (inner_top - outer_top), 0, 1)\n    lower_edge = np.clip((outer_bottom - y) / (outer_bottom - inner_bottom), 0, 1)\n    alpha = np.minimum(horizontal, np.minimum(upper_edge, lower_edge))\n    mask[y1:y2, x1:x2] = np.rint(255 * alpha * alpha * (3 - 2 * alpha)).astype(np.uint8)\n    return mask\n\n\ndef composite_yuv(source, generated, mask, weight, width, height):\n    if not weight or not np.any(mask):\n        return source\n    original = np.frombuffer(source, dtype=np.uint8)\n    altered = np.frombuffer(generated, dtype=np.uint8)\n    result = original.copy()\n    # Speech weight is a gate. The mouth core always uses the generated pixels.\n    alpha_y = mask\n    alpha_c = ((mask.reshape(height // 2, 2, width // 2, 2)\n                .sum(axis=(1, 3), dtype=np.uint16) + 2) // 4).astype(np.uint8)\n    y_size = width * height\n    chroma_size = y_size // 4\n    for start, alpha in ((0, alpha_y), (y_size, alpha_c), (y_size + chroma_size, alpha_c)):\n        weights = alpha.reshape(-1)\n        chosen = np.flatnonzero(weights)\n        pixels = start + chosen\n        a = weights[chosen].astype(np.uint32)\n        o = original[pixels].astype(np.uint32)\n        n = altered[pixels].astype(np.uint32)\n        result[pixels] = ((o * (255 - a) + n * a + 127) // 255).astype(np.uint8)\n    return result.tobytes()\n\n\ndef find_lips(frame, width, height, detector, index, fps):\n    import mediapipe as mp\n\n    buffer = np.frombuffer(frame, dtype=np.uint8).reshape((height * 3 // 2, width))\n    rgb = cv2.cvtColor(buffer, cv2.COLOR_YUV2RGB_I420)\n    if width > 640:\n        rgb = cv2.resize(rgb, (640, round(height * 640 / width)), interpolation=cv2.INTER_AREA)\n    image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)\n    result = detector.detect_for_video(image, round(index * 1000 / fps))\n    if not result.face_landmarks:\n        return None\n    return np.array([(p.x, p.y) for p in result.face_landmarks[0]], dtype=np.float32)\n\n\ndef protect_video(source, generated, audio, face_model, output, advance):\n    import mediapipe as mp\n\n    cv2.setNumThreads(2)\n    meta = probe_video(source)\n    width, height = meta["width"], meta["height"]\n    fps = Fraction(meta["avg_frame_rate"])\n    count = int(meta["nb_frames"])\n    if meta["pix_fmt"] != "yuv420p" or width % 2 or height % 2 or count <= 0:\n        raise RuntimeError("yuv420p 입력 영상의 형식을 확인해 주세요.")\n    speech = speech_envelope(audio, float(fps), count)\n    options = mp.tasks.vision.FaceLandmarkerOptions(\n        base_options=mp.tasks.BaseOptions(model_asset_path=str(face_model)),\n        running_mode=mp.tasks.vision.RunningMode.VIDEO,\n        num_faces=1,\n        min_face_detection_confidence=.5,\n    )\n    expected = []\n    edited = 0\n    missing = 0\n    original = decoded_frames(source, width, height, count)\n    edited_source = decoded_frames(generated, width, height, count, generated_filters(width, height, fps, advance))\n    temp = output.with_name("protected_video_only.mp4")\n    with mp.tasks.vision.FaceLandmarker.create_from_options(options) as detector, subprocess.Popen([\n        "ffmpeg", "-nostdin", "-v", "error", "-y",\n        "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", f"{width}x{height}",\n        "-r", str(fps), "-i", "-", "-an",\n        "-c:v", "libx264", "-preset", "veryfast", "-crf", "0", "-pix_fmt", "yuv420p", str(temp),\n    ], stdin=subprocess.PIPE) as encoder:\n        assert encoder.stdin is not None\n        for i, (base, new) in enumerate(zip(original, edited_source, strict=True)):\n            final = base\n            if speech[i] > 0:\n                points = find_lips(base, width, height, detector, i, float(fps))\n                if points is None:\n                    missing += 1\n                else:\n                    mask = mouth_mask(points, width, height)\n                    final = composite_yuv(base, new, mask, speech[i], width, height)\n                    edited += final != base\n            expected.append(sha256(final).digest())\n            encoder.stdin.write(final)\n        encoder.stdin.close()\n        if encoder.wait():\n            raise RuntimeError("입 주변을 합성한 영상 저장에 실패했습니다.")\n    if (speech.any() and edited == 0) or missing > count * .08:\n        raise RuntimeError(f"검수 가능한 합성을 만들지 못했습니다. 합성 {edited}프레임, 추적 실패 {missing}프레임")\n    for i, (frame, digest) in enumerate(zip(decoded_frames(temp, width, height, count), expected, strict=True)):\n        if sha256(frame).digest() != digest:\n            raise RuntimeError(f"{i + 1}번째 프레임의 무손실 검증에 실패했습니다.")\n    subprocess.run([\n        "ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(temp), "-i", str(audio),\n        "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",\n        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(output),\n    ], check=True)\n    print(f"검증 완료 · {width}×{height} / {fps}fps / {count}프레임 · 발화 합성 {edited}프레임 · 검출 무음 {int((speech == 0).sum())}프레임")\n\n\ndef main():\n    parser = argparse.ArgumentParser()\n    for name in ("source", "generated", "audio", "face-model", "output"):\n        parser.add_argument(f"--{name}", type=Path, required=True)\n    parser.add_argument("--advance", type=int, default=0, choices=range(-2, 3))\n    args = parser.parse_args()\n    protect_video(args.source, args.generated, args.audio, args.face_model, args.output, args.advance)\n\n\nif __name__ == "__main__":\n    main()\n'



def ff(*args):
    run("ffmpeg","-nostdin","-hide_banner","-loglevel","error","-y",*args)

def stream_info(path, kind="v:0"):
    raw=subprocess.check_output(["ffprobe","-v","error","-select_streams",kind,"-show_streams","-of","json",str(path)])
    return json.loads(raw)["streams"][0]

def concat_list(path, files):
    def line(f):
        escaped=str(f).replace("'", "'\\''")
        return f"file '{escaped}'\n"
    path.write_text("ffconcat version 1.0\n"+"".join(map(line,files)),encoding="utf-8")
    return path

repo, python, models=prepare_musetalk()
guard_path=ROOT/"guard_mouth_continuous.py"
guard_path.write_text(GUARD_SOURCE,encoding="utf-8")
mask_python=venv("env_mouth_guard")
ready=mask_python.parent.parent/".ready"
if not ready.exists():
    pip(mask_python,"numpy==1.26.4","opencv-contrib-python==4.11.0.86","mediapipe==0.10.21","webrtcvad-wheels==2.0.14")
    ready.touch()
landmark=ROOT/"face_landmarker.task"
if not landmark.exists():
    run("curl","-fsSL","--retry","2","-o",landmark,
        "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",env=env)

jobs={}
chunks=[]
for start in range(0,240,10):
    end=start+10
    left,right=max(0,start-.5),min(240,end+.5)
    name=f"shot_{start:03}"
    section=ROOT/name
    section.mkdir(exist_ok=True)
    reference,audio=section/"reference.mp4",section/"audio.wav"
    protected,trimmed=section/"protected.mp4",section/"trimmed.mp4"
    if not reference.exists():
        # The same bust is used across the lesson. Include overlap for audio context.
        ff("-ss",left % 39.8,"-stream_loop","-1","-i",portrait,"-t",right-left,"-an","-vf","fps=30,setsar=1",
           "-c:v","libx264","-crf","18","-pix_fmt","yuv420p",reference)
    if not audio.exists():
        ff("-ss",left,"-i",narration,"-t",right-left,"-ar","48000","-ac","1","-c:a","pcm_s16le",audio)
    raw_name=f"{name}_raw.mp4"
    if not trimmed.exists():
        jobs[name]={"video_path":str(reference),"audio_path":str(audio),"result_name":raw_name}
    chunks.append((start,left,reference,audio,protected,trimmed,raw_name))

result_dir=ROOT/"musetalk_continuous"
if jobs:
    config=ROOT/"musetalk_continuous.yaml"
    config.write_text(json.dumps(jobs),encoding="utf-8")
    run(python,"-m","scripts.inference","--inference_config",config,"--result_dir",result_dir,
        "--unet_model_path",models/"musetalkV15/unet.pth","--unet_config",models/"musetalkV15/musetalk.json",
        "--version","v15","--ffmpeg_path",str(Path(shutil.which("ffmpeg")).parent),"--batch_size","2",
        "--use_float16",cwd=repo,env=env)

for start,left,reference,audio,protected,trimmed,raw_name in chunks:
    if trimmed.exists() and int(stream_info(trimmed)["nb_frames"])==300:
        continue
    raw=result_dir/"v15"/raw_name
    # Entire source shots can be quiet; keep the naturally closed input pose in that case.
    run(mask_python,guard_path,"--source",reference,"--generated",raw,"--audio",audio,
        "--face-model",landmark,"--output",protected,"--advance","0",env=env)
    ff("-ss",start-left,"-i",protected,"-frames:v",300,"-an","-c:v","libx264","-preset","veryfast","-crf","17",
       "-bf","0","-pix_fmt","yuv420p",trimmed)
    assert int(stream_info(trimmed)["nb_frames"])==300,trimmed
    print(f"Verified portrait frames {start:03}–{start+10:03} s",flush=True)

face_list=concat_list(ROOT/"portrait.ffconcat",[row[5] for row in chunks])
face=ROOT/"portrait_240s.mp4"
ff("-f","concat","-safe","0","-i",face_list,"-c","copy",face)
assert int(stream_info(face)["nb_frames"])==7200

mask=ROOT/"circle_mask.png"
ff("-f","lavfi","-i","color=black:s=306x306","-vf",
   "format=gray,geq=lum='clip((152-hypot(X-152.5,Y-152.5))*160,0,255)'","-frames:v",1,"-threads","1",mask)
out_body=ROOT/"practice_240s_with_continuous_circle.mp4"
# Keep important source UI outside the circle by reserving a right-hand column.
filters="[0:v]split[intro_body][closing];[intro_body]trim=end=225,setpts=PTS-STARTPTS,scale=1536:864,pad=1920:1080:20:68:0x12161f[demo];[closing]trim=start=225,setpts=PTS-STARTPTS,crop=1016:1080:904:0,scale=1016:1080,pad=1920:1080:145:0:0x151820[close];[demo][close]concat=n=2:v=1:a=0[base];[1:v]scale=306:306[speaker];[speaker][2:v]alphamerge[circle];[base][circle]overlay=x=1588:y=736:format=auto,format=yuv420p[v]"
ff("-i",lesson,"-i",face,"-loop",1,"-framerate",30,"-i",mask,"-i",narration,
   "-filter_complex_threads",2,"-filter_complex",filters,"-map","[v]","-map","3:a:0","-t",240,
   "-c:v","libx264","-preset","veryfast","-crf",18,"-bf",0,"-c:a","aac","-b:a","192k",out_body)
assert int(stream_info(out_body)["nb_frames"])==7200,out_body

manifest=concat_list(ROOT/"complete.ffconcat",[opening,out_body])
temp=ROOT/"complete_before_timestamp_check.mp4"
ff("-f","concat","-safe","0","-i",manifest,"-c","copy",temp)
video=stream_info(temp)
assert video["time_base"]=="1/15360"
shift=int(video["start_pts"])
verified=job/"1-1_v5_원형진행자_연속립싱크_5분.mp4"
partial=verified.with_suffix(".partial.mp4")
ff("-copyts","-i",temp,"-map","0","-c","copy","-bsf:v",
   f"setts=pts=PTS-{shift}:dts=N*512-1024:duration=512","-avoid_negative_ts","disabled","-movflags","+faststart",partial)
meta=stream_info(partial)
assert (int(meta["nb_frames"]),meta["avg_frame_rate"])==(9000,"30/1"),meta
partial.replace(verified)
for i,seconds in enumerate((66.0,105.8,218.2),1):
    ff("-ss",seconds,"-i",verified,"-frames:v",1,"-q:v",2,job/f"발화_검수_{i:02}.jpg")
print(verified,flush=True)
