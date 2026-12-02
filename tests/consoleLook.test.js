import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  barCountForWidth,
  computeSpectrumBars,
  logPosition,
  shortFrequencyLabel,
  updatePeaks,
} from '../src/utils/spectrumBars.js'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf-8')
const css = read('src/assets/kodini-console-stage5.css')

test('logPosition: 32 Hz links, 16 kHz rechts, Oktaven gleich breit', () => {
  assert.equal(logPosition(32), 0)
  assert.equal(logPosition(16000), 1)
  assert.equal(logPosition(10), 0)
  assert.equal(logPosition(0), 0)
  assert.equal(logPosition(99999), 1)
  const octave = logPosition(128) - logPosition(64)
  assert.ok(Math.abs(logPosition(8000) - logPosition(4000) - octave) < 1e-9)
})

test('barCountForWidth bleibt im Bereich 48 … 128', () => {
  assert.equal(barCountForWidth(0), 48)
  assert.equal(barCountForWidth(undefined), 48)
  assert.equal(barCountForWidth(5000), 128)
  assert.equal(barCountForWidth(700), 100)
})

test('computeSpectrumBars: leere oder ungültige Eingaben liefern Nullen', () => {
  assert.deepEqual(computeSpectrumBars(new Uint8Array(0), 44100, 4), [0, 0, 0, 0])
  assert.deepEqual(computeSpectrumBars(new Uint8Array(1024), 0, 3), [0, 0, 0])
  assert.deepEqual(computeSpectrumBars(null, 44100, 2), [0, 0])
  assert.deepEqual(computeSpectrumBars(new Uint8Array(1024), 44100, 0), [])
})

test('computeSpectrumBars: Ton landet im passenden Balken, Werte 0 … 1', () => {
  const sampleRate = 44100
  const data = new Uint8Array(1024) // fftSize 2048, ca. 21,5 Hz pro Bin
  const binHz = sampleRate / 2 / data.length
  data[Math.round(1000 / binHz)] = 255 // 1 kHz
  const count = 60
  const bars = computeSpectrumBars(data, sampleRate, count)
  assert.equal(bars.length, count)
  assert.ok(bars.every((v) => v >= 0 && v <= 1))
  const loudest = bars.indexOf(Math.max(...bars))
  assert.equal(loudest, Math.floor(logPosition(1000) * count))
  assert.equal(bars[0], 0)
  assert.equal(bars[count - 1], 0)
})

test('computeSpectrumBars: tiefe Balken werden interpoliert statt Stufen', () => {
  const data = new Uint8Array(1024)
  for (let i = 0; i < data.length; i++) data[i] = Math.max(0, 255 - i * 8)
  const bars = computeSpectrumBars(data, 44100, 100)
  // Im Bassbereich (schmaler als ein Bin) fallen die Werte stetig, ohne gleiche Nachbarn.
  for (let i = 1; i < 8; i++) assert.ok(bars[i] < bars[i - 1], `Balken ${i}`)
})

test('updatePeaks: springt hoch, fällt langsam, passt die Länge an', () => {
  const peaks = updatePeaks([], [0.5, 0.2])
  assert.deepEqual(peaks, [0.5, 0.2])
  updatePeaks(peaks, [0.1, 0.8], 0.1)
  assert.deepEqual(peaks, [0.4, 0.8])
  updatePeaks(peaks, [0], 0.1)
  assert.equal(peaks.length, 1)
})

test('shortFrequencyLabel für schmale Bildschirme', () => {
  assert.equal(shortFrequencyLabel(32), '32')
  assert.equal(shortFrequencyLabel(500), '500')
  assert.equal(shortFrequencyLabel(1000), '1k')
  assert.equal(shortFrequencyLabel(16000), '16k')
})

test('Konsolen-Stylesheet ist eingebunden und auf die Werkzeugseite begrenzt', () => {
  const main = read('src/main.js')
  assert.ok(
    main.indexOf("import './assets/kodini-console-stage5.css'") >
      main.indexOf("import './assets/kodini-workspace-stage4.css'"),
    'nach Etappe 4 eingebunden'
  )
  const selectors = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(^|\}|;)\s*([^{};@]+)\{/g)]
    .map((m) => m[2].trim())
    .filter((s) => s && !/^(from|to|\d)/.test(s))
  assert.ok(selectors.length > 20)
  for (const selector of selectors) {
    for (const part of selector.split(/,\s*(?![^()]*\))/)) {
      assert.match(part.trim(), /^\.eq-workspace\b/, part)
    }
  }
})

test('Konsolen-Look: goldene Reglerköpfe, blau gefüllte Schienen, keine fette Schrift', () => {
  assert.match(css, /--knob-gold:/)
  assert.match(css, /::-webkit-slider-thumb\s*\{[^}]*var\(--knob-gold\)/)
  assert.match(css, /::-moz-range-thumb\s*\{[^}]*var\(--knob-gold\)/)
  assert.match(css, /var\(--rail-blue-solid\) 0 var\(--fill, 50%\)/)
  assert.doesNotMatch(css, /font-weight/)
  assert.doesNotMatch(css, /equalizer-hero/)
  const eq = read('src/components/AudioEqualizer.vue')
  assert.match(eq, /:style="\{ '--fill': fillPercent\(currentGains\[index\]\) \}"/)
  assert.match(read('src/components/AudioPlayer.vue'), /:style="\{ '--fill': `\$\{volume\}%` \}"/)
})

test('Titel der Werkzeugseite ist zweifarbig wie auf der Landingpage', () => {
  const header = read('src/components/AppHeader.vue')
  assert.match(header, /<h1 id="equalizer-title">/)
  assert.match(header, /class="eq-title-lead"/)
  assert.match(header, /class="eq-title-accent"/)
  assert.match(header, /splitTitle\(t\('header\.title'\)\)/)
})

test('Kompakt: Konsole und Wiedergabeliste nebeneinander, Höhen folgen dem Viewport', () => {
  assert.match(
    css,
    /\.eq-workspace \.eq-workbench\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) minmax\(230px, 24%\);/
  )
  assert.match(
    css,
    /@media \(max-width: 1024px\)\s*\{\s*\.eq-workspace \.eq-workbench\s*\{\s*grid-template-columns:\s*minmax\(0, 1fr\);/
  )
  assert.match(css, /\.eq-console \.visualizer-canvas\s*\{[^}]*height:\s*clamp\([^)]*vh/)
  assert.match(css, /\.eq-slider input\[type='range'\]\s*\{[^}]*height:\s*clamp\([^)]*vh/)
})
