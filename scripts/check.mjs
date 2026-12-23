import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const url = pathToFileURL(resolve(process.argv[2], 'index.html')).href
const browser = await chromium.launch(process.env.CHROME_BIN
  ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' })
try {
  const page = await browser.newPage()
  page.setDefaultTimeout(2500)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const review = page.locator('#tools a[href="#review"]')
  const trigger = page.locator('#tools button, #tools summary').first()
  const links = page.locator('#tools a[download]:visible')
  for (const width of [390, 1280]) {
    await page.setViewportSize({width, height: 800})
    await page.goto(url)
    const capture = async state => {
      if (process.env.CAPTURES) {
        await page.screenshot({path: resolve(process.env.CAPTURES, width + '-' + state + '.png')})
      }
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        width + 'px: horizontal overflow')
      assert(await review.isVisible(), 'Missing Review')
    }
    await capture('closed')
    assert.equal(await links.count(), 0, 'Collapse the individual downloads')
    await trigger.focus()
    await page.keyboard.press('Enter')
    await capture('open')
    assert.equal(await links.count(), 5)
    const button = await trigger.boundingBox()
    const first = await links.first().boundingBox()
    assert(first.y >= button.y + button.height && first.y - button.y - button.height < 32
      && first.x < button.x + button.width && first.x + first.width > button.x,
      'Open list should be adjacent to the download button at these viewport sizes')
    await page.keyboard.press('Tab')
    assert(await page.locator('a[download]:focus').count(), 'Tab must reach a file')
    await page.keyboard.press('Escape')
    assert.equal(await links.count(), 0)
    assert(await trigger.evaluate(el => document.activeElement === el), 'Restore focus')
    for (const [name, amount] of Object.entries({North:4800, South:3440, East:0, West:0, Central:0})) {
      if (!await links.count()) await trigger.click()
      const [download] = await Promise.all([
        page.waitForEvent('download'), page.locator('a[download="' + name + '.csv"]').click()
      ])
      assert.equal(download.suggestedFilename(), name + '.csv')
      assert.equal(await readFile(await download.path(), 'utf8'), 'region,amount\r\n' + name + ',' + amount + '\r\n')
    }
    await page.keyboard.press('Escape')
    await review.click()
    assert(page.url().endsWith('#review'))
    await page.goto(url + '?archive')
    if (!await links.count()) await trigger.click()
    assert.deepEqual(await links.evaluateAll(nodes => nodes.map(el => el.download)), ['North.csv'])
    for (const suffix of ['?viewer', '?archive&viewer']) {
      await page.goto(url + suffix)
      assert.equal(await page.locator('#tools [download], #tools button, #tools summary').count(), 0)
      assert(await review.isVisible())
    }
    console.log(width + 'px passed: menu, focus, five CSVs, review, archive, viewer')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
