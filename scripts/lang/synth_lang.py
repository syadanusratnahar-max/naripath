"""Record every phrase of the language lessons.

Voices: Piper voices (pip install piper-tts) for Arabic, English, French and Chinese;
Open JTalk (pyopenjtalk) for Japanese. Each clip is Ogg Opus, named by a hash of
its text, in audio/lang/<code>/. Writes audio/lang/index.json: {code: {id: file}}.

Usage: python3 scripts/lang/synth_lang.py MODELS_DIR
Needs: pip install piper-tts pyopenjtalk; ffmpeg. MODELS_DIR holds the Piper voices
(e.g. vits-piper-ar_JO-kareem-medium/ar_JO-kareem-medium.onnx + .onnx.json).
"""
import hashlib, json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from lang_data import UNITS, parse

MODELS = sys.argv[1].rstrip("/")
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "audio", "lang")
VOICES = {"ar": "vits-piper-ar_JO-kareem-medium", "en": "vits-piper-en_US-amy-low",
          "fr": "vits-piper-fr_FR-siwis-medium", "zh": "vits-piper-zh_CN-huayan-medium"}

def encode(samples, rate, path):
    pcm = (np.clip(np.asarray(samples, dtype=np.float32), -1, 1) * 32767).astype("<i2").tobytes()
    out = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", "-",
                          "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.15",
                          "-ar", "24000", "-c:a", "libopus", "-b:a", "24k", "-application", "voip", "-map_metadata", "-1", "-f", "ogg", "-"],
                         input=pcm, capture_output=True, check=True).stdout
    open(path, "wb").write(out)

def piper(code):
    from piper import PiperVoice
    m = f"{MODELS}/{VOICES[code]}"
    onnx = [f for f in os.listdir(m) if f.endswith(".onnx")][0]
    return PiperVoice.load(f"{m}/{onnx}")

def piper_say(voice, text):
    from piper import SynthesisConfig
    chunks = list(voice.synthesize(text, syn_config=SynthesisConfig(length_scale=1.1)))
    return np.concatenate([c.audio_float_array for c in chunks]), voice.config.sample_rate

def main():
    data = parse(); index = {}
    for code, rows in data.items():
        os.makedirs(f"{OUT}/{code}", exist_ok=True)
        engine = None if code == "ja" else piper(code)
        index[code] = {}; made = 0
        for iid, row in rows.items():
            text = row[0]
            name = hashlib.sha1(f"{code}|{text}".encode()).hexdigest()[:12] + ".ogg"
            path = f"{OUT}/{code}/{name}"
            if not os.path.exists(path):
                if code == "ja":
                    import pyopenjtalk
                    wav, sr = pyopenjtalk.tts(text)
                    encode(wav / 32768.0, sr, path)
                else:
                    wav, sr = piper_say(engine, text)
                    encode(wav, sr, path)
                made += 1
            index[code][iid] = name
        keep = set(index[code].values())
        for f in os.listdir(f"{OUT}/{code}"):
            if f not in keep: os.remove(f"{OUT}/{code}/{f}")
        print(code, "clips", len(rows), "new", made, flush=True)
    json.dump(index, open(f"{OUT}/index.json", "w"), separators=(",", ":"))

if __name__ == "__main__":
    main()
