import { splitSentences } from './text.ts'
import type { CharacterId, SceneId, Story } from './types.ts'

type Phase = 'intro' | 'typing' | 'line' | 'choices' | 'ending'
interface Visit {
  id: string
  scene?: SceneId
}

export function createSession(story: Story, player: CharacterId) {
  const history: Visit[] = []
  const introduced = new Set<CharacterId>()
  return {
    phase: 'intro' as Phase,
    intro: player as CharacterId | null,
    current: {
      id: story.start,
      scene: story.nodes[story.start].scene,
    } as Visit,
    sentences: [] as string[],
    sentenceIndex: 0,
    revision: 0,
    get node() {
      return story.nodes[this.current.id]
    },
    get line() {
      return this.sentences[this.sentenceIndex] ?? ''
    },
    enter(id: string, scene: SceneId | undefined, remember: boolean) {
      const node = story.nodes[id]
      if (remember) history.push(this.current)
      this.current = { id, scene: node.scene ?? scene }
      const notes =
        node.kind === 'ending'
          ? history
              .map((visit) => story.endingNotes?.[visit.id])
              .filter(Boolean)
          : []
      this.sentences = splitSentences([node.text, ...notes].join('\n'))
      this.sentenceIndex = 0
      const npc =
        node.kind === 'dialogue' &&
        node.speaker !== 'self' &&
        node.speaker !== player
          ? node.speaker
          : null
      if (npc && !introduced.has(npc)) {
        this.intro = npc
        this.phase = 'intro'
        return
      }
      this.startLine()
    },
    startLine() {
      this.intro = null
      this.phase = 'typing'
      this.revision += 1
    },
    completeLine() {
      if (this.phase === 'typing') this.phase = 'line'
    },
    advance() {
      if (this.phase === 'intro') {
        if (this.sentences.length === 0) {
          introduced.add(player)
          this.enter(story.start, undefined, false)
        } else {
          if (this.intro) introduced.add(this.intro)
          this.startLine()
        }
      } else if (this.phase === 'typing') {
        this.completeLine()
      } else if (this.phase === 'line') {
        if (this.sentenceIndex + 1 < this.sentences.length) {
          this.sentenceIndex += 1
          this.startLine()
        } else if (this.node.kind === 'ending') {
          this.phase = 'ending'
        } else if (this.node.options) {
          this.phase = 'choices'
        } else {
          this.enter(this.node.next, this.current.scene, true)
        }
      }
    },
    choose(index: number) {
      if (this.phase !== 'choices' || this.node.kind === 'ending') return
      const choice = this.node.options?.[index]
      if (choice) this.enter(choice.next, this.current.scene, true)
    },
    back(): boolean {
      const previous = history.pop()
      if (!previous) return false
      this.enter(previous.id, previous.scene, false)
      return true
    },
    restart() {
      history.length = 0
      introduced.clear()
      this.current = { id: story.start, scene: story.nodes[story.start].scene }
      this.sentences = []
      this.sentenceIndex = 0
      this.intro = player
      this.phase = 'intro'
    },
  }
}
