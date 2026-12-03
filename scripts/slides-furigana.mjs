// Furigana check for a slide deck: every Japanese string through the app's reading rules.
// Usage: node scripts/slides-furigana.mjs 16   (✗ = kanji with no reading; read the rest for wrong ones)
import { readdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
const n = String(process.argv[2] ?? '16').padStart(2, '0')
const { buildReadingRules } = await import(`${ROOT}/src/utils/kanjiReadings.js`)
const lists = []
for (const f of readdirSync(`${ROOT}/src/data`).filter((f) => /^ch\d+VocabData\.js$/.test(f))) {
  const m = await import(pathToFileURL(`${ROOT}/src/data/${f}`).href)
  lists.push(...Object.values(m).filter(Array.isArray))
}
const RULES = buildReadingRules(lists)

function segments(str) {
  const found = []
  const mark = (kanji, kana) => `${found.push([kanji, kana]) - 1}`
  let s = str
  for (const [pattern, kana] of RULES) s = typeof pattern === 'string' ? s.split(pattern).join(mark(pattern, kana)) : s.replace(pattern, (m) => mark(m, kana))
  return s.split(/(\d+)/).flatMap((part, i) => (i % 2 ? [found[part]] : part ? [[part, null]] : []))
}

const deck = (await import(`${ROOT}/src/slides/decks/ch${n}.js`)).default
const strings = []
for (const [key, p] of Object.entries(deck)) {
  for (const [, , pairs] of p.rows ?? []) for (const x of pairs) strings.push(...(Array.isArray(x) ? x : [x]))
  for (const part of p.equation?.parts ?? []) strings.push(part.jp)
  for (const [jp] of p.uses ?? []) strings.push(jp)
  for (const [jp] of p.examples ?? []) strings.push(jp)
  strings.push(key)
}
let missing = 0
for (const raw of strings.filter((s) => /[一-鿿]/.test(s))) {
  const text = raw.replace(/[[\]{}]/g, '')
  const segs = segments(text)
  const left = segs.filter(([t, r]) => !r && /[一-鿿々]/.test(t)).map(([t]) => t.match(/[一-鿿々]+/g).join(''))
  if (left.length) missing++
  const shown = segs.map(([t, r]) => (r ? `${t}(${r})` : t)).join('')
  console.log(`${left.length ? '✗ NO READING: ' + left.join(',') + ' │ ' : '  '}${shown}`)
}
console.log(`\n${missing} strings with unread kanji`)
