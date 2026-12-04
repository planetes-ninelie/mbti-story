import { pathToFileURL } from 'node:url'
import { stories } from '../../src/views/story/data/routes/index.ts'
import {
  splitSentences,
  speechText,
  voiceKey,
} from '../../src/views/story/text.ts'

export async function voiceLines() {
  const lines = new Map()
  for (const [actor, load] of Object.entries(stories)) {
    const { nodes, endingNotes = {} } = await load()
    const notes = Object.values(endingNotes).map((text) => ({
      kind: 'narration',
      text,
    }))
    for (const node of [...Object.values(nodes), ...notes]) {
      const speaker =
        node.kind === 'dialogue'
          ? node.speaker === 'self'
            ? actor
            : node.speaker
          : 'narrator'
      const mood = node.mood ?? 'calm'
      for (const sentence of splitSentences(node.text)) {
        const text = speechText(sentence)
        const key = voiceKey(speaker, mood, text)
        const line = { key, speaker, mood, text }
        if (
          lines.has(key) &&
          JSON.stringify(lines.get(key)) !== JSON.stringify(line)
        ) {
          throw new Error('不同台词使用了相同的音轨编号')
        }
        lines.set(key, line)
      }
    }
  }
  return [...lines.values()]
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  console.log(JSON.stringify(await voiceLines()))
}
