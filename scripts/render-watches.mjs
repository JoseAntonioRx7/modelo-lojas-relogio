/**
 * Gera as imagens do catálogo a partir do modelo 3D procedural.
 *
 * Uso:
 *   1. npm run dev                      (em outro terminal)
 *   2. npx playwright install chromium  (apenas na primeira vez)
 *   3. npm run render                   (ou: node scripts/render-watches.mjs model-02)
 *
 * Saída: public/assets/watches/<modelo>/<pasta>/<nome>-1600.webp e -800.webp (com transparência).
 */
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = process.env.RENDER_URL ?? 'http://localhost:5173'
const SIZE = 1600

const JOBS = {
  'model-01': [
    ['hero', 'hero', 'hero'],
    ['front', 'components', 'front'],
    ['side', 'components', 'side'],
    ['back', 'components', 'back'],
    ['exploded', 'exploded', 'exploded'],
  ],
  'model-02': [
    ['hero', 'hero', 'hero'],
    ['front', 'components', 'front'],
    ['side', 'components', 'side'],
    ['back', 'components', 'back'],
  ],
  'model-03': [
    ['hero', 'hero', 'hero'],
    ['front', 'components', 'front'],
    ['side', 'components', 'side'],
    ['back', 'components', 'back'],
  ],
}

const only = process.argv.slice(2)
const models = only.length ? only : Object.keys(JOBS)

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE } })
page.on('pageerror', (e) => console.error('  erro na página:', e.message))

for (const model of models) {
  for (const [view, folder, name] of JOBS[model] ?? []) {
    const url = `${BASE}/__render?model=${model}&view=${view}&size=${SIZE}`
    process.stdout.write(`→ ${model}/${folder}/${name} … `)
    await page.goto(url)
    await page.waitForFunction('window.__renderReady === true', null, { timeout: 180_000 })
    const png = await page.locator('#render-target').screenshot({ omitBackground: true })
    const outDir = join(ROOT, 'public/assets/watches', model, folder)
    await mkdir(outDir, { recursive: true })
    await sharp(png).webp({ quality: 86, alphaQuality: 90 }).toFile(join(outDir, `${name}-1600.webp`))
    await sharp(png).resize(800).webp({ quality: 84, alphaQuality: 90 }).toFile(join(outDir, `${name}-800.webp`))
    console.log('ok')
  }
}

await browser.close()
