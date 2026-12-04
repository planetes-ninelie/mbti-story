import { commonWords, names, nations, titles } from './data/wording.ts'

export function decorateText(text: string): string {
  const preserved: string[] = []
  const store = (word: string) => `\0${preserved.push(word) - 1}\0`
  let result = text.replace(/「[^「」]+」/g, store)
  for (const word of commonWords) result = result.split(word).join(store(word))
  for (const [title, name] of titles)
    result = result.split(title + name).join(`${title}「${name}」`)
  for (const nation of nations)
    result = result.split(nation).join(`「${nation}」`)
  for (const name of names)
    result = result.replace(
      new RegExp(`(?<!「)${name}(?!」)`, 'g'),
      `「${name}」`,
    )
  return result.replace(
    /\0(\d+)\0/g,
    (_, index: string) => preserved[Number(index)],
  )
}

export function splitSentences(text: string): string[] {
  const lines = text
    .replace(/\r/g, '')
    .split(/\n+/)
    .flatMap((block) =>
      (block.match(/[^。！？；…]+[。！？；…]*…?/g) ?? [block])
        .map((line) => line.trim())
        .filter(Boolean),
    )
  return lines.length ? lines : [text.trim()]
}

export function speechText(text: string): string {
  return text
    .replace(/[「」]/g, '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function voiceKey(speaker: string, mood: string, line: string): string {
  let hash = 2166136261
  for (const character of speaker + '/' + mood + '/' + speechText(line)) {
    hash = Math.imul(hash ^ character.codePointAt(0)!, 16777619)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}
