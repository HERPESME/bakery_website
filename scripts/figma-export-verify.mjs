/**
 * Verify pass for the Figma export — screenshots each generated HTML and
 * the corresponding live dev page at the same dimensions, writes them
 * side-by-side to /tmp/figma-export-verify/, and reports byte-size deltas.
 *
 * Big deltas (>15%) usually indicate:
 *   - a Reveal didn't fire in the export (sections at opacity:0)
 *   - an image path broke (figma-export references file:// paths that
 *     don't resolve)
 *   - the CSS bundle drifted (a class missing from style.css)
 *
 * See .claude/skills/figma-export/SKILL.md for the full workflow.
 */

import puppeteer from 'puppeteer-core'
import { mkdir, rm, stat } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const EXPORT_DIR = path.join(ROOT, 'figma-export')
const OUT = '/tmp/figma-export-verify'
const BASE = process.env.BASE_URL || 'http://localhost:5174'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const pages = [
  { route: '/',        file: 'home.html' },
  { route: '/menu',    file: 'menu.html' },
  { route: '/craft',   file: 'craft.html' },
  { route: '/contact', file: 'contact.html' },
]

async function captureScroll(page) {
  await page.evaluate(async () => {
    const distance = 280, delay = 70
    let y = 0
    while (y < document.body.scrollHeight) {
      window.scrollBy(0, distance)
      y += distance
      await new Promise((r) => setTimeout(r, delay))
    }
    await new Promise((r) => setTimeout(r, 1000))
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 400))
  })
}

async function main() {
  await rm(OUT, { recursive: true, force: true })
  await mkdir(OUT, { recursive: true })

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--disable-gpu', '--no-sandbox', '--allow-file-access-from-files'],
  })

  console.log('Page'.padEnd(12), 'Live'.padEnd(12), 'Export'.padEnd(12), 'Δ')
  console.log('-'.repeat(48))

  for (const { route, file } of pages) {
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 900 })

    // Live
    await page.goto(BASE + route, { waitUntil: 'networkidle2' })
    await captureScroll(page)
    const livePath = path.join(OUT, file.replace('.html', '__live.png'))
    await page.screenshot({ path: livePath, fullPage: true })
    const liveSize = (await stat(livePath)).size

    // Export
    const exportPath = path.join(EXPORT_DIR, file)
    await page.goto('file://' + exportPath, { waitUntil: 'networkidle2' })
    // The export has no JS, so reveals don't gate visibility — but scrolling
    // also doesn't hurt and helps lazy-loaded images settle.
    await captureScroll(page)
    const expShotPath = path.join(OUT, file.replace('.html', '__export.png'))
    await page.screenshot({ path: expShotPath, fullPage: true })
    const expSize = (await stat(expShotPath)).size

    const deltaPct = Math.abs(liveSize - expSize) / liveSize * 100
    const flag =
      deltaPct < 5 ? '✓' :
      deltaPct < 15 ? '~' :
      '!'

    console.log(
      route.padEnd(12),
      `${(liveSize / 1024).toFixed(0)} KB`.padEnd(12),
      `${(expSize / 1024).toFixed(0)} KB`.padEnd(12),
      `${flag} ${deltaPct.toFixed(1)}%`,
    )

    await page.close()
  }

  await browser.close()
  console.log('\nScreenshots written to', OUT)
  console.log('  ✓  <5% delta — export matches live')
  console.log('  ~  5-15% delta — minor drift, eyeball the screenshots')
  console.log('  !  >15% delta — export likely broken, investigate')
}

main().catch((e) => {
  console.error('✗ Verify failed:', e)
  process.exit(1)
})
