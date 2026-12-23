import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const url = process.argv[2]
assert(url, 'Usage: node scripts/overlap.browser.mjs URL')
const browser = await chromium.launch(process.env.CHROME_BIN
  ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' })

async function plan(page, date, minutes) {
  await page.locator('#date').fill(date)
  await page.locator('#date').dispatchEvent('change')
  await page.locator('label[for=d' + minutes + ']').click()
}

async function checkMeeting(page) {
  assert.equal(await page.locator('#slots button:visible').count(), 5)
  const text = await page.locator('#meeting').innerText()
  for (const time of ['09:30', '12:30', '16:30']) assert(text.includes(time), 'Missing ' + time)
  await checkWidth(page)
}

async function checkWidth(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    page.viewportSize().width + 'px: horizontal overflow')
}

try {
  for (const width of [1280, 390]) {
    const viewport = {width, height: 840}
    const page = await browser.newPage({viewport})
    await page.goto(url)
    await plan(page, '2027-03-19', 60)
    await page.locator('#slots button', {hasText: '09:30'}).click()
    await checkMeeting(page)

    const guest = await browser.newPage({viewport})
    await guest.goto(page.url())
    await checkMeeting(guest)
    const [download] = await Promise.all([guest.waitForEvent('download'), guest.locator('#save').click()])
    assert.match(download.suggestedFilename(), /\.ics$/i)
    const calendar = await readFile(await download.path(), 'utf8')
    assert.match(calendar, /^DTSTART:20270319T163000Z$/m)
    assert.match(calendar, /^DTEND:20270319T173000Z$/m)

    await guest.goto('about:blank')
    await guest.goto(page.url().replace('2027-03-19', '2027-03-12'))
    await guest.waitForSelector('#slots button')
    assert(await guest.locator('#save').isHidden(), 'A stale link silently chose another start')
    assert(await guest.locator('#share').isHidden(), 'A stale meeting is still shareable')
    await guest.locator('#slots button').first().click()
    assert(await guest.locator('#save').isVisible(), 'A new selection should restore calendar export')
    await plan(guest, '2027-03-12', 90)
    assert.equal(await guest.locator('#slots button:visible').count(), 0)
    assert(await guest.locator('#save').isHidden(), 'Download still available without an overlap')
    await checkWidth(guest)
    const fallBack = new URLSearchParams({date:'2027-11-07', length:60, at:Date.UTC(2027,10,7,5,30)})
    for (const city of ['New York','Toronto']) fallBack.append('city', city + ',0,1440')
    await guest.goto('about:blank')
    await guest.goto(url + '#' + fallBack)
    assert.match(await guest.locator('#meeting h2').innerText(), /05:30.*06:30 UTC/)
    await checkWidth(guest)
    await guest.close()
    await page.close()
    console.log(width + 'px passed: five starts, shared meeting, UTC export, stale link recovery, no overlap')
  }
} finally {
  await browser.close()
}
