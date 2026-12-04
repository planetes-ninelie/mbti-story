import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import prettier from 'prettier'
import ts from 'typescript'
import { introductions } from './story/introductions.mjs'
import { makeStories, moods } from './story/assemble.mjs'

const ids = new Map(
  Object.entries({
    ping: 'vessel',
    qi: 'banner',
    ba: 'sovereign',
    gu: 'wanderer',
    fa: 'oracle',
    die: 'butterfly',
    jian: 'swordsman',
    hong: 'rainbow',
    ji: 'minister',
    hu: 'healer',
    chi: 'admiral',
    san: 'umbrella',
    zuan: 'smith',
    hua: 'painter',
    mo: 'prince',
    chui: 'drummer',
  }),
)
const id = (name) => {
  if (!ids.has(name)) throw new Error(`未知角色：${name}`)
  return ids.get(name)
}

function readLiteral(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    return node.text
  if (ts.isNumericLiteral(node)) return Number(node.text)
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(readLiteral)
  if (ts.isObjectLiteralExpression(node)) {
    return Object.fromEntries(
      node.properties.map((property) => {
        if (!ts.isPropertyAssignment(property) || !('text' in property.name)) {
          throw new Error(`不支持的数据属性：${property.getText()}`)
        }
        return [property.name.text, readLiteral(property.initializer)]
      }),
    )
  }
  throw new Error(`不支持的数据值：${node.getText()}`)
}

// 仅解析指定常量，不执行参考页面的脚本。
export function readDemo() {
  const html = readFileSync(
    new URL('../docs/安谧与提艾.html', import.meta.url),
    'utf8',
  )
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
  if (!script) throw new Error('找不到 Demo 剧情脚本')
  const source = ts.createSourceFile(
    'demo.js',
    script,
    ts.ScriptTarget.Latest,
    true,
  )
  const names = [
    'IMG',
    'IMG_AVATAR',
    'IMG_VAR',
    'BG',
    'charList',
    'stories',
    'NATION',
    'NAMES',
    'TITLE_PAIRS',
    'COMMON_WORDS',
    'VOICE_CFG',
    'NARRATOR_CFG',
  ]
  const data = Object.fromEntries(
    source.statements
      .filter(ts.isVariableStatement)
      .flatMap((statement) => [...statement.declarationList.declarations])
      .filter((declaration) => names.includes(declaration.name.getText()))
      .map((declaration) => [
        declaration.name.getText(),
        readLiteral(declaration.initializer),
      ]),
  )
  for (const name of names) if (!(name in data)) throw new Error(`缺少 ${name}`)
  return data
}

export async function demoFiles() {
  const data = readDemo()
  data.stories = makeStories(data.charList)
  data.IMG = Object.fromEntries(
    [...ids.keys()].map((key) => [key, 'media/full/' + key + '.webp']),
  )
  data.IMG_AVATAR = Object.fromEntries(
    [...ids.keys()].map((key) => [key, 'media/heads/' + key + '.webp']),
  )
  data.IMG_VAR = Object.fromEntries(
    Object.entries(moods).map(([key, list]) => [
      key,
      Object.fromEntries(
        list.map((mood) => [mood, 'media/moods/' + key + '-' + mood + '.webp']),
      ),
    ]),
  )
  data.BG = Object.fromEntries(
    [
      ...Object.keys(data.BG),
      'archive',
      'infirmary',
      'tribunal',
      'lantern',
      'pavilion',
    ].map((key) => [
      key,
      key === 'archive'
        ? 'media/scenes/archive.jpg'
        : 'media/locations/' + key + '.webp',
    ]),
  )
  for (const character of data.charList)
    character.intro = introductions[character.id]
  const entries = (value) => JSON.stringify(value, null, 2)
  const keyed = (object) =>
    Object.fromEntries(
      Object.entries(object).map(([key, value]) => [id(key), value]),
    )
  const sources = {
    'characters.ts': `export const characters = ${entries(data.charList.map((character) => ({ ...character, id: id(character.id) })))} as const;`,
    'media.ts': `export const portraits = ${entries(keyed(data.IMG))} as const;
      export const avatars = ${entries(keyed(data.IMG_AVATAR))} as const;
      export const expressions = ${entries(keyed(data.IMG_VAR))} as const;
      export const backgrounds = ${entries(data.BG)} as const;`,
    'wording.ts': `export const nations = ${entries(data.NATION)};
      export const names = ${entries(data.NAMES)};
      export const titles = ${entries(data.TITLE_PAIRS)};
      export const commonWords = ${entries(data.COMMON_WORDS)};`,
    'sound.ts': `import type { CharacterId, VoiceProfile } from '../types.ts';
      export const voiceProfiles = ${entries(keyed(data.VOICE_CFG))} satisfies Record<CharacterId, VoiceProfile>;
      export const narratorProfile = ${entries(data.NARRATOR_CFG)} satisfies VoiceProfile;`,
    'routes/index.ts': `import type { CharacterId, Story } from '../../types.ts';
      export const stories = {${Object.keys(data.stories)
        .map(
          (key) =>
            `${id(key)}: () => import('./${id(key)}.ts').then(module => module.story)`,
        )
        .join(',')}} satisfies Record<CharacterId, () => Promise<Story>>;`,
  }
  const kinds = { nar: 'narration', say: 'dialogue', end: 'ending' }
  for (const [key, route] of Object.entries(data.stories)) {
    const nodes = Object.fromEntries(
      Object.entries(route.nodes).map(([nodeId, node]) => {
        const { t, bg, ch, speaker, ...rest } = node
        if (!kinds[t]) throw new Error(`未知节点类型：${t}`)
        return [
          nodeId,
          {
            kind: kinds[t],
            ...(bg && { scene: bg }),
            ...(ch && { chapter: ch }),
            ...(speaker && {
              speaker: speaker === 'self' ? speaker : id(speaker),
            }),
            ...rest,
          },
        ]
      }),
    )
    sources[`routes/${id(key)}.ts`] =
      `import type { Story } from '../../types.ts';
      export const story: Story = ${entries({ start: route.start, nodes, endingNotes: route.endingNotes })};`
  }
  const options = await prettier.resolveConfig(
    new URL('../package.json', import.meta.url),
  )
  return Promise.all(
    Object.entries(sources).map(async ([name, source]) => {
      const file = new URL(`../src/views/story/data/${name}`, import.meta.url)
      const text = await prettier.format(
        `// 由 scripts/demo-data.mjs 从角色设定与剧本生成。\n${source}\n`,
        { ...options, parser: 'typescript' },
      )
      return [file, text]
    }),
  )
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  for (const [file, text] of await demoFiles()) {
    if (process.argv.includes('--write')) {
      mkdirSync(new URL('.', file), { recursive: true })
      writeFileSync(file, text)
    } else if (readFileSync(file, 'utf8') !== text) {
      throw new Error(`生成文件与剧本不一致：${fileURLToPath(file)}`)
    }
  }
}
