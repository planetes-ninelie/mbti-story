import { exchanges } from './exchanges.mjs'
import { episodes } from './episodes.mjs'
import { finalScenes } from './final-scenes.mjs'
import { correspondence, letters } from './letters.mjs'
import { meetings } from './meetings.mjs'
import { turningPoints } from './turning-points.mjs'
import { testimony, witnessMoods } from './testimony.mjs'
import { voices } from './voices.mjs'
import { consequences } from './consequences.mjs'
import { encounters } from './encounters.mjs'

export const moods = {
  ping: ['cold'],
  qi: ['cold'],
  ba: ['cold', 'soft'],
  gu: ['smile'],
  fa: ['soft'],
  die: ['sad', 'soft'],
  jian: ['angry', 'soft'],
  hong: ['plead'],
  ji: ['cold'],
  hu: ['soft'],
  chi: ['angry'],
  san: ['smile', 'soft'],
  zuan: ['cold'],
  hua: ['cold'],
  mo: ['angry', 'cold', 'smile'],
  chui: ['smile'],
}
const locations = {
  ping: ['teahouse', 'border', 'teahouse'],
  qi: ['palace', 'road', 'archive'],
  ba: ['palace', 'garden', 'palace'],
  gu: ['teahouse', 'temple', 'road'],
  fa: ['temple', 'garden', 'temple'],
  die: ['garden', 'teahouse', 'palace'],
  jian: ['teahouse', 'brothel', 'road'],
  hong: ['road', 'brothel', 'teahouse'],
  ji: ['armory', 'border', 'palace'],
  hu: ['garden', 'road', 'garden'],
  chi: ['coast', 'teahouse', 'coast'],
  san: ['garden', 'palace', 'archive'],
  zuan: ['armory', 'teahouse', 'armory'],
  hua: ['palace', 'armory', 'east'],
  mo: ['archive', 'temple', 'east'],
  chui: ['brothel', 'palace', 'coast'],
}
const encounterLocations = {
  ping: ['teahouse', 'border', 'teahouse'],
  qi: ['garden', 'pavilion', 'archive'],
  ba: ['teahouse', 'garden', 'palace'],
  gu: ['teahouse', 'teahouse', 'temple'],
  fa: ['temple', 'temple', 'temple'],
  die: ['infirmary', 'lantern', 'tribunal'],
  jian: ['teahouse', 'road', 'pavilion'],
  hong: ['teahouse', 'brothel', 'teahouse'],
  ji: ['armory', 'archive', 'road'],
  hu: ['infirmary', 'garden', 'infirmary'],
  chi: ['coast', 'teahouse', 'coast'],
  san: ['garden', 'archive', 'palace'],
  zuan: ['armory', 'armory', 'armory'],
  hua: ['brothel', 'armory', 'east'],
  mo: ['temple', 'east', 'east'],
  chui: ['brothel', 'palace', 'coast'],
}
// Speaker moods are directed for each conversation (protagonist, then the visitor's reply).
const performances = {
  ping: [
    ['cold', 'cold'],
    ['calm', 'soft'],
    ['cold', 'calm'],
  ],
  qi: [
    ['calm', 'soft'],
    ['cold', 'soft'],
    ['calm', 'smile'],
  ],
  ba: [
    ['cold', 'calm'],
    ['cold', 'soft'],
    ['soft', 'soft'],
  ],
  gu: [
    ['smile', 'soft'],
    ['calm', 'calm'],
    ['smile', 'soft'],
  ],
  fa: [
    ['soft', 'cold'],
    ['calm', 'calm'],
    ['soft', 'calm'],
  ],
  die: [
    ['sad', 'soft'],
    ['soft', 'soft'],
    ['calm', 'soft'],
  ],
  jian: [
    ['soft', 'smile'],
    ['soft', 'plead'],
    ['calm', 'calm'],
  ],
  hong: [
    ['calm', 'smile'],
    ['plead', 'soft'],
    ['calm', 'smile'],
  ],
  ji: [
    ['cold', 'calm'],
    ['cold', 'calm'],
    ['calm', 'calm'],
  ],
  hu: [
    ['soft', 'calm'],
    ['soft', 'sad'],
    ['calm', 'soft'],
  ],
  chi: [
    ['angry', 'cold'],
    ['calm', 'cold'],
    ['calm', 'calm'],
  ],
  san: [
    ['soft', 'soft'],
    ['calm', 'cold'],
    ['smile', 'soft'],
  ],
  zuan: [
    ['calm', 'smile'],
    ['calm', 'cold'],
    ['cold', 'calm'],
  ],
  hua: [
    ['cold', 'smile'],
    ['calm', 'calm'],
    ['cold', 'cold'],
  ],
  mo: [
    ['angry', 'soft'],
    ['cold', 'calm'],
    ['cold', 'cold'],
  ],
  chui: [
    ['calm', 'cold'],
    ['smile', 'calm'],
    ['smile', 'calm'],
  ],
}

