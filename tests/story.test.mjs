import assert from 'node:assert/strict'
import test from 'node:test'
import { statSync, readFileSync } from 'node:fs'
import { voiceLines } from '../scripts/story/voice-lines.mjs'
import { characters } from '../src/views/story/data/characters.ts'
import {
  avatars,
  backgrounds,
  expressions,
  portraits,
} from '../src/views/story/data/media.ts'
import { stories } from '../src/views/story/data/routes/index.ts'
import { createSession } from '../src/views/story/session.ts'
import {
  decorateText,
  speechText,
  splitSentences,
} from '../src/views/story/text.ts'

test('十六条主线的分支、出场人物和本地素材均可用', async () => {
  const ids = new Set(characters.map((character) => character.id))
  assert.equal(ids.size, 16)
  assert.deepEqual(new Set(Object.keys(stories)), ids)
  const media = new Set(Object.values(backgrounds))
  for (const character of characters) {
    const { id, name, intro } = character
    assert.ok(intro.includes('「' + name + '」'))
    assert.doesNotMatch(intro, /你|您|十王爷|老身|(?<!「)(安谧|提艾)/)
    const story = await stories[id]()
    const reached = new Set()
    const endings = new Set()
    const chapters = new Set()
    const lengths = []
    function visit(
      key,
      path,
      length,
      spokenChars = 0,
      spokenLines = 0,
      allLines = 0,
    ) {
      assert.ok(!path.includes(key), id + ' 循环')
      const node = story.nodes[key]
      assert.ok(node?.text, id + ' 缺少 ' + key)
      reached.add(key)
      assert.doesNotMatch(node.text, /十王爷|老身|(?<!「)(安谧|提艾)/)
      if (node.chapter) chapters.add(node.chapter)
      if (node.scene) assert.ok(backgrounds[node.scene])
      if (node.kind === 'dialogue') {
        const speaker = node.speaker === 'self' ? id : node.speaker
        assert.notEqual(node.speaker, id)
        assert.ok(ids.has(speaker))
        assert.doesNotMatch(node.text, /[（()）]/)
        if (node.mood !== 'calm') assert.ok(expressions[speaker][node.mood])
      }
      const lines = splitSentences(node.text).length
      allLines += lines
      if (node.kind === 'dialogue') {
        spokenChars += node.text.length
        spokenLines += lines
      }
      length += node.text.length
      if (node.kind === 'ending') {
        endings.add(key)
        const notes = path.map((k) => story.endingNotes[k]).filter(Boolean)
        const totalChars = length + notes.join('').length
        const totalLines =
          allLines +
          notes.reduce((n, note) => n + splitSentences(note).length, 0)
        assert.ok(spokenChars / totalChars >= 2 / 3, id + ' 对白字数不足')
        assert.ok(spokenLines / totalLines >= 0.7, id + ' 对白句数不足')
        lengths.push(totalChars)
        assert.equal(path.filter((p) => p in story.endingNotes).length, 2)
      } else {
        const next = node.options?.map((option) => option.next) ?? [node.next]
        assert.equal(new Set(next).size, next.length)
        for (const target of next)
          visit(
            target,
            [...path, key],
            length,
            spokenChars,
            spokenLines,
            allLines,
          )
      }
    }
    visit(story.start, [], 0)
    assert.equal(chapters.size, 3)
    assert.equal(endings.size, 3)
    assert.equal(lengths.length, 12)
    assert.ok(Math.min(...lengths) > 2000)
    assert.equal(reached.size, Object.keys(story.nodes).length)
    media.add(avatars[id])
    media.add(portraits[id])
    for (const image of Object.values(expressions[id])) {
      media.add(image)
      media.add(image.replace('media/moods/', 'media/heads/'))
    }
  }
  for (const name of ['court', 'garden', 'tide', 'farewell', 'road', 'secret'])
    media.add('media/music/' + name + '.wav')
  for (const item of media) {
    assert.ok(item.startsWith('media/'))
    assert.ok(statSync('public/' + item).size > 1000, item)
  }
})

