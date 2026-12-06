import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  SPECTRUM_SCREEN_DARK,
  SPECTRUM_SCREEN_LIGHT,
  spectrumScreenFor,
} from '../src/config/spectrumPalette.js'

const css = readFileSync(
  new URL('../src/assets/kodini-console-light-stage6.css', import.meta.url),
  'utf-8'
)
const layoutCss = readFileSync(
  new URL('../src/assets/kodini-layout-stage1.css', import.meta.url),
  'utf-8'
)

/** WCAG 2.x relative luminance / contrast ratio for #rrggbb. */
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

const lightBlock = css.slice(css.indexOf(".eq-workspace[data-theme='light'] {"))
const token = (name) => {
  const m = lightBlock.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`))
  assert.ok(m, `Token --${name} fehlt`)
  return m[1]
}
const focus = layoutCss
  .slice(layoutCss.indexOf("[data-theme='light']"))
  .match(/--landing-focus:\s*(#[0-9a-f]{6})/)[1]

// Hellste und dunkelste Stellen der Flächen, auf denen Text/Bedienelemente liegen.
const CONSOLE_SURFACES = ['#fbfaf6', '#ece8df'] // Konsole + Player-Leiste
const BUTTON_SURFACES = ['#ffffff', '#f1ede5', '#e9e3d6'] // Knöpfe inkl. Hover
const PLATE_SURFACES = ['#c3c7cd', '#f6f7f8'] // Metallplatte (Rand / Mitte)

test('Heller Modus: Text auf Konsole und Knöpfen mindestens 4.5:1', () => {
  for (const bg of [...CONSOLE_SURFACES, ...BUTTON_SURFACES]) {
    for (const name of ['console-text', 'console-muted', 'console-gold', 'console-danger']) {
      const ratio = contrast(token(name), bg)
      assert.ok(ratio >= 4.5, `--${name} auf ${bg}: ${ratio.toFixed(2)}`)
    }
  }
  // Frequenzleiste unter den Reglern
  assert.ok(contrast(token('console-text'), token('light-strip')) >= 4.5)
})

test('Heller Modus: Knopfrahmen, Schienen und Fokusring mindestens 3:1', () => {
  for (const bg of CONSOLE_SURFACES) {
    assert.ok(contrast(token('console-btn-border'), bg) >= 3, `Knopfrahmen auf ${bg}`)
    assert.ok(contrast(focus, bg) >= 3, `Fokusring auf ${bg}`)
  }
  for (const bg of PLATE_SURFACES) {
    for (const name of ['rail-dark', 'rail-blue-solid']) {
      assert.ok(contrast(token(name), bg) >= 3, `--${name} auf ${bg}`)
    }
    assert.ok(contrast(focus, bg) >= 3, `Fokusring auf Metallplatte ${bg}`)
  }
})

test('Heller Modus: Spektrum-Balken >= 3:1, Text >= 4.5:1 auf dem Display', () => {
  const s = SPECTRUM_SCREEN_LIGHT
  for (const bg of [s.bgTop, s.bgBottom]) {
    for (const key of ['barTop', 'barMid', 'barLow', 'barBase', 'cap']) {
      assert.ok(contrast(s[key], bg) >= 3, `${key} auf ${bg}`)
    }
    assert.ok(contrast(s.text, bg) >= 4.5, `text auf ${bg}`)
  }
})

test('spectrumScreenFor: nur "light" liefert das helle Display, sonst dunkel', () => {
  assert.equal(spectrumScreenFor('light'), SPECTRUM_SCREEN_LIGHT)
  assert.equal(spectrumScreenFor('dark'), SPECTRUM_SCREEN_DARK)
  assert.equal(spectrumScreenFor(null), SPECTRUM_SCREEN_DARK)
  assert.equal(spectrumScreenFor(undefined), SPECTRUM_SCREEN_DARK)
})

test('Dunkles Display bleibt wie in Etappe 5', () => {
  assert.deepEqual(
    { ...SPECTRUM_SCREEN_DARK },
    {
      bgTop: '#1d2430',
      bgBottom: '#151a22',
      grid: 'rgba(120, 170, 230, 0.18)',
      gridSoft: 'rgba(120, 170, 230, 0.07)',
      barTop: '#7ff3f8',
      barMid: '#3cc4ec',
      barLow: '#2a7fd6',
      barBase: '#1f5fb8',
      glow: 'rgba(80, 210, 240, 0.45)',
      cap: '#b9f6ff',
      text: '#9aa3b0',
    }
  )
})

test('Heller-Modus-CSS greift nur im hellen Theme (dunkler Modus unverändert)', () => {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media[^{]*\{/g, '')
  const selectors = [...rules.matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim()).filter(Boolean)
  assert.ok(selectors.length > 10)
  for (const group of selectors) {
    for (const sel of group.split(/,(?![^(]*\))/)) {
      assert.match(sel.trim(), /^\.eq-workspace\[data-theme='light'\]/, sel.trim())
    }
  }
})
