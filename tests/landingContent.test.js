import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { LANDING_COPY } from '../src/config/landingCopy.js'
import { EQUALIZER_19_URL, equalizer19Url } from '../src/config/toolLinks.js'

const root = new URL('../', import.meta.url).pathname
const read = (path) => readFileSync(join(root, path), 'utf-8')

/** Alle Text-Quelldateien unter src/ (ohne Schriften/Bilder) plus Konfiguration. */
const sourceFiles = () => {
  const out = []
  const walk = (dir) => {
    for (const name of readdirSync(join(root, dir))) {
      const rel = join(dir, name)
      if (statSync(join(root, rel)).isDirectory()) walk(rel)
      else if (/\.(js|vue|css|html)$/.test(name)) out.push(rel)
    }
  }
  walk('src')
  return [...out, 'index.html', 'vite.config.js', 'deploy.js']
}

test('Keine Emojis oder Pfeil-/Bildsymbole im Code', () => {
  const symbols =
    /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2300}-\u{23FF}\u{2190}-\u{21FF}\u{25A0}-\u{25FF}\u{2139}\u{FE0F}]/u
  for (const file of sourceFiles()) {
    const lines = read(file).split('\n')
    lines.forEach((line, i) => assert.ok(!symbols.test(line), `${file}:${i + 1}: ${line.trim()}`))
  }
})

test('Deutsche Texte durchgehend in der Du-Form', () => {
  const texts = [
    read('src/stores/i18n.js'),
    read('src/components/FAQSection.vue'),
    read('src/config/landingCopy.js'),
  ]
  // «Sie» als Anrede: Sie/Ihr/Ihre … mit Grossbuchstaben mitten im Satz
  const formal =
    /[a-zäöü,] (Sie (können|müssen|sie|es)|Ihr(e|em|en|er)?\b)|\b(versuchen|laden|wandeln|halten) Sie\b/
  for (const text of texts) {
    const deOnly = text.includes('de: {') ? text.slice(0, text.indexOf('en: {')) : text
    assert.ok(!formal.test(deOnly), deOnly.match(formal)?.[0])
  }
})

test('Landingpage: drei Schritte in DE und EN, ohne Drag & Drop (nicht unterstützt)', () => {
  for (const lang of ['de', 'en']) {
    const copy = LANDING_COPY[lang]
    assert.ok(copy.stepsTitle)
    assert.equal(copy.steps.length, 3)
    for (const step of copy.steps) {
      assert.ok(step.title && step.description)
      assert.doesNotMatch(step.description, /drag/i)
    }
  }
  const vue = read('src/components/LandingPage.vue')
  assert.match(vue, /<ol class="eq-steps-list">/)
})

test('Reihenfolge: Funktionen, drei Schritte, FAQ, passende Tools', () => {
  const landing = read('src/components/LandingPage.vue')
  assert.ok(landing.indexOf('eq-landing-features') < landing.indexOf('eq-landing-steps'))
  const app = read('src/App.vue')
  assert.ok(app.indexOf('<LandingPage') < app.indexOf('<FAQSection'))
  assert.ok(app.indexOf('<FAQSection') < app.indexOf('<ToolsSection'))
})

test('Werkzeugkarten ohne Icons, 19-Band-Equalizer verlinkt, Playlist-Generator korrekt', () => {
  const tools = read('src/components/ToolsSection.vue')
  assert.doesNotMatch(tools, /tool-icon/)
  assert.match(tools, /:href="equalizer19Url\(i18nStore\.currentLang\)" class="tool-card"/)
  assert.equal(EQUALIZER_19_URL, 'https://kodinitools.com/equaliser19/')
  assert.equal(equalizer19Url('de'), 'https://kodinitools.com/equaliser19/')
  assert.equal(equalizer19Url('en'), 'https://kodinitools.com/equaliser19/?lang=en')
  const i18n = read('src/stores/i18n.js')
  assert.doesNotMatch(i18n, /Genre/)
  assert.match(i18n, /M3U-, XSPF- oder JSON-Wiedergabelisten/)
})

test('FAQ ohne Themen-Icons, Fragen sind Knöpfe mit aria-expanded', () => {
  const faq = read('src/components/FAQSection.vue')
  assert.doesNotMatch(faq, /icon:/)
  assert.match(faq, /<button[\s\S]*?class="faq-question"[\s\S]*?:aria-expanded=/)
  assert.doesNotMatch(faq, /maximale Privatsphäre/)
  assert.match(faq, /Deine Dateien bleiben vollständig auf deinem Gerät/)
  assert.match(faq, /equalizer19Url\('de'\)/)
  assert.match(faq, /equalizer19Url\('en'\)/)
})
