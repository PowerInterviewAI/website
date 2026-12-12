"""Mixes a chapter's narration, call voices, clicks, keys and music to a loudness-matched WAV.
usage: mix.py <mix.json>"""
import json, subprocess, sys
import numpy as np

SR = 48000
job = json.load(open(sys.argv[1], encoding="utf8"))
N = int(job["seconds"] * SR)


def load(path, ch=2):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).astype(np.float64)


def put(bus, a, t, gain=1.0):
    i = int(t * SR)
    if i >= N: return
    a = a[: N - i] * gain
    bus[i:i + len(a)] += a


def band(a, lo, hi):
    f = np.fft.rfft(a[:, 0]); q = np.fft.rfftfreq(len(a), 1 / SR)
    f[(q < lo) | (q > hi)] = 0
    return np.repeat(np.fft.irfft(f, len(a))[:, None], 2, 1)


voice, fx, music = (np.zeros((N, 2)) for _ in range(3))
for v in job["voices"]:
    a = load(v["file"], 1)
    if v.get("call"):  # the other side of a call sounds like a call
        a = band(a, 170, 6800)
    put(voice, np.repeat(a[:, :1], 2, 1), v["t"], v.get("gain", 1.0))
rng = np.random.default_rng(4)


def tap(f, length, gain):
    t = np.arange(int(length * SR)) / SR
    a = (np.sin(2 * np.pi * f * t) * 0.6 + rng.normal(0, 0.5, len(t))) * np.exp(-t / (length / 6)) * gain
    return np.repeat(a[:, None], 2, 1)


def chime(notes, length, gain):
    t = np.arange(int(length * SR)) / SR; a = np.zeros(len(t))
    for k, f in enumerate(notes):
        d = k * 0.07; q = np.maximum(0, t - d); a += (np.sin(2 * np.pi * f * q) + 0.3 * np.sin(4 * np.pi * f * q)) * np.exp(-q / 0.28) * (t >= d)
    return np.repeat(a[:, None], 2, 1) * gain / len(notes)


def whoosh(length, gain):
    n = int(length * SR); a = rng.normal(0, 1, (n, 1)); a = band(a, 300, 4200); e = np.sin(np.linspace(0, np.pi, n)) ** 3
    return a * e[:, None] * gain


for s in job["effects"]:
    k = s["kind"]
    put(fx, {"click": lambda: tap(1900, 0.03, 0.16), "keys": lambda: np.concatenate([tap(700 + 90 * i, 0.055, 0.2) for i in range(3)]),
             "section": lambda: chime([784, 1175], 0.9, 0.12), "start": lambda: chime([523, 659, 784, 1047], 1.6, 0.16), "done": lambda: chime([659, 784, 1047], 1.6, 0.16),
             "whoosh": lambda: whoosh(0.7, 0.35), "shutter": lambda: np.concatenate([tap(2600, 0.05, 0.2), tap(1500, 0.07, 0.18)])}[k](), s["t"])

m = job.get("music")
if m:
    a = load(m["file"]); a /= np.sqrt(np.mean(a ** 2)) + 1e-9
    head = int(m.get("from", 0) * SR); a = a[head:]
    loop, x = [a], int(3 * SR)  # repeats with a three second crossfade
    full = a
    while len(full) < N + SR:
        ramp = np.linspace(0, 1, x)[:, None]
        full = np.concatenate([full[:-x], full[-x:] * np.sqrt(1 - ramp) + a[:x] * np.sqrt(ramp), a[x:]])
    music = full[:N] * m.get("level", 0.055)
    blk = SR // 200; n = N // blk + 1
    env = np.array([np.abs(voice[i * blk:(i + 1) * blk]).max(initial=0) for i in range(n)]) > 0.02
    g, cur = np.zeros(n), 0.0
    for i in range(n):
        want = 1.0 if env[max(0, i - 2): i + 24].any() else 0.0
        cur += np.clip(want - cur, -1 / 110, 1 / 26); g[i] = cur
    g = np.repeat(g, blk)[:N, None]
    music *= 10 ** (-m.get("duck", 7) / 20 * g)
    fade = np.ones(N); fi, fo = int(0.4 * SR), int(m.get("fade", 2.2) * SR)
    fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo) ** 1.5; music *= fade[:, None]
mixed = voice * 0.55 + fx * 0.5 + music
raw = job["out"] + ".f32"
mixed.astype(np.float32).tofile(raw)
target = f"loudnorm=I={job.get('lufs', -16)}:TP=-1.5:LRA=9"
src = ["-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", raw]
p = subprocess.run(["ffmpeg", "-hide_banner", *src, "-af", target + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(p[p.rindex("{"):p.rindex("}") + 1])
target += f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-y", "-v", "error", *src, "-af", target, "-ar", str(SR), job["out"]], check=True)
import os
os.remove(raw)
print("mixed", job["out"], "from", j["input_i"], "LUFS")
