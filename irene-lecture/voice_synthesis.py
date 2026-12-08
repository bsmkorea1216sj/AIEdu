"""Render approved Korean narration with the lecture's local voice profile."""

import argparse
import json
import os
import re
import subprocess
import time
from pathlib import Path

os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"

import imageio_ffmpeg
import numpy as np
import soundfile as sf
import torch
from qwen_tts import Qwen3TTSModel
from qwen_tts.inference.qwen3_tts_model import VoiceClonePromptItem
from safetensors.torch import load_file, save_file


MODEL_ID = "Qwen/Qwen3-TTS-12Hz-0.6B-Base"
MODEL_REVISION = "5d83992436eae1d760afd27aff78a71d676296fc"
SAMPLE_RATE = 24000
REFERENCES = (("1.1.m4a", 3.5, 5.5), ("1.2.m4a", 35.0, 10.0))
SPEED = 1.1


def extract(ffmpeg, source, start, length):
    command = [
        ffmpeg, "-nostdin", "-v", "error", "-ss", str(start), "-i", str(source),
        "-t", str(length), "-vn", "-ac", "1", "-ar", str(SAMPLE_RATE),
        "-f", "f32le", "-",
    ]
    output = subprocess.run(command, check=True, stdout=subprocess.PIPE)
    return np.frombuffer(output.stdout, dtype="<f4").copy()


def save_profile(model, ffmpeg, profile, reference_dir):
    clips = [
        extract(ffmpeg, reference_dir / name, start, length)
        for name, start, length in REFERENCES
    ]
    reference = np.concatenate([clips[0], np.zeros(6000), clips[1]]).astype(np.float32)
    item = model.create_voice_clone_prompt(
        ref_audio=(reference, SAMPLE_RATE), x_vector_only_mode=True,
    )[0]
    profile.parent.mkdir(parents=True, exist_ok=True)
    temporary = profile.with_suffix(".partial.safetensors")
    metadata = {
        "model": MODEL_ID, "revision": MODEL_REVISION, "mode": "x-vector-only",
        "sample_rate": str(SAMPLE_RATE), "reference_clips": json.dumps(REFERENCES),
    }
    embedding = item.ref_spk_embedding.detach().cpu().float().contiguous()
    save_file({"speaker_embedding": embedding}, temporary, metadata=metadata)
    if not torch.equal(load_file(temporary)["speaker_embedding"], embedding):
        raise RuntimeError("The saved voice profile could not be verified")
    temporary.replace(profile)


def load_profile(profile):
    embedding = load_file(profile)["speaker_embedding"]
    if embedding.ndim != 1 or not torch.isfinite(embedding).all():
        raise ValueError("Invalid speaker embedding")
    return [VoiceClonePromptItem(
        ref_code=None, ref_spk_embedding=embedding,
        x_vector_only_mode=True, icl_mode=False,
    )]


def convert(ffmpeg, source, destination, filters):
    temporary = destination.with_name(destination.stem + ".partial.wav")
    subprocess.run([
        ffmpeg, "-nostdin", "-v", "error", "-y", "-i", str(source),
        "-af", filters, "-ac", "1", "-c:a", "pcm_s16le", str(temporary),
    ], check=True)
    temporary.replace(destination)


def render(model, profile, ffmpeg, chunks, output, scene):
    started = time.monotonic()
    torch.manual_seed(42 + scene - 2)
    name = f"v{scene:02d}"
    raw_dir = output / "raw"
    raw_dir.mkdir(parents=True, exist_ok=True)
    raw = raw_dir / f"{name}.wav"
    paced = output / f"{name}.wav"
    normalized = output / f"{name}_n.wav"

    if not raw.exists() and not paced.exists():
        parts = sorted(
            (part for part in chunks if int(part["scene"]) == scene),
            key=lambda part: int(part["part"]),
        )
        if not parts:
            raise ValueError(f"No approved narration for scene {scene}")
        segments = []
        for part in parts:
            sentences = re.split(r"(?<=[.!?。！？])\s+|\n+", part["text"].strip())
            for sentence in filter(None, sentences):
                sentence_started = time.monotonic()
                waves, rate = model.generate_voice_clone(
                    text=sentence, language="Korean", voice_clone_prompt=profile,
                    max_new_tokens=min(1536, max(192, len(sentence) * 15)),
                )
                wave = np.asarray(waves[0], dtype=np.float32)
                if rate != SAMPLE_RATE or wave.size < rate * 0.4 or not np.all(np.isfinite(wave)):
                    raise RuntimeError(f"Invalid synthesis for scene {scene}")
                segments.append(wave)
                print(json.dumps({
                    "scene": scene, "sentence": len(segments),
                    "audio_seconds": round(wave.size / rate, 2),
                    "compute_seconds": round(time.monotonic() - sentence_started, 1),
                }), flush=True)
        gap = np.zeros(2880, dtype=np.float32)
        samples = np.concatenate([
            segment for index, wave in enumerate(segments)
            for segment in ([gap, wave] if index else [wave])
        ])
        temporary = raw.with_name(name + ".partial.wav")
        sf.write(temporary, samples, SAMPLE_RATE, subtype="PCM_16")
        temporary.replace(raw)

    if not paced.exists():
        convert(ffmpeg, raw, paced, f"atempo={SPEED}")
    if not normalized.exists():
        convert(ffmpeg, paced, normalized, "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000")
    print(json.dumps({
        "scene": scene, "audio_seconds": round(sf.info(normalized).duration, 3),
        "compute_seconds": round(time.monotonic() - started, 1),
    }), flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", type=Path, required=True)
    parser.add_argument("--profile", type=Path, required=True)
    parser.add_argument("--references", type=Path, help="Directory holding the original 1.1 and 1.2 recordings")
    parser.add_argument("--script", type=Path, help="Approved narration JSON")
    parser.add_argument("--output", type=Path, help="G Drive lecture voice directory")
    parser.add_argument("--scenes", nargs="+", type=int)
    args = parser.parse_args()
    if args.scenes and not (args.script and args.output):
        parser.error("--scenes requires --script and --output")
    if not args.profile.exists() and not args.references:
        parser.error("A missing profile requires --references")

    torch.set_num_threads(min(8, os.cpu_count() or 4))
    torch.set_num_interop_threads(1)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    model = Qwen3TTSModel.from_pretrained(
        str(args.model), device_map="cpu", dtype=torch.float32,
        attn_implementation="sdpa", local_files_only=True,
    )
    if not args.profile.exists():
        save_profile(model, ffmpeg, args.profile, args.references)
    profile = load_profile(args.profile)
    print(json.dumps({"profile": "verified", "device": "cpu"}), flush=True)

    if args.scenes:
        chunks = json.loads(args.script.read_text(encoding="utf-8-sig"))
        args.output.mkdir(parents=True, exist_ok=True)
        for scene in args.scenes:
            render(model, profile, ffmpeg, chunks, args.output, scene)


if __name__ == "__main__":
    main()
