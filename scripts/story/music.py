"""Render six original pentatonic instrumental loops. Requires NumPy."""
from pathlib import Path
import wave
import numpy as np

scores = {
    "court": (50, 78, [0, 2, 3, 2, 1, -1, 0, 1, 3, 5, 4, 3, 2, 1, 0, -1]),
    "road": (55, 104, [0, 1, 2, 4, 3, 2, 1, 0, 2, 4, 5, 4, 2, 3, 1, 0]),
    "secret": (45, 84, [0, -1, 1, 0, 3, 1, -1, 2, 1, -1, 4, 2, 1, 0, -1, 0]),
    "tide": (50, 112, [0, 2, 0, 3, 2, 4, 3, 2, 1, 3, 1, 4, 5, 4, 2, 0]),
    "garden": (53, 74, [2, 3, 4, 3, 1, 2, 1, 0, 1, 2, 4, 5, 3, 2, 1, 0]),
    "farewell": (48, 66, [5, 4, 3, 2, 3, 1, 0, -1, 2, 1, 3, 2, 1, 0, -1, 0]),
}
rate = 24000
dest = Path('public/media/music')
dest.mkdir(parents=True, exist_ok=True)
for name, (root, tempo, melody) in scores.items():
    beat = 60 / tempo
    track = np.zeros(round(rate * beat * 64))
    def note(position, degree, octave, duration, amplitude, flute=False):
        midi = root + (0, 2, 4, 7, 9)[degree % 5] + 12 * (octave + degree // 5)
        f = 440 * 2 ** ((midi - 69) / 12)
        t = np.arange(round(duration * rate)) / rate
        phase = 2 * np.pi * f * t
        if flute:
            phase += .12 * np.sin(2 * np.pi * 5 * t)
            wavelet = (np.sin(phase) + .15 * np.sin(2 * phase)) * np.minimum(t / .14, 1)
            wavelet *= np.minimum((duration - t) / .25, 1)
        else:
            wavelet = sum(np.sin(n * phase) / n * np.exp(-t * (2 + .9*n)) for n in range(1, 8))
            wavelet *= np.minimum(t / .008, 1)
        indices = (round(position * rate) + np.arange(len(t))) % len(track)
        track[indices] += amplitude * wavelet
    for bar in range(16):
        degree = [0, 3, 1, 0][bar % 4]
        note(bar*4*beat, degree, -1, 2.5, .22)
        note((bar*4+2.5)*beat, degree+2, 0, 1.7, .13)
        for pulse in range(4):
            tone = melody[(bar*4+pulse) % 16]
            if tone >= 0:
                note((bar*4+pulse)*beat, tone + (2 if 8 <= bar < 12 else 0), 1, 1.8, .23)
        if bar % 2 == 0:
            note((bar*4+.5)*beat, melody[bar % 16], 1, 2.5*beat, .085, True)
    track += .12*np.roll(track, round(rate*.16)) + .055*np.roll(track, round(rate*.29))
    with wave.open(str(dest / (name + '.wav')), 'wb') as output:
        output.setparams((1, 2, rate, 0, 'NONE', ''))
        output.writeframes((track/max(abs(track)) * 22000).astype('<i2').tobytes())
