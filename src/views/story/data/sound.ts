// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { CharacterId, VoiceProfile } from '../types.ts'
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
