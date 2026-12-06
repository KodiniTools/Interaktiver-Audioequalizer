import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8')

// Regression: Ohne reservierten Platz steht der SSI-Footer vor dem Mounten direkt unter
// der Navigation und springt dann nach unten (PageSpeed CLS 0.63 auf /app).
test('index.html reserviert vor dem Mounten Platz für #app (kein Footer-Sprung)', () => {
  const head = html.slice(0, html.indexOf('</head>'))
  assert.match(head, /<style>[^<]*#app\s*\{\s*min-height:\s*100vh\s*\}/)
  // Platzhalter-Überschrift ohne Aussenabstand, damit #app beim Mounten nicht verrutscht
  assert.match(head, /#app\s*>\s*h1:only-child\s*\{\s*margin:\s*0\s*\}/)
})

test('Footer-Include steht nach #app (Platzreserve wirkt auf den Footer)', () => {
  const app = html.indexOf('<div id="app">')
  const footer = html.indexOf('/partials/footer.html')
  assert.ok(app > -1 && footer > app)
})
