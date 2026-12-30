#!/usr/bin/env python3
"""Generate a gentle 12-second stereo ambient autumn wind + felt piano soundtrack.

Pure Python stdlib (no external packages required), deterministic seed.
Output: public/audio/autumn-wind-piano.wav
"""

import math
import os
import random
import struct
import wave

SAMPLE_RATE = 44100
DURATION = 12.0
NUM_SAMPLES = int(SAMPLE_RATE * DURATION)


def wind_envelope(t: float) -> float:
    """Matches motion/timeline.js getWindIntensity(progress)."""
    p = max(0.0, min(1.0, t / DURATION))
    # Quiet start -> rising gust -> climax around p=0.44-0.62 -> serene fade
    swell1 = math.exp(-((p - 0.34) / 0.16) ** 2) * 0.55
    swell2 = math.exp(-((p - 0.56) / 0.19) ** 2) * 0.90
    swell3 = math.exp(-((p - 0.78) / 0.14) ** 2) * 0.42
    base = 0.22 + 0.06 * math.sin(2.0 * math.pi * p * 2.0)
    val = min(1.0, base + swell1 + swell2 + swell3)
    # Soft fade in/out
    fade_in = min(1.0, t / 0.9)
    fade_out = min(1.0, (DURATION - t) / 1.4)
    return val * fade_in * fade_out


def midi_to_hz(note: float) -> float:
    return 440.0 * (2.0 ** ((note - 69.0) / 12.0))


# Warm autumn chord progression (Fmaj9 -> Dm9 -> Bbmaj7 -> C6/9)
NOTES = [
    # (start_sec, midi, duration_sec, velocity, pan)
    (0.35, 53, 3.8, 0.26, -0.25),   # F3
    (0.65, 60, 3.5, 0.20, 0.10),    # C4
    (1.05, 64, 3.2, 0.18, 0.28),    # E4
    (1.50, 69, 3.0, 0.22, -0.10),   # A4
    (2.10, 72, 2.8, 0.16, 0.35),    # C5
    (2.85, 67, 2.8, 0.18, -0.20),   # G4

    (3.35, 50, 4.0, 0.25, -0.28),   # D3
    (3.65, 57, 3.6, 0.19, 0.15),    # A3
    (4.00, 60, 3.4, 0.17, 0.25),    # C4
    (4.35, 64, 3.2, 0.21, -0.08),   # E4
    (4.78, 69, 3.0, 0.23, 0.22),    # A4
    (5.22, 74, 3.0, 0.18, 0.38),    # D5
    (5.68, 72, 2.6, 0.16, -0.18),   # C5
    (6.15, 69, 2.8, 0.17, 0.12),    # A4

    (6.65, 46, 3.5, 0.24, -0.22),   # Bb2
    (6.95, 53, 3.2, 0.18, 0.10),    # F3
    (7.32, 62, 3.0, 0.19, 0.28),    # D4
    (7.78, 69, 2.8, 0.20, -0.14),   # A4
    (8.35, 72, 2.6, 0.15, 0.32),    # C5

    (8.95, 48, 3.0, 0.21, -0.18),   # C3
    (9.28, 55, 2.7, 0.17, 0.14),    # G3
    (9.65, 64, 2.5, 0.16, -0.10),   # E4
    (10.05, 69, 2.2, 0.17, 0.20),   # A4
    (10.48, 67, 2.0, 0.13, -0.22),  # G4
]


def main() -> None:
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "autumn-wind-piano.wav")

    rng = random.Random(20261230)
    left = [0.0] * NUM_SAMPLES
    right = [0.0] * NUM_SAMPLES

    # 1. Soft stereo filtered autumn wind bed
    lp_l1 = lp_l2 = lp_r1 = lp_r2 = 0.0
    for i in range(NUM_SAMPLES):
        t = i / SAMPLE_RATE
        env = wind_envelope(t)
        # Dynamic low-pass cutoff follows wind intensity (subtle airy whoosh)
        alpha = 0.008 + 0.022 * env
        wl = rng.uniform(-1.0, 1.0)
        wr = rng.uniform(-1.0, 1.0)
        lp_l1 += alpha * (wl - lp_l1)
        lp_l2 += alpha * 0.7 * (lp_l1 - lp_l2)
        lp_r1 += alpha * (wr - lp_r1)
        lp_r2 += alpha * 0.7 * (lp_r1 - lp_r2)

        # Gentle mid-low stereo breeze sweep
        swirl = 0.5 + 0.5 * math.sin(2.0 * math.pi * (t / 7.5))
        gain = env * 0.16
        left[i] += lp_l2 * gain * (0.85 + 0.30 * swirl)
        right[i] += lp_r2 * gain * (1.15 - 0.30 * swirl)

    # 2. Felt piano notes with gentle harmonics & soft attack
    for start_sec, midi, dur, vel, pan in NOTES:
        freq = midi_to_hz(midi)
        start_idx = int(start_sec * SAMPLE_RATE)
        end_idx = min(NUM_SAMPLES, int((start_sec + dur) * SAMPLE_RATE))
        pan_l = math.cos((pan + 1.0) * math.pi * 0.25)
        pan_r = math.sin((pan + 1.0) * math.pi * 0.25)
        decay = 1.65 + (midi - 50) * 0.035

        for i in range(start_idx, end_idx):
            dt = (i - start_idx) / SAMPLE_RATE
            attack = 1.0 - math.exp(-dt * 42.0)
            env = attack * math.exp(-dt * decay * 0.72)
            # Tail fade
            rem = (end_idx - i) / SAMPLE_RATE
            if rem < 0.08:
                env *= rem / 0.08
            # Warm felt-piano timbre (fundamental + gentle 2nd/3rd harmonics)
            w1 = math.sin(2.0 * math.pi * freq * dt)
            w2 = 0.22 * math.sin(2.0 * math.pi * freq * 2.001 * dt) * math.exp(-dt * 2.1)
            w3 = 0.06 * math.sin(2.0 * math.pi * freq * 3.002 * dt) * math.exp(-dt * 3.6)
            sample = (w1 + w2 + w3) * vel * env
            left[i] += sample * pan_l
            right[i] += sample * pan_r

    # 3. Subtle stereo Schroeder-style tap delay reverb
    delays = [
        (int(0.11 * SAMPLE_RATE), 0.22),
        (int(0.23 * SAMPLE_RATE), 0.16),
        (int(0.39 * SAMPLE_RATE), 0.11),
    ]
    rev_l = left[:]
    rev_r = right[:]
    for d, g in delays:
        for i in range(d, NUM_SAMPLES):
            rev_l[i] += right[i - d] * g
            rev_r[i] += left[i - d] * g

    # 4. Soft limiter & global fade-out
    peak = max(max(abs(x) for x in rev_l), max(abs(x) for x in rev_r), 1e-6)
    norm = min(1.0, 0.82 / peak)

    with wave.open(out_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for i in range(NUM_SAMPLES):
            t = i / SAMPLE_RATE
            master_fade = min(1.0, t / 0.4) * min(1.0, (DURATION - t) / 0.9)
            sl = max(-1.0, min(1.0, rev_l[i] * norm * master_fade))
            sr = max(-1.0, min(1.0, rev_r[i] * norm * master_fade))
            frames += struct.pack("<hh", int(sl * 32767), int(sr * 32767))
        wf.writeframes(frames)

    print(f"Generated {out_path} ({DURATION}s stereo {SAMPLE_RATE}Hz)")


if __name__ == "__main__":
    main()
