import assert from 'node:assert/strict'
import test from 'node:test'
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

test('完整迁移 16 条故事线，并从开场走通所有选项', async () => {
  const ids = new Set(characters.map((character) => character.id))
  assert.equal(ids.size, 16)
  assert.deepEqual(new Set(Object.keys(stories)), ids)
  let nodes = 0
  let endings = 0
  let branches = 0
  let choices = 0
  for (const { id } of characters) {
    const story = await stories[id]()
    assert.ok(avatars[id] && portraits[id])
    const reachable = new Set()
    function visit(nodeId, path = new Set()) {
      assert.ok(!path.has(nodeId), `${id} 存在循环：${nodeId}`)
      if (reachable.has(nodeId)) return
      const node = story.nodes[nodeId]
      assert.ok(node?.text, `${id} 缺少节点：${nodeId}`)
      reachable.add(nodeId)
      nodes += 1
      if (node.scene) assert.ok(backgrounds[node.scene])
      if (node.kind === 'dialogue' && node.speaker !== 'self')
        assert.ok(ids.has(node.speaker))
      if (node.kind === 'ending') {
        endings += 1
        return
      }
      const nextPath = new Set([...path, nodeId])
      if (node.options) {
        branches += 1
        assert.equal(node.options.length, 3)
        for (const option of node.options) {
          choices += 1
          assert.ok(option.text)
          visit(option.next, nextPath)
        }
      } else visit(node.next, nextPath)
    }
    visit(story.start)
    assert.equal(reachable.size, Object.keys(story.nodes).length)
  }
  assert.deepEqual(
    { nodes, endings, branches, choices },
    { nodes: 145, endings: 48, branches: 48, choices: 144 },
  )
  const urls = [
    ...Object.values(avatars),
    ...Object.values(portraits),
    ...Object.values(backgrounds),
    ...Object.values(expressions).flatMap(Object.values),
  ]
  assert.equal(urls.length, 62)
  urls.forEach((url) => assert.equal(new URL(url).protocol, 'https:'))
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
  assert.equal(session.current.scene, 'border')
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
