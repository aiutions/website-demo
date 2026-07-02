"""Synthesize a 12s soundtrack for the BGH teaser: music bed + motion SFX."""
import numpy as np
import wave

SR = 44100
DUR = 12.0
N = int(SR * DUR)
mix = np.zeros(N)

def place(sig, t, gain=1.0):
    i = int(t * SR)
    if i >= N: return
    seg = sig[: N - i]
    mix[i : i + len(seg)] += seg * gain

def env_exp(n, decay):
    return np.exp(-np.arange(n) / (SR * decay))

def sine(freq, dur):
    t = np.arange(int(SR * dur)) / SR
    return np.sin(2 * np.pi * freq * t)

# ---------------------------------------------------------------- instruments
def kick(dur=0.35, f0=140, f1=45, punch=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq = f1 + (f0 - f1) * np.exp(-t * 28)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    body = np.sin(phase) * env_exp(n, 0.11)
    click = np.random.randn(int(SR * 0.012)) * 0.4
    out = body * punch
    out[: len(click)] += click * env_exp(len(click), 0.004)
    return out

def hat(dur=0.06):
    n = int(SR * dur)
    noise = np.random.randn(n)
    noise = np.diff(noise, prepend=0)  # crude highpass
    return noise * env_exp(n, 0.014) * 0.5

def clap(dur=0.18):
    n = int(SR * dur)
    noise = np.random.randn(n)
    # bandpass-ish: highpass then smooth
    noise = np.diff(noise, prepend=0)
    k = 6
    noise = np.convolve(noise, np.ones(k) / k, mode="same")
    e = env_exp(n, 0.045)
    for rep in (0.012, 0.024):  # multi-tap clap texture
        j = int(SR * rep)
        e[j:] += np.exp(-np.arange(n - j) / (SR * 0.04)) * 0.6
    return noise * e

def pluck(freq, dur=0.5, bright=0.5):
    """Karplus-Strong string pluck."""
    n = int(SR * dur)
    p = max(2, int(SR / freq))
    buf = np.random.uniform(-1, 1, p) * bright + np.sin(2 * np.pi * np.arange(p) / p) * (1 - bright)
    out = np.empty(n)
    idx = 0
    for i in range(n):
        out[i] = buf[idx]
        nxt = (idx + 1) % p
        buf[idx] = 0.996 * 0.5 * (buf[idx] + buf[nxt])
        idx = nxt
    return out * env_exp(n, dur * 0.7)

def bass(freq, dur=0.24):
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = np.sign(np.sin(2 * np.pi * freq * t)) * 0.35 + np.sin(2 * np.pi * freq * t) * 0.65
    a = int(SR * 0.006)
    e = env_exp(n, 0.12); e[:a] *= np.linspace(0, 1, a)
    return sig * e

def whoosh(dur=0.55, updown=True):
    n = int(SR * dur)
    noise = np.random.randn(n)
    k = 24
    noise = np.convolve(noise, np.ones(k) / k, mode="same")  # lowpass for softness
    x = np.linspace(0, 1, n)
    envl = np.sin(np.pi * (x ** (0.6 if updown else 1.6))) ** 2
    return noise * envl * 2.2

def pop(f0=550, f1=1000, dur=0.07):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq = np.linspace(f0, f1, n)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(phase) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7

def thump(dur=0.22, f=90):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq = f * (1 + 1.6 * np.exp(-t * 40))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(phase) * env_exp(n, 0.07)

def slam(dur=0.5):
    n = int(SR * dur)
    boom = kick(dur, f0=110, f1=38, punch=1.3)
    noise = np.random.randn(n)
    k = 40
    noise = np.convolve(noise, np.ones(k) / k, mode="same") * env_exp(n, 0.09) * 1.6
    out = np.zeros(n)
    out[: len(boom)] += boom
    out += noise
    return out

def riser(dur=1.0, f0=180, f1=1400):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq = f0 * (f1 / f0) ** (t / dur)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    tone = np.sin(phase) * 0.4
    noise = np.random.randn(n)
    k = 14
    noise = np.convolve(noise, np.ones(k) / k, mode="same") * 0.8
    return (tone + noise) * np.linspace(0.05, 1.0, n) ** 1.4

def bell(freq=880, dur=1.4):
    n = int(SR * dur)
    out = np.zeros(n)
    for mult, amp, dk in ((1, 1, 0.5), (2.0, 0.45, 0.32), (2.99, 0.22, 0.22), (4.2, 0.1, 0.14)):
        out += sine(freq * mult, dur)[:n] * amp * env_exp(n, dk)
    return out * 0.6

def shh(dur=0.35):
    n = int(SR * dur)
    noise = np.random.randn(n)
    noise = np.diff(noise, prepend=0)
    k = 3
    noise = np.convolve(noise, np.ones(k) / k, mode="same")
    x = np.linspace(0, 1, n)
    return noise * np.sin(np.pi * x ** 0.45) ** 2 * 0.9

# ---------------------------------------------------------------- music bed
# 120 BPM, beat = 0.5s. Bars of 2s: C  G  Am  F  C  G->C
NOTE = {"C2":65.41,"E2":82.41,"F2":87.31,"G2":98.0,"A2":110.0,
        "C3":130.81,"E3":164.81,"F3":174.61,"G3":196.0,"A3":220.0,"B3":246.94,
        "C4":261.63,"D4":293.66,"E4":329.63,"F4":349.23,"G4":392.0,"A4":440.0,"B4":493.88,"C5":523.25,"E5":659.26,"G5":783.99}
BARS = [
    ("C2", ["C4","E4","G4","C5"]),
    ("G2", ["B3","D4","G4","B4"]),
    ("A2", ["A3","C4","E4","A4"]),
    ("F2", ["F3","A3","C4","F4"]),
    ("C2", ["C4","E4","G4","C5"]),
    ("G2", ["B3","D4","G4","B4"]),
]
MUSIC_GAIN = 0.30
music_end = 10.0  # percussion/pattern stops; final chord takes over

for bar_i, (root, chord) in enumerate(BARS):
    t0 = bar_i * 2.0
    for b in range(4):           # 4 beats per bar
        tb = t0 + b * 0.5
        if tb >= music_end: break
        place(kick(), tb, 0.5 * MUSIC_GAIN * 2.2)
        place(hat(), tb + 0.25, 0.55 * MUSIC_GAIN * 2)
        if b in (1, 3):
            place(clap(), tb, 0.5 * MUSIC_GAIN * 1.6)
        # bass eighths
        place(bass(NOTE[root]), tb, 0.6 * MUSIC_GAIN * 2)
        place(bass(NOTE[root]), tb + 0.25, 0.35 * MUSIC_GAIN * 2)
    # pluck arpeggio eighths
    for e in range(8):
        te = t0 + e * 0.25
        if te >= music_end: break
        note = chord[e % len(chord)] if e % 8 not in (3, 7) else chord[(e + 2) % len(chord)]
        place(pluck(NOTE[note], 0.42, 0.55), te, 0.5 * MUSIC_GAIN * 2)

# final resolved C-major chord under the logo
for note, amp in (("C3", 0.9), ("E3", 0.6), ("G3", 0.6), ("C4", 0.8), ("E4", 0.5), ("G4", 0.45), ("C5", 0.35)):
    place(pluck(NOTE[note], 2.2, 0.35), 10.0, amp * MUSIC_GAIN * 2.4)

# ---------------------------------------------------------------- SFX cues
place(shh(), 0.15, 0.8)                       # PSST.
for i, t in enumerate((1.45, 1.62, 1.79, 1.96, 2.13)):   # word punches
    place(thump(), t, 0.65)
    place(pop(500 + i * 60, 800 + i * 90), t, 0.35)
for i, t in enumerate((2.35, 2.55, 2.75, 2.95)):          # medallion pops
    place(pop(600 + i * 120, 1200 + i * 160, 0.09), t, 0.6)
place(slam(), 3.57, 0.95)                     # ARE OUT HERE slam
place(whoosh(0.6), 4.95, 0.85)                # wipe D
place(riser(1.0), 4.62, 0.55)                 # riser into 20%
place(slam(0.45), 5.64, 0.9)                  # 20% OFF hit
place(bell(1046.5, 0.9), 5.66, 0.35)          # sparkle on the hit
for i, t in enumerate((5.85, 6.05, 6.3, 6.55, 6.8, 7.05)):  # confetti glints
    place(pop(1400 + i * 180, 2100 + i * 220, 0.05), t, 0.18)
place(pop(700, 1100, 0.08), 6.57, 0.5)        # FOR EVERYONE punch
place(whoosh(0.6), 7.75, 0.85)                # wipe E
place(pop(520, 830, 0.08), 8.57, 0.45)        # ONLY TILL
place(thump(0.24, 82), 8.77, 0.7)             # JULY 31 punch
place(whoosh(0.4, updown=False), 9.15, 0.4)   # underline sweep
for t in (10.07, 10.17, 10.27):               # B G H letter thumps
    place(thump(0.18, 105), t, 0.5)
place(pop(900, 1500, 0.08), 10.52, 0.55)      # corner mark pop
place(bell(880, 1.6), 10.55, 0.5)             # logo bell
place(whoosh(0.5), 10.68, 0.4)                # holding whoosh

# ---------------------------------------------------------------- master
# gentle fade at the very end
fade = int(SR * 0.4)
mix[-fade:] *= np.linspace(1, 0, fade)
# soft-clip & normalize
mix = np.tanh(mix * 1.15)
mix *= 0.88 / np.max(np.abs(mix))

stereo = np.stack([mix, mix], axis=1)
pcm = (stereo * 32767).astype(np.int16)
with wave.open("teaser-audio.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("wrote teaser-audio.wav", pcm.shape)
