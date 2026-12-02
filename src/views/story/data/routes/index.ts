// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { CharacterId, Story } from '../../types.ts'
export const stories = {
  vessel: () => import('./vessel.ts').then((module) => module.story),
  banner: () => import('./banner.ts').then((module) => module.story),
  sovereign: () => import('./sovereign.ts').then((module) => module.story),
  wanderer: () => import('./wanderer.ts').then((module) => module.story),
  oracle: () => import('./oracle.ts').then((module) => module.story),
  butterfly: () => import('./butterfly.ts').then((module) => module.story),
  swordsman: () => import('./swordsman.ts').then((module) => module.story),
  rainbow: () => import('./rainbow.ts').then((module) => module.story),
  minister: () => import('./minister.ts').then((module) => module.story),
  healer: () => import('./healer.ts').then((module) => module.story),
  admiral: () => import('./admiral.ts').then((module) => module.story),
  umbrella: () => import('./umbrella.ts').then((module) => module.story),
  smith: () => import('./smith.ts').then((module) => module.story),
  painter: () => import('./painter.ts').then((module) => module.story),
  prince: () => import('./prince.ts').then((module) => module.story),
  drummer: () => import('./drummer.ts').then((module) => module.story),
} satisfies Record<CharacterId, () => Promise<Story>>