function addExchange(nodes, prefix, turns, next, caption, musicCue) {
  turns.forEach(([speaker, mood, text], i) => {
    nodes[i === 0 ? prefix : prefix + '_' + i] = {
      t: 'say',
      speaker,
      mood,
      text,
      ...(caption && { caption }),
      ...(musicCue && { musicCue }),
      next: i === turns.length - 1 ? next : prefix + '_' + (i + 1),
    }
  })
}

function interview(witness, interviewer, topic) {
  return testimony[topic]
    .split('\n')
    .map((text, i) => [
      i % 2 === 0 ? interviewer : witness,
      witnessMoods[topic][i] ?? 'calm',
      text,
    ])
}

export function makeStories(characters) {
  const names = Object.fromEntries(characters.map((c) => [c.id, c.name]))
  const stories = {}
  for (const [actor, chapters] of Object.entries(episodes)) {
    const nodes = {}
    const endingNotes = {}
    chapters.forEach(({ title, reply, options: earlyOptions }, index) => {
      const key = 'chapter' + (index + 1)
      const [guest, greeting, answer] = voices[actor][index]
      const [selfMood, guestMood] = performances[actor][index]
      const [opening, claim, counter] = meetings[actor][index]
      const [response, question] = exchanges[actor][index]
      const scene = encounterLocations[actor][index]
      // Keep a confrontation scored across the whole exchange, including changes of speaker.
      const musicCue = actor === 'mo' && index === 2 ? 'tide' : undefined
      nodes[key] = {
        t: 'nar',
        bg: locations[actor][index],
        ch: ['第一章', '第二章', '第三章'][index] + ' · ' + title,
        text: opening,
        next: key + '_scene',
      }
      nodes[key + '_scene'] = {
        t: 'nar',
        bg: scene,
        text: encounters[actor][index],
        next: key + '_visit',
      }
      const turns = [
        ['self', 'calm', claim],
        [guest, 'calm', counter],
      ]
      if (index === 0) turns.push(...interview('self', guest, actor))
      if (index === 1) {
        turningPoints[actor]
          .split('\n')
          .forEach((text, i) =>
            turns.push(
              i % 2 === 0 ? ['self', selfMood, text] : [guest, guestMood, text],
            ),
          )
      }
      turns.push(
        [guest, 'calm', greeting],
        ['self', 'calm', response],
        [guest, guestMood, question],
        ['self', selfMood, reply],
      )
      if (index === 2) {
        const finalTurns = finalScenes[actor].split('\n')
        for (const [i, text] of finalTurns.entries()) {
          turns.push(
            i % 2 === 0 ? [guest, guestMood, text] : ['self', selfMood, text],
          )
        }
      }
      addExchange(
        nodes,
        key + '_visit',
        turns,
        key + '_answer',
        undefined,
        musicCue,
      )
      const options = (
        earlyOptions.length ? earlyOptions : voices[actor][3]
      ).map((entry, i) => {
        const [label, consequence] = entry.split('|')
        const dest = key + '_choice' + i
        if (earlyOptions.length) {
          const choice = index * 2 + i
          const writer = correspondence[actor][choice]
          const [inquiry, evidence] = letters[actor][choice]
          nodes[dest] = { t: 'nar', text: consequence, next: dest + '_letter' }
          const letterTurns = [
            ['self', 'calm', inquiry],
            [writer, 'calm', evidence],
            ...interview(writer, 'self', writer),
          ]
          addExchange(
            nodes,
            dest + '_letter',
            letterTurns,
            'chapter' + (index + 2),
            '往返信札 · 「' + names[writer] + '」',
          )
          nodes[dest + '_letter'].bg = locations[actor][index + 1]
          endingNotes[dest] = consequences[actor][choice]
        } else
          nodes[dest] = {
            t: 'end',
            bg: scene,
            caption: '结局 · ' + label,
            text: consequence,
          }
        return { text: label, next: dest }
      })
      nodes[key + '_answer'] = {
        t: 'say',
        speaker: guest,
        ...(musicCue && { musicCue }),
        mood: guestMood,
        text: answer,
        options,
      }
    })
    stories[actor] = { start: 'chapter1', nodes, endingNotes }
  }
  return stories
}
