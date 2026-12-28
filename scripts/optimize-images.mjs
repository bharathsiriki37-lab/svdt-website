/**
 * Builds web-ready assets in public/images from design-assets/source.
 * Source archive contains the real SVDT photos gathered from the operator's
 * public redBus gallery and the operator website snapshot (logo), plus
 * Wikimedia Commons destination photos. See CREDITS.md.
 *
 * Run: npm run optimize:images
 */
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, 'design-assets', 'source')
const out = path.join(root, 'public', 'images')

const buses = [
  ['bus/svdt-bus-front-maroon.webp', 'fleet/bus-front-maroon.webp', { left: 140, top: 0, width: 560, height: 368 }],
  ['bus/svdt-bus-front-white.webp', 'fleet/bus-front-white.webp', { left: 0, top: 0, width: 540, height: 366 }],
  ['bus/svdt-bus-blue-wave.webp', 'fleet/bus-blue-wave.webp', { left: 0, top: 0, width: 720, height: 366 }],
  ['bus/svdt-bus-interior-rose.webp', 'fleet/bus-interior-rose.webp', { left: 0, top: 0, width: 540, height: 668 }],
  ['bus/svdt-bus-interior-sleeper.webp', 'fleet/bus-interior-sleeper.webp', { left: 0, top: 0, width: 405, height: 668 }],
]

const destinations = [
  'rajamahendravaram',
  'vijayawada',
  'yadadri',
  'koradi',
  'jabalpur',
  'chitrakoot',
  'prayagraj',
  'ayodhya',
  'annapurna',
  'vishalakshi',
  'kaal-bhairav',
  'sankat-mochan',
  'durga-kund',
  'tulsi-manas',
  'new-vishwanath',
  'dashashwamedh',
  'manikarnika',
  'kashi-vishwanath',
  'sarnath',
  'gaya',
  'bodhgaya',
  'bhadrachalam',
  'srisailam',
  'rameshwaram',
  'rameshwaram-corridor',
  'sabarimala',
  'sabarimala-18-steps',
  'shirdi',
]

async function run() {
  await mkdir(path.join(out, 'fleet'), { recursive: true })
  await mkdir(path.join(out, 'destinations'), { recursive: true })

  for (const [from, to, crop] of buses) {
    await sharp(path.join(src, from))
      .extract(crop)
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(out, to))
    console.log('fleet  ', to)
  }

  for (const name of destinations) {
    await sharp(path.join(src, 'destinations', `${name}.jpg`))
      .rotate()
      .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(path.join(out, 'destinations', `${name}.webp`))
    console.log('yatra  ', name)
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
