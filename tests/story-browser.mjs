import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { preview } from 'vite'
import { avatars } from '../src/views/story/data/media.ts'

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const server = process.env.STORY_URL
  ? undefined
  : await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
const web = process.env.STORY_URL ?? server.resolvedUrls.local[0]
const offline = pathToFileURL(resolve('dist/安谧与提艾.html')).href
const browser = await chromium.launch()
const artifactDir = process.env.STORY_SCREENSHOTS
if (artifactDir) mkdirSync(artifactDir, { recursive: true })
try {
  for (const [base, width, height, actor, name, type] of [
    [web, 1440, 900, 'wanderer', '骨', 'ENTP'],
    [offline, 390, 844, 'swordsman', '剑', 'ENFJ'],
    [web, 390, 844, 'butterfly', '蝶', 'INFP'],
    [offline, 320, 650, 'prince', '墨', 'ESTP'],
    [offline, 844, 390, 'minister', '机', 'ISTJ'],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: width <= 390,
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(12000)
    const errors = []
    const remote = []
    page.on('pageerror', (error) => errors.push(error.message))
    if (base === offline)
      await page.route(/^https?:/, (route) => {
        remote.push(route.request().url())
        return route.abort()
      })
    // Inspect the actual Media elements, including decoding and cancellation.
    await page.addInitScript(() => {
      window.playedMedia = []
      const original = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function () {
        window.playedMedia.push(this)
        return original.call(this)
      }
    })
    const button = (label) =>
      page.getByRole('button', { name: label, exact: true })
    await page.goto(base, { waitUntil: 'domcontentloaded' })
    await page.getByRole('heading', { name: '「安谧」与「提艾」' }).waitFor()
    assert.equal(await page.locator('.character-card').count(), 16)
    const picker = page.locator('.story-picker')
    const stage = await picker.boundingBox()
    assert.ok(Math.abs(stage.width / stage.height - 9 / 16) < 0.002)
    assert.ok(Math.abs(stage.x - (width - stage.width) / 2) < 1)
    assert.equal(
      await picker.evaluate((el) => getComputedStyle(el).scrollbarWidth),
      width <= 390 ? 'none' : 'thin',
    )
    if (actor === 'wanderer') {
      await picker.getByRole('link').first().focus()
      await page.keyboard.press('End')
      await page.waitForFunction(() => {
        const el = document.querySelector('.story-picker')
        return (
          el.scrollTop > 0 &&
          el.scrollHeight - el.clientHeight - el.scrollTop < 1
        )
      })
      await page.mouse.move(
        stage.x + stage.width / 2,
        stage.y + stage.height / 2,
      )
      await page.mouse.wheel(0, -3000)
      await page.waitForFunction(
        () => document.querySelector('.story-picker').scrollTop === 0,
      )
    }
    if (actor === 'butterfly') {
      const touch = await page.context().newCDPSession(page)
      const x = stage.x + stage.width / 2
      const y = stage.y + stage.height / 2
      for (const [type, dy] of [
        ['touchStart', 0],
        ['touchMove', -60],
        ['touchMove', -140],
        ['touchEnd', 0],
      ]) {
        await touch.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: type === 'touchEnd' ? [] : [{ x, y: y + dy }],
        })
      }
      await page.waitForFunction(
        () => document.querySelector('.story-picker').scrollTop > 0,
      )
      await touch.detach()
    }
    const link = page.getByRole('link', { name: '「' + name + '」 ' + type })
    await link.scrollIntoViewIfNeeded()
    const head = link.locator('img')
    assert.equal(await head.getAttribute('src'), avatars[actor])
    await head.evaluate((img) => img.decode())
    assert.equal(
      await head.evaluate((img) => img.naturalWidth === img.naturalHeight),
      true,
    )
    if (artifactDir)
      await page.screenshot({
        path: join(artifactDir, 'select-' + actor + '.png'),
      })
    await link.click()
    await page
      .locator('.intro h1')
      .filter({ hasText: '「' + name + '」' })
      .waitFor()
    await button('继续').click()
    await page.waitForFunction(() =>
      window.playedMedia.some(
        (media) => media.src.endsWith('.wav') && media.readyState >= 2,
      ),
    )
    await page.waitForFunction(() =>
      window.playedMedia.some(
        (media) => media.src.endsWith('.mp3') && media.readyState >= 2,
      ),
    )
    await button('音乐').click()
    await button('配音').click()
    assert.equal(await button('音乐').getAttribute('aria-pressed'), 'false')
    assert.equal(await button('配音').getAttribute('aria-pressed'), 'false')
    assert.ok(
      await page.evaluate(() =>
        window.playedMedia.every((media) => media.paused),
      ),
    )
    const checkScore = actor === 'wanderer' || actor === 'prince'
    if (checkScore) await button('音乐').click()
    let branches = 0,
      visits = 0,
      self = false,
      other = false
    const shownSprites = new Set()
    const shownHeads = new Set()
    const introductions = new Set()
    const chapters = new Set()
    while (visits++ < 350) {
      const state = await page.evaluate(() => {
        const get = (selector) => document.querySelector(selector)
        return {
          intro: get('.intro h1')?.textContent,
          chapter: get('.story-player__chapter')?.textContent,
          ending: !!get('[aria-label="结局操作"]'),
          choices: !!get('[aria-label="剧情选项"]'),
          npc: get('.story-player__sprite')?.getAttribute('src'),
          head: get('.story-dialog__avatar')?.getAttribute('src'),
          who: get('.story-dialog__speaker')?.textContent.trim(),
          narration: !!get('.story-player__narration'),
        }
      })
      if (state.ending) break
      if (state.intro) {
        assert.ok(!introductions.has(state.intro), state.intro)
        introductions.add(state.intro)
      }
      if (state.chapter?.match(/^第[一二三]章/)) chapters.add(state.chapter)
      if (state.head) {
        shownHeads.add(state.head)
        assert.ok(state.who.includes('你 · 「' + name + '」') && !state.npc)
        assert.ok(state.head.startsWith('media/heads/'))
        self = true
      }
      if (state.npc) {
        shownSprites.add(state.npc)
        assert.ok(!state.head && !state.who.includes('你 ·'))
        if (!other) {
          const sprite = page.locator('img.story-player__sprite')
          await sprite.evaluate((img) => img.decode())
          const bounds = await sprite.boundingBox()
          assert.ok(Math.abs(bounds.width / stage.width - 1.38) < 0.01)
          if (artifactDir)
            await page.screenshot({
              path: join(artifactDir, 'guest-' + actor + '.png'),
            })
        }
        other = true
      }
      if (state.narration) assert.ok(!state.head && !state.npc && !state.who)
      if (state.choices) {
        assert.ok(!state.head && !state.npc && !state.who)
        const choices = page.getByRole('group', { name: '剧情选项' })
        const rect = await choices.boundingBox()
        assert.ok(
          rect.x >= stage.x - 1 &&
            rect.y >= stage.y &&
            rect.y + rect.height <= stage.y + stage.height + 1,
        )
        const all = choices.getByRole('button')
        await all.nth(actor === 'prince' ? 1 : 0).click()
        branches++
      } else await button('继续').dispatchEvent('click')
    }
    assert.ok(visits < 350)
    await page.getByRole('group', { name: '结局操作' }).waitFor()
    if (checkScore) {
      await page.waitForFunction(() =>
        window.playedMedia.some(
          (audio) =>
            audio.src.endsWith('/farewell.wav') && audio.readyState >= 2,
        ),
      )
      const music = await page.evaluate(() => [
        ...new Set(
          window.playedMedia
            .filter((audio) => audio.src.endsWith('.wav'))
            .map((audio) => audio.src),
        ),
      ])
      assert.ok(music.length >= 3)
    }
    assert.equal(branches, 3)
    assert.equal(chapters.size, 3)
    assert.ok(self && other)
    if (actor === 'wanderer') {
      assert.ok(shownHeads.has('media/heads/gu.webp'))
      assert.ok(shownHeads.has('media/heads/gu-smile.webp'))
    }
    if (actor === 'swordsman') {
      assert.ok(shownSprites.has('media/full/gu.webp'))
      assert.ok(shownSprites.has('media/moods/gu-smile.webp'))
    }
    await button('再探本线（回到第一章）').click()
    await page.locator('.intro h1').filter({ hasText: name }).waitFor()
    await button('返回').click()
    await page.locator('.story-picker').waitFor()
    assert.deepEqual(errors, [])
    assert.deepEqual(remote, [])
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    )
    console.log(
      '通过',
      base === offline ? '离线 HTML' : '网页',
      width,
      height,
      name,
      visits + '次推进',
    )
    await page.close()
  }
} finally {
  await browser.close()
  if (server) await new Promise((done) => server.httpServer.close(done))
}
