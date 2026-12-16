import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf-8')
const player = read('src/components/AudioPlayer.vue')
const i18n = read('src/stores/i18n.js')
const faq = read('src/components/FAQSection.vue')

test('Nicht abspielbare Datei: sichtbare Meldung in DE/EN', () => {
  assert.match(
    player,
    /<span v-if="playError" class="track-error" role="alert">\{\{ t\('errors\.unplayable'\) \}\}<\/span>/
  )
  assert.match(i18n, /unplayable:\s*'Diese Datei kann dein Browser nicht abspielen\./)
  assert.match(i18n, /unplayable:\s*'Your browser cannot play this file\./)
  // Das Leeren der Quelle (src = '') darf keine Meldung auslösen.
  assert.match(
    player,
    /if \(currentObjectURL\.value && audioElement\.value\.error\) playError\.value = true/
  )
})

test('Alerts kommen aus der Übersetzung, kein fest codierter deutscher Text', () => {
  assert.doesNotMatch(player, /alert\('/)
  assert.equal((player.match(/alert\(t\('errors\.(init|connect)'\)\)/g) || []).length, 4)
  for (const key of ['init', 'connect']) {
    assert.equal((i18n.match(new RegExp(`\\b${key}: '`, 'g')) || []).length, 2, key)
  }
})

test('Dieselbe Datei kann direkt erneut gewählt werden', () => {
  const upload = player.slice(
    player.indexOf('const handleFileUpload'),
    player.indexOf('// Load current track')
  )
  assert.ok(
    upload.indexOf("event.target.value = ''") > upload.indexOf('audioStore.addFiles(files)')
  )
})

test('„Wiederholen“ ist als Titel-Wiederholung beschriftet (DE/EN, auch für Screenreader)', () => {
  assert.match(i18n, /loop: 'Titel wiederholen'/)
  assert.match(i18n, /loop: 'Repeat track'/)
  assert.match(player, /:aria-label="t\('controls\.loop'\)"/)
  assert.doesNotMatch(player, /Loop playlist/)
})

test('FAQ nennt die tatsächlichen Bänder und kein gespiegeltes Spektrum', () => {
  assert.doesNotMatch(faq, /25 Hz|16,7 kHz|16\.7 kHz|gespiegelt|mirrored|RMS|Seitenleiste|sidebar/)
  assert.match(faq, /von 32 Hz bis 16 kHz/)
  assert.match(faq, /from 32 Hz to 16 kHz/)
})
