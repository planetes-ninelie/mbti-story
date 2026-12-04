// The file edition bundles the same Vue app into an inline classic script so file:// needs no module requests.
import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
const result = await build({
  base: './',
  build: {
    write: false,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true, format: 'iife' } },
  },
})
const files = result.output
const script = files
  .find((file) => file.type === 'chunk')
  .code.replace(/<\/script/gi, '<\\/script')
const css = files
  .filter((file) => file.fileName.endsWith('.css'))
  .map((file) => file.source)
  .join('\n')
const template = await readFile('index.html', 'utf8')
const html = template
  .replace(
    /<script type="module"[^>]*><\/script>/,
    () => '<script>' + script + '</script>',
  )
  .replace('%BASE_URL%', './')
  .replace('</head>', () => '<style>' + css + '</style></head>')
await writeFile('dist/安谧与提艾.html', html)
