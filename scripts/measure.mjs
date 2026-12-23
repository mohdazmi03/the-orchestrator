import { chromium } from 'playwright-core'

const browser = await chromium.launch(process.env.CHROME_BIN
  ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' })
try {
  const page = await browser.newPage({viewport: {width: 1280, height: 800}})
  page.setDefaultTimeout(3000)
  const cases = ['export-toolbar', 'solution']
  const results = { 'export-toolbar': [], solution: [] }
  for (let run = 0; run < 12; run++) {
    for (const name of cases.reverse()) {
      const start = performance.now()
      await page.goto(new URL('../examples/' + name + '/index.html', import.meta.url).href)
      const loaded = performance.now()
      if (name === 'solution') await page.locator('#tools button').click()
      const [file] = await Promise.all([
        page.waitForEvent('download'), page.locator('[download="North.csv"]').click()
      ])
      await file.path()
      const end = performance.now()
      if (run) results[name].push([loaded - start, end - start])
    }
  }
  console.log('Chrome', browser.version(), 'median ms (11 runs), navigation / through North.csv')
  for (const [name, samples] of Object.entries(results)) {
    const median = i => samples.map(pair => pair[i]).sort((a,b) => a - b)[5].toFixed(1)
    console.log(name, median(0), median(1))
  }
} finally {
  await browser.close()
}
