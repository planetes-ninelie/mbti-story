import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import {
  avatars,
  expressions,
  portraits,
} from '../src/views/story/data/media.ts'

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const base = process.env.STORY_URL || 'http://127.0.0.1:5173/'
const browser = await chromium.launch()
const artifactDir = process.env.STORY_SCREENSHOTS
if (artifactDir) mkdirSync(artifactDir, { recursive: true })

try {
  for (const [width, height] of [
    [1440, 900],
    [320, 650],
    [844, 390],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: 'reduce',
      hasTouch: width < 1000,
    })
    page.setDefaultTimeout(7500)
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.addInitScript(() => {
      window.audioEvents = {
        speak: 0,
        cancel: 0,
        resume: 0,
        suspend: 0,
        close: 0,
      }
      for (const method of ['resume', 'suspend', 'close']) {
        const original = AudioContext.prototype[method]
        AudioContext.prototype[method] = function () {
          window.audioEvents[method]++
          return original.call(this)
        }
      }
      speechSynthesis.speak = () => {
        window.audioEvents.speak++
      }
      speechSynthesis.cancel = () => {
        window.audioEvents.cancel++
      }
    })
    await page.route('https://media.doubao.com/**', (route) => {
      if (
        route.request().url() === expressions.banner.cold ||
        route.request().url() === avatars.drummer
      ) {
        return route.abort()
      }
      if (process.env.STORY_LIVE_IMAGES) return route.continue()
      return route.fulfill({
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320"><rect width="320" height="320" fill="#405360"/></svg>',
      })
    })
    const button = (name) => page.getByRole('button', { name, exact: true })
    const intro = page.locator('.intro')
    const choiceGroup = page.getByRole('group', { name: '剧情选项' })
    const ending = page.getByRole('group', { name: '结局操作' })
    const assertNoOverflow = async () =>
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
      )

    await page.goto(base, { waitUntil: 'domcontentloaded' })
    await page.getByRole('heading', { name: '「安谧」与「提艾」' }).waitFor()
    assert.equal(await page.locator('.character-card').count(), 16)
    await assertNoOverflow()
    if (artifactDir)
      await page.screenshot({
        path: join(artifactDir, `selection-${width}.png`),
      })
    await page.getByRole('link', { name: '瓶 INTP' }).press('Enter')
    await intro.getByRole('heading', { name: '瓶' }).waitFor()
    assert.match(page.url(), /#\/play\/vessel$/)
    assert.equal(await page.evaluate(() => window.audioEvents.speak), 0)
    await button('继续').click()
    await page.waitForFunction(
      () => window.audioEvents.speak > 0 && window.audioEvents.resume > 0,
    )
    const line = page.locator('[aria-live="polite"]')
    const before = await line.textContent()
    await button('配音').click()
    await button('音乐').click()
    assert.equal(await button('配音').getAttribute('aria-pressed'), 'false')
    assert.equal(await button('音乐').getAttribute('aria-pressed'), 'false')
    assert.equal(await line.textContent(), before)
    await page.waitForFunction(
      () => window.audioEvents.cancel > 0 && window.audioEvents.suspend > 0,
    )
    let groups = 0
    let sawBanner = 0
    for (let step = 0; step < 80 && !(await ending.isVisible()); step++) {
      if (await choiceGroup.isVisible()) {
        const last = await page.locator('.story-dialog').boundingBox()
        const first = await choiceGroup.boundingBox()
        assert.ok(last && first && last.y + last.height <= first.y)
        await assertNoOverflow()
        groups++
        if (groups === 1) {
          await page.waitForFunction(
            (expected) =>
              document
                .querySelector('.story-player__sprite')
                ?.getAttribute('src') === expected,
            portraits.banner,
          )
          if (artifactDir)
            await page.screenshot({
              path: join(artifactDir, `branch-${width}.png`),
              fullPage: true,
            })
        }
        await choiceGroup.getByRole('button').first().click()
      } else {
        sawBanner += Number(
          await intro.getByRole('heading', { name: '旗' }).isVisible(),
        )
        await button('继续').click()
      }
    }
    await ending.waitFor()
    assert.equal(groups, 3)
    assert.equal(sawBanner, 1)
    await button('再探本线（回到第一章）').click()
    await intro.getByRole('heading', { name: '瓶' }).waitFor()
    await page.reload({ waitUntil: 'domcontentloaded' })
    await intro.getByRole('heading', { name: '瓶' }).waitFor()
    await button('音乐').click()
    await button('音乐').click()
    await button('继续').click()
    await page.waitForFunction(() => window.audioEvents.resume > 0)
    await button('返回').click()
    await page.getByRole('heading', { name: '「安谧」与「提艾」' }).waitFor()
    await page.waitForFunction(() => window.audioEvents.close === 1)
    await page.goto(`${base}#/play/not-a-character`)
    await page.getByRole('heading', { name: '「安谧」与「提艾」' }).waitFor()
    assert.deepEqual(errors, [])
    console.log(`通过：${width} × ${height}`)
    await page.close()
  }
} finally {
  await browser.close()
}
