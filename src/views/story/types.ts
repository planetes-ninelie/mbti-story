import type { characters } from './data/characters.ts'
import type { backgrounds } from './data/media.ts'

export type Character = (typeof characters)[number]
export type CharacterId = Character['id']
export type SceneId = keyof typeof backgrounds
export type Mood =
  | 'calm'
  | 'cold'
  | 'angry'
  | 'smile'
  | 'soft'
  | 'sad'
  | 'plead'
export interface Choice {
  text: string
  next: string
}

interface Passage {
  text: string
  scene?: SceneId
  chapter?: string
}
type Continuation =
  | { next: string; options?: never }
  | { options: readonly Choice[]; next?: never }
export type StoryNode =
  | (Passage & Continuation & { kind: 'narration' })
  | (Passage &
      Continuation & {
        kind: 'dialogue'
        speaker: CharacterId | 'self'
        mood?: Mood
      })
  | (Passage & { kind: 'ending' })

export interface Story {
  start: string
  nodes: Record<string, StoryNode>
}

export interface MusicProfile {
  scale: readonly number[]
  tempo: number
  pad: number
  melody: number
  wave: OscillatorType
  padGain: number
}

export interface VoiceProfile {
  gender: 'male' | 'female'
  rate: number
  pitch: number
}