test('结尾记住两次早期选择，返回改选和重玩使用新路径', async () => {
  const story = await stories.prince()
  const session = createSession(story, 'prince')
  function playTo(phase) {
    for (let i = 0; i < 1000 && session.phase !== phase; i++) session.advance()
    assert.equal(session.phase, phase)
  }
  for (const pick of [0, 1]) {
    for (let i = 0; i < 3; i++) {
      playTo('choices')
      session.choose(pick)
    }
    playTo('ending')
    for (const chapter of [1, 2]) {
      const note = story.endingNotes['chapter' + chapter + '_choice' + pick]
      assert.ok(session.sentences.includes(note))
      assert.ok(
        !session.sentences.includes(
          story.endingNotes['chapter' + chapter + '_choice' + (1 - pick)],
        ),
      )
    }
    session.restart()
  }
})

test('补全文字不跳句，等待选项，不重复弹出已确认的 NPC 介绍', async () => {
  const session = createSession(await stories.vessel(), 'vessel')
  assert.equal(session.intro, 'vessel')
  session.advance()
  const first = session.line
  session.advance()
  assert.equal(session.phase, 'line')
  assert.equal(session.line, first)
  session.advance()
  assert.notEqual(session.line, first)
  while (session.phase !== 'intro') session.advance()
  assert.equal(session.intro, 'banner')
  session.advance()
  while (session.phase !== 'choices') session.advance()
  session.advance()
  session.choose(-1)
  assert.equal(session.phase, 'choices')
  session.choose(0)
  assert.equal(session.current.id, 'chapter1_choice0')
  assert.equal(session.back(), true)
  assert.equal(session.current.scene, 'teahouse')
  assert.equal(session.phase, 'typing')
})

test('返回恢复继承的背景，结局重玩清空历史和登场记录', () => {
  const story = {
    start: 'one',
    nodes: {
      one: { kind: 'narration', scene: 'road', text: '一。', next: 'two' },
      two: {
        kind: 'dialogue',
        speaker: 'banner',
        text: '二。',
        options: [{ text: '继续', next: 'end' }],
      },
      end: { kind: 'ending', scene: 'palace', text: '终。' },
    },
  }
  const session = createSession(story, 'vessel')
  function finishNode() {
    session.advance()
    session.advance()
  }
  session.advance()
  finishNode()
  assert.equal(session.intro, 'banner')
  session.advance()
  finishNode()
  session.choose(0)
  finishNode()
  assert.equal(session.phase, 'ending')
  assert.equal(session.current.scene, 'palace')
  assert.equal(session.back(), true)
  assert.equal(session.current.scene, 'road')
  session.restart()
  assert.equal(session.back(), false)
  assert.equal(session.intro, 'vessel')
  session.advance()
  finishNode()
  assert.equal(session.intro, 'banner')
})

test('保留原版中文断句、称呼和朗读清洗规则', () => {
  assert.equal(
    decorateText('安谧的谋士旗手执长剑。'),
    '「安谧」的谋士「旗」手执长剑。',
  )
  assert.deepEqual(splitSentences('出来！\r\n是谁？没有人……还有一行'), [
    '出来！',
    '是谁？',
    '没有人……',
    '还有一行',
  ])
  assert.equal(speechText('（轻声）「旗」，来。'), '旗，来。')
})

test('逐句录音覆盖所有主控、访客、旁白和分支后记', async () => {
  const lines = await voiceLines()
  assert.equal(new Set(lines.map((line) => line.speaker)).size, 17)
  for (const line of lines) {
    const file = 'public/media/voice/' + line.key + '.mp3'
    const bytes = readFileSync(file)
    assert.ok(
      bytes.length > 1500 && bytes[0] === 255 && (bytes[1] & 224) === 224,
      file,
    )
  }
})
