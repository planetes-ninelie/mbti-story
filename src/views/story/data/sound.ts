// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type {
  SceneId,
  CharacterId,
  MusicProfile,
  VoiceProfile,
} from '../types.ts'
export const musicProfiles = {
  palace: {
    scale: [261.63, 293.66, 329.63, 392, 440],
    tempo: 1500,
    pad: 110,
    melody: 0.15,
    wave: 'sine',
    padGain: 0.05,
  },
  teahouse: {
    scale: [293.66, 329.63, 392, 440, 523.25],
    tempo: 1150,
    pad: 146.83,
    melody: 0.13,
    wave: 'triangle',
    padGain: 0.04,
  },
  border: {
    scale: [220, 261.63, 293.66, 329.63, 392],
    tempo: 1750,
    pad: 98,
    melody: 0.11,
    wave: 'sine',
    padGain: 0.05,
  },
  coast: {
    scale: [220, 261.63, 293.66, 329.63, 392],
    tempo: 1600,
    pad: 110,
    melody: 0.11,
    wave: 'sine',
    padGain: 0.04,
  },
  temple: {
    scale: [329.63, 392, 440, 523.25, 587.33],
    tempo: 1950,
    pad: 164.81,
    melody: 0.09,
    wave: 'sine',
    padGain: 0.04,
  },
  garden: {
    scale: [392, 440, 523.25, 587.33, 659.25],
    tempo: 1250,
    pad: 196,
    melody: 0.11,
    wave: 'triangle',
    padGain: 0.035,
  },
  armory: {
    scale: [196, 220, 261.63, 293.66, 329.63],
    tempo: 1850,
    pad: 98,
    melody: 0.09,
    wave: 'sawtooth',
    padGain: 0.028,
  },
  brothel: {
    scale: [261.63, 329.63, 392, 440, 523.25],
    tempo: 1300,
    pad: 130.81,
    melody: 0.13,
    wave: 'triangle',
    padGain: 0.04,
  },
  road: {
    scale: [329.63, 392, 440, 523.25, 587.33],
    tempo: 900,
    pad: 164.81,
    melody: 0.14,
    wave: 'triangle',
    padGain: 0.03,
  },
  east: {
    scale: [174.61, 196, 220, 261.63, 293.66],
    tempo: 1700,
    pad: 87.31,
    melody: 0.08,
    wave: 'sine',
    padGain: 0.05,
  },
} satisfies Record<SceneId, MusicProfile>
export const voiceProfiles = {
  banner: {
    gender: 'male',
    rate: 0.92,
    pitch: 0.95,
  },
  wanderer: {
    gender: 'male',
    rate: 1.12,
    pitch: 1.12,
  },
  oracle: {
    gender: 'male',
    rate: 0.86,
    pitch: 0.85,
  },
  swordsman: {
    gender: 'male',
    rate: 1,
    pitch: 1,
  },
  minister: {
    gender: 'male',
    rate: 0.94,
    pitch: 0.92,
  },
  umbrella: {
    gender: 'male',
    rate: 0.95,
    pitch: 1.04,
  },
  smith: {
    gender: 'male',
    rate: 0.86,
    pitch: 0.88,
  },
  prince: {
    gender: 'male',
    rate: 1.06,
    pitch: 1.05,
  },
  vessel: {
    gender: 'female',
    rate: 1.05,
    pitch: 1.1,
  },
  sovereign: {
    gender: 'female',
    rate: 0.95,
    pitch: 1,
  },
  butterfly: {
    gender: 'female',
    rate: 0.9,
    pitch: 1.15,
  },
  rainbow: {
    gender: 'female',
    rate: 1.16,
    pitch: 1.2,
  },
  healer: {
    gender: 'female',
    rate: 0.92,
    pitch: 1.08,
  },
  admiral: {
    gender: 'female',
    rate: 1,
    pitch: 1,
  },
  painter: {
    gender: 'female',
    rate: 0.92,
    pitch: 0.98,
  },
  drummer: {
    gender: 'female',
    rate: 1,
    pitch: 1.18,
  },
} satisfies Record<CharacterId, VoiceProfile>
export const narratorProfile = {
  gender: 'female',
  rate: 0.95,
  pitch: 1,
} satisfies VoiceProfile
