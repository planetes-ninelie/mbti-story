import { exchanges } from './exchanges.mjs'
import { episodes } from './episodes.mjs'
import { finalScenes } from './final-scenes.mjs'
import { accounts, correspondence } from './accounts.mjs'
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

export function makeStories(characters) {
  const names = Object.fromEntries(characters.map((c) => [c.id, c.name]))
  const stories = {}
  for (const [actor, chapters] of Object.entries(episodes)) {
    const nodes = {}
    const endingNotes = {}
    chapters.forEach(([title, first, second, reply, ...branches], index) => {
      const key = 'chapter' + (index + 1)
      const scene = locations[actor][index]
      const [guest, greeting, answer] = voices[actor][index]
      const [selfMood, guestMood] = performances[actor][index]
      const dialogue = (speaker, mood, text, next) => ({
        t: 'say',
        speaker,
        mood,
        text,
        next,
      })
      const chapter = ['第一章', '第二章', '第三章'][index] + ' · ' + title
      nodes[key] = {
        t: 'nar',
        bg: scene,
        ch: chapter,
        text: first,
        next: index === 0 ? 'memory' : key + '_scene',
      }
      if (index === 0)
        nodes.memory = {
          t: 'nar',
          text: accounts[actor],
          caption: '旧事 · 我的记忆',
          next: key + '_scene',
        }
      nodes[key + '_scene'] = {
        t: 'nar',
        bg: encounterLocations[actor][index],
        text: second + encounters[actor][index],
        next: key + '_visit',
      }
      const [response, question] = exchanges[actor][index]
      nodes[key + '_visit'] = dialogue(
        guest,
        'calm',
        greeting,
        key + '_response',
      )
      nodes[key + '_response'] = dialogue(
        'self',
        'calm',
        response,
        key + '_question',
      )
      nodes[key + '_question'] = dialogue(
        guest,
        guestMood,
        question,
        key + '_reply',
      )
      nodes[key + '_reply'] = dialogue(
        'self',
        selfMood,
        reply,
        index === 2 ? 'last_scene' : key + '_answer',
      )
      if (index === 2)
        nodes.last_scene = {
          t: 'nar',
          text: finalScenes[actor],
          next: key + '_answer',
        }
      const options = (branches.length ? branches : voices[actor][3]).map(
        (entry, i) => {
          const [label, consequence] = entry.split('|')
          const dest = key + '_choice' + i
          if (branches.length) {
            const author = correspondence[actor][index * 2 + i]
            nodes[dest] = {
              t: 'nar',
              text: consequence,
              next: dest + '_letter',
            }
            nodes[dest + '_letter'] = {
              t: 'nar',
              bg: locations[actor][index + 1],
              caption: '来信 · 「' + names[author] + '」的亲笔手记',
              text: accounts[author],
              next: 'chapter' + (index + 2),
            }
            endingNotes[dest] = consequences[actor][index * 2 + i]
          } else
            nodes[dest] = {
              t: 'end',
              bg: encounterLocations[actor][index],
              caption: '结局 · ' + label,
              text: consequence,
            }
          return { text: label, next: dest }
        },
      )
      nodes[key + '_answer'] = {
        t: 'say',
        speaker: guest,
        mood: guestMood,
        text: answer,
        options,
      }
    })
    stories[actor] = { start: 'chapter1', nodes, endingNotes }
  }
  return stories
}
