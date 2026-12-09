import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { HERO_IMAGE_SIZES, HERO_IMAGE_WIDTHS, heroSrcset } from '../src/config/heroImage.js'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf-8')
const assetFor = (w) =>
  w === 1280 ? 'src/assets/equalizer-hero.webp' : `src/assets/equalizer-hero-${w}.webp`

test('heroSrcset: aufsteigend nach Breite, fehlende Breiten werden ausgelassen', () => {
  assert.equal(
    heroSrcset({ 1280: 'c.webp', 480: 'a.webp', 720: 'b.webp' }),
    'a.webp 480w, b.webp 720w, c.webp 1280w'
  )
  assert.equal(heroSrcset({}), '')
  assert.equal(heroSrcset(undefined), '')
})

test('Bildvarianten existieren und werden mit der Breite kleiner', () => {
  const sizes = HERO_IMAGE_WIDTHS.map(
    (w) => statSync(new URL(`../${assetFor(w)}`, import.meta.url)).size
  )
  for (let i = 1; i < sizes.length; i++) assert.ok(sizes[i - 1] < sizes[i], `Variante ${i}`)
})

test('Preload in index.html passt zu srcset/sizes der Landingpage', () => {
  const html = read('index.html')
  const link = html.match(/<link rel="preload" as="image"[^>]*>/)?.[0]
  assert.ok(link, 'Preload-Link fehlt')
  assert.match(link, /fetchpriority="high"/)
  assert.ok(link.includes(`imagesizes="${HERO_IMAGE_SIZES}"`), 'imagesizes weicht ab')
  const expected = HERO_IMAGE_WIDTHS.map((w) => `/${assetFor(w)} ${w}w`).join(', ')
  assert.ok(link.includes(`imagesrcset="${expected}"`), 'imagesrcset weicht ab')

  const vue = read('src/components/LandingPage.vue')
  assert.match(vue, /:srcset="heroSrcset"/)
  assert.match(vue, /:sizes="HERO_IMAGE_SIZES"/)
  assert.match(vue, /fetchpriority="high"/)
})
