/**
 * Figma export — see .claude/skills/figma-export/SKILL.md for the full
 * workflow. This script renders each main page via Puppeteer, replaces
 * <video> with poster images, bundles the stylesheets, and writes a
 * portable `figma-export/` folder ready for Figma's html.to.design plugin.
 */

import puppeteer from 'puppeteer-core'
import { mkdir, writeFile, rm, cp } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'figma-export')
const BASE = process.env.BASE_URL || 'http://localhost:5174'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const pages = [
  { route: '/',         file: 'home.html',    title: 'Keithston Bakery — Home' },
  { route: '/menu',     file: 'menu.html',    title: 'Keithston Bakery — Menu' },
  { route: '/craft',    file: 'craft.html',   title: 'Keithston Bakery — Our Craft' },
  { route: '/contact',  file: 'contact.html', title: 'Keithston Bakery — Contact' },
]

async function main() {
  console.log('▶︎ Cleaning figma-export/')
  await rm(OUT, { recursive: true, force: true })
  await mkdir(OUT, { recursive: true })

  console.log('▶︎ Copying public/images → figma-export/images')
  await cp(path.join(ROOT, 'public', 'images'), path.join(OUT, 'images'), {
    recursive: true,
  })

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--disable-gpu', '--no-sandbox'],
  })

  // Snag every linked stylesheet once + any inline <style> blocks, write
  // them to a single style.css. Vite emits a hashed CSS file in dev; we
  // resolve it through fetch() so we don't depend on the build.
  console.log('▶︎ Bundling stylesheets')
  const cssPage = await browser.newPage()
  await cssPage.goto(BASE + '/', { waitUntil: 'networkidle2' })
  const cssLinks = await cssPage.$$eval('link[rel="stylesheet"]', (els) =>
    els.map((e) => e.href),
  )
  let combinedCss = ''
  for (const href of cssLinks) {
    if (href.startsWith('http')) {
      try {
        const res = await fetch(href)
        if (res.ok) combinedCss += `\n/* === ${href} === */\n${await res.text()}`
      } catch (err) {
        console.warn('  ! could not fetch', href, err.message)
      }
    }
  }
  const inlineStyles = await cssPage.$$eval('style', (els) =>
    els.map((e) => e.textContent || '').join('\n'),
  )
  combinedCss += '\n/* === inline <style> === */\n' + inlineStyles
  await writeFile(path.join(OUT, 'style.css'), combinedCss, 'utf8')
  await cssPage.close()
  console.log(`  ✓ style.css (${(combinedCss.length / 1024).toFixed(1)} KB)`)

  // Per-page export
  for (const { route, file, title } of pages) {
    console.log(`▶︎ Exporting ${route}`)
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 900 })
    await page.goto(BASE + route, { waitUntil: 'networkidle2' })

    // Trigger every IntersectionObserver-driven reveal by scrolling
    // bottom → top, then settling.
    await page.evaluate(async () => {
      const distance = 280
      const delay = 70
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

    // Now mutate the DOM into export-friendly shape:
    //   - <video> → <img poster>
    //   - strip <script>, Vite HMR markers, sourcemap comments
    //   - rewrite /images/ paths to ./images/
    //   - replace stylesheet links with a single ./style.css
    //   - inject a clean <title>
    await page.evaluate((pageTitle) => {
      // 1. Replace every video with its poster image.
      document.querySelectorAll('video').forEach((v) => {
        const img = document.createElement('img')
        const src =
          v.poster ||
          v.querySelector('source')?.src ||
          ''
        let cleaned = src
        try {
          cleaned = new URL(src).pathname
        } catch {
          /* relative — leave alone */
        }
        img.src = cleaned
        img.alt = ''
        img.setAttribute('loading', 'lazy')
        if (v.className) img.className = v.className
        if (v.getAttribute('style')) img.setAttribute('style', v.getAttribute('style'))
        v.parentNode?.replaceChild(img, v)
      })

      // 2. Strip <script> tags (no JS in the export).
      document.querySelectorAll('script').forEach((s) => s.remove())

      // 3. Strip Vite's HMR + dev-only marker attrs.
      document.querySelectorAll('[data-vite-dev-id]').forEach((el) => {
        el.removeAttribute('data-vite-dev-id')
      })

      // 4. Rewrite stylesheet links → single local style.css.
      document.querySelectorAll('link[rel="stylesheet"]').forEach((l) => l.remove())
      document.querySelectorAll('style').forEach((s) => s.remove())
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = './style.css'
      document.head.appendChild(link)

      // 5. Rewrite absolute image paths (/images/foo.jpg → ./images/foo.jpg)
      //    AND switch lazy-load to eager. Figma plugins parse the static
      //    DOM and often miss images still pending lazy fetch — and the
      //    verify-pass screenshot fires before lazy-load completes either.
      document.querySelectorAll('img').forEach((img) => {
        try {
          const u = new URL(img.src)
          if (u.pathname.startsWith('/images/')) {
            img.src = '.' + u.pathname
          }
        } catch {
          /* not a URL — relative — leave alone */
        }
        img.removeAttribute('srcset')
        img.setAttribute('loading', 'eager')
        img.setAttribute('decoding', 'sync')
      })

      // 6. Set the document title.
      const titleEl = document.querySelector('title')
      if (titleEl) titleEl.textContent = pageTitle

      // 7. Tag the body with the route so designers can tell pages apart
      //    after import.
      document.body.dataset.exportRoute = window.location.pathname
    }, title)

    const html = await page.evaluate(
      () => '<!DOCTYPE html>\n' + document.documentElement.outerHTML,
    )
    await writeFile(path.join(OUT, file), html, 'utf8')
    console.log(`  ✓ ${file} (${(html.length / 1024).toFixed(1)} KB)`)
    await page.close()
  }

  await browser.close()
  console.log('\n✓ Done — figma-export/ ready for Figma import')
  console.log('  Next: node scripts/figma-export-verify.mjs')
}

main().catch((e) => {
  console.error('✗ Export failed:', e)
  process.exit(1)
})
