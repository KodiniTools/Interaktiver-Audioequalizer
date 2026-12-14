import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf-8')
const css = read('src/assets/kodini-buttons-gold-stage7.css')

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const block = (selector) => {
  const start = css.indexOf(`${selector} {`)
  assert.ok(start > -1, `${selector} fehlt`)
  return css.slice(start, css.indexOf('}', start))
}
const hexes = (text) => text.match(/#[0-9a-f]{6}/g) ?? []
const token = (text, name) => text.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`))?.[1]

const darkBlock = block('.kodini-equalizer')
const lightBlock = block(".kodini-equalizer[data-theme='light']")
const goldStops = [
  ...hexes(darkBlock.match(/--btn-gold:[^;]+/)[0]),
  ...hexes(darkBlock.match(/--btn-gold-hover:[^;]+/)[0]),
]

test('Dunkel: dunkle Schrift auf allen Goldstufen mindestens 4.5:1', () => {
  const ink = token(darkBlock, 'btn-gold-ink')
  assert.equal(ink, '#2a1a04')
  for (const stop of goldStops) {
    assert.ok(contrast(ink, stop) >= 4.5, `${ink} auf ${stop}: ${contrast(ink, stop).toFixed(2)}`)
  }
})

test('Hell: weisse Schrift nur mit geschlossener dunkler Kontur, Kontur >= 4.5:1', () => {
  assert.equal(token(lightBlock, 'btn-gold-text'), '#ffffff')
  const outline = lightBlock.match(/--btn-gold-outline:([^;]+);/)[1]
  // 8 Richtungen, ohne Weichzeichnung (dritter Wert 0)
  const shadows = outline.split(',').map((s) => s.trim())
  assert.equal(shadows.length, 8)
  for (const s of shadows)
    assert.match(s, /^-?1px -?1px 0 #4a2f0a$|^-?1px 0 0 #4a2f0a$|^0 -?1px 0 #4a2f0a$/)
  for (const stop of goldStops) {
    assert.ok(contrast('#4a2f0a', stop) >= 4.5, `Kontur auf ${stop}`)
  }
})

test('Knopfrand hebt sich vom Hintergrund ab (>= 3:1)', () => {
  // heller Seiten- und Konsolenhintergrund
  for (const bg of ['#f6f5f1', '#fbfaf6', '#ece8df']) {
    assert.ok(contrast(token(lightBlock, 'btn-gold-border'), bg) >= 3, `Rand hell auf ${bg}`)
  }
  // dunkel: die Goldfläche selbst grenzt sich ab (dunkelste Stufe gegen Navy/Konsole)
  for (const bg of ['#0a1324', '#16181d', '#1c1e22']) {
    assert.ok(contrast('#d9a856', bg) >= 3, `Gold auf ${bg}`)
  }
})

test('Schalter mit Zustand melden ihn per aria-pressed', () => {
  const player = read('src/components/AudioPlayer.vue')
  assert.match(player, /:aria-pressed="audioStore.isShuffle"/)
  assert.match(player, /:aria-pressed="audioStore.isLoop"/)
  assert.match(player, /:aria-pressed="isMuted"/)
})

test('Gold-CSS wird nach den übrigen Etappen geladen', () => {
  const main = read('src/main.js')
  assert.ok(
    main.indexOf('kodini-buttons-gold-stage7.css') > main.indexOf('kodini-console-light-stage6.css')
  )
})
