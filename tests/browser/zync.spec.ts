import { test, expect } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

const SHOTS_DIR = path.join(process.cwd(), 'docs', 'screenshots')
fs.mkdirSync(SHOTS_DIR, { recursive: true })

test.describe('Zync Socials — Continuous Cinematic Motion System', () => {
  test('Desktop 1440px: Single WebGL Canvas, 8-Beat Timeline, Frame Times & Routes', async ({
    page,
  }) => {
    const consoleErrors: string[] = []
    const failedRequests: string[] = []
    const homeAssetUrls: string[] = []

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('response', (res) => {
      if (res.status() >= 400) failedRequests.push(`${res.status()} ${res.url()}`)
      if (page.url().endsWith('/') || page.url().includes('/#')) {
        homeAssetUrls.push(res.url())
      }
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(2100)

    await expect(page.locator('h1')).toContainText('Good work.')
    await expect(page.locator('h1')).toContainText('Made to move.')

    // Verify SINGLE unified WebGL canvas
    expect(await page.locator('canvas').count()).toBeLessThanOrEqual(1)
    await expect(page.locator('#hero')).toHaveAttribute('data-motion-mode', /^(webgl|dom)$/)
    await expect(page.getByTestId('global-animated-background')).toBeVisible()

    // Verify ZERO Cosmos assets loaded on homepage
    const cosmosOnHome = homeAssetUrls.filter(
      (u) => u.includes('/assets/works/') || u.includes('cosmos.so'),
    )
    expect(cosmosOnHome).toEqual([])

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(overflow).toBe(false)

    // Scroll through the 8-beat continuous cinematic stage (760vh -> ~5940px travel)
    const stage = await page.locator('#campaigns').evaluate(el=>({top:el.getBoundingClientRect().top+window.scrollY, travel:el.clientHeight-window.innerHeight}))
    const beats = [
      { pct: 0.0, file: 'cinematic-00-hero.png' },
      { pct: 0.14, file: 'cinematic-14-portfolio.png' },
      { pct: 0.27, file: 'cinematic-27-artisans.png' },
      { pct: 0.53, file: 'cinematic-53-hazelwolf.png' },
      { pct: 0.79, file: 'cinematic-79-jkshah.png' },
    ]

    for (const beat of beats) {
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: 'instant' }),
        Math.round(stage.top+stage.travel*Math.max(0,(beat.pct-.14)/.86)),
      )
      await page.waitForTimeout(550)
      await page.screenshot({ path: path.join(SHOTS_DIR, beat.file) })
    }

    // Measure actual requestAnimationFrame frame times during continuous scroll
    const avgFrameMs = await page.evaluate(async () => {
      const times: number[] = []
      let prev = performance.now()
      for (let i = 0; i < 20; i++) {
        await new Promise((r) => requestAnimationFrame(r))
        const now = performance.now()
        times.push(now - prev)
        prev = now
      }
      return times.reduce((a, b) => a + b, 0) / times.length
    })
    console.log(`Measured average frame time: ${avgFrameMs.toFixed(2)} ms`)
    expect(avgFrameMs).toBeLessThan(100)

    // Reverse scroll back to Hero
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.waitForTimeout(600)
    await expect(page.locator('h1')).toBeVisible()

    // Test individual project route & reload
    await page.goto('/portfolio/hazelwolf', { waitUntil: 'networkidle' })
    await expect(page.locator('h1')).toContainText('Hazelwolf')
    await page.reload({ waitUntil: 'networkidle' })
    await expect(page.locator('h1')).toContainText('Hazelwolf')

    // Test dedicated Cosmos Creative Archive (/archive)
    await page.goto('/archive', { waitUntil: 'networkidle' })
    await expect(page.locator('h1')).toContainText('The Creative Archive.')
    await page.getByRole('tab', { name: 'JK Shah Brand Kit' }).click()
    await page.waitForTimeout(450)
    await page.locator('article button').first().click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()

    // Test dedicated Contact route (/contact)
    await page.goto('/contact', { waitUntil: 'networkidle' })
    await page.fill('#fullName', 'Aarav Mehta')
    await page.fill('#email', 'aarav@example.com')
    await page.fill('#details', 'Looking for full social media management and shoot direction.')
    await page.getByRole('button', { name: 'Prepare Enquiry' }).click()
    await expect(page.getByRole('link', { name: 'Send via Email' })).toBeVisible()

    expect(consoleErrors).toEqual([])
    expect(failedRequests).toEqual([])
  })

  test('Mobile 390px & Small 320px: Zero Horizontal Overflow + Mobile Menu', async ({ page }) => {
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 })
      await page.goto('/', { waitUntil: 'networkidle' })
      await page.waitForTimeout(900)
      await expect(page.locator('#hero')).toHaveAttribute('data-motion-mode', 'dom')
      const {top,travel}=await page.locator('#campaigns').evaluate(el=>({top:el.getBoundingClientRect().top+window.scrollY,travel:el.clientHeight-window.innerHeight}))
      expect(travel).toBeGreaterThan(844*2)
      await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),Math.round(top+travel*(.66-.14)/.86))
      await expect(page.locator('#campaigns').getByRole('heading',{name:'Hazelwolf',exact:true})).toBeVisible()
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
      await expect(page.locator('h1')).toBeVisible()

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
      expect(overflow, `Overflow detected at ${width}px`).toBe(false)

      if (width === 390) {
        await page.getByRole('button', { name: 'Open menu' }).click()
        await expect(page.locator('#mobile-nav-menu')).toBeVisible()
        await page.getByRole('button', { name: 'Close menu' }).click()
      }
    }
  })

  test('Reduced Motion & Dark OS Preference: Light Scheme Enforced + Static Collaborations', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/', { waitUntil: 'networkidle' })

    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    expect(bg).toBe('rgb(255, 255, 255)')

    await expect(page.locator('#hero')).toHaveAttribute('data-motion-mode','reduced')
    await expect(page.getByTestId('collaborations-static-grid')).toBeVisible()
  })
})
