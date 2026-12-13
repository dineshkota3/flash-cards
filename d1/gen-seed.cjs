// Generates d1/seed/*.sql from the InsForge JSON exports in d1/export/.
// Run: node d1/gen-seed.cjs
const fs = require('fs')
const crypto = require('crypto')
const path = require('path')

const EXPORT = path.join(__dirname, 'export')
const SEED = path.join(__dirname, 'seed')
fs.mkdirSync(SEED, { recursive: true })

const ITERATIONS = 20000
const load = (t) => JSON.parse(fs.readFileSync(path.join(EXPORT, t + '.json'), 'utf8')).rows
const q = (v) => `'${String(v).replace(/'/g, "''")}'`
const arr = (v) => q(JSON.stringify(v ?? []))
const bool = (v) => (v === true || v === 1 ? 1 : v === false || v === 0 ? 0 : 'NULL')
const nul = (v) => (v === null || v === undefined || v === '' ? 'NULL' : q(v))

const insertRows = (table, columns, rows) => {
  const stmts = []
  for (let i = 0; i < rows.length; i += 100) {
    const chunk = rows.slice(i, i + 100).map((r) => `(${r.join(',')})`).join(',')
    stmts.push(`INSERT INTO ${table} (${columns.join(',')}) VALUES ${chunk};`)
  }
  return stmts.join('\n')
}

// -- pepper + session secret (kept in a gitignored file for `wrangler secret put`).
//    Reuses an existing deploy-secrets.txt so re-running keeps hashes verifiable.
const secretsFile = path.join(EXPORT, 'deploy-secrets.txt')
let pepper = crypto.randomBytes(32).toString('base64url')
let sessionSecret = crypto.randomBytes(32).toString('base64url')
if (fs.existsSync(secretsFile)) {
  const text = fs.readFileSync(secretsFile, 'utf8')
  const existingPepper = text.match(/PEPPER=(.*)/)?.[1]?.trim()
  const existingSecret = text.match(/SESSION_SECRET=(.*)/)?.[1]?.trim()
  if (existingPepper) pepper = existingPepper
  if (existingSecret) sessionSecret = existingSecret
}
fs.writeFileSync(secretsFile, `PEPPER=${pepper}\nSESSION_SECRET=${sessionSecret}\n`)

// -- users: reuse InsForge UUIDs so word_stats/attempts import with no remapping.
//    Password comes from SEED_PASSWORD env (never committed); default is random.
const authUsers = load('auth-users').filter((u) => u.email !== 'cookie-probe@example.com')
const members = load('app_members')
const memberIds = new Set(members.map((m) => m.user_id))
const seedPassword = process.env.SEED_PASSWORD ?? crypto.randomBytes(9).toString('base64url')
const tempPasswords = []
const userRows = authUsers.map((u) => {
  const temp = seedPassword
  tempPasswords.push(`${u.email}: ${temp}`)
  const salt = crypto.randomBytes(16)
  const hash = crypto.pbkdf2Sync(pepper + temp, salt, ITERATIONS, 32, 'sha256')
  const stored = `pbkdf2_sha256$${ITERATIONS}$${salt.toString('base64url')}$${hash.toString('base64url')}`
  return [q(u.id), q(u.email), q(stored), q(u.created_at)]
})
fs.writeFileSync(
  path.join(SEED, '001-users.sql'),
  `DELETE FROM users;\n` + insertRows('users', ['id', 'email', 'password_hash', 'created_at'], userRows) + '\n',
)

// -- app_members re-keyed to email
const memberRows = members
  .map((m) => authUsers.find((u) => u.id === m.user_id))
  .filter(Boolean)
  .map((u) => [q(u.email), q(u.created_at ?? new Date().toISOString())])
fs.writeFileSync(
  path.join(SEED, '002-app-members.sql'),
  insertRows('app_members', ['email', 'added_at'], memberRows) + '\n',
)

// -- words (ids preserved; arrays become JSON strings; conjugations merged).
//    Upsert so re-running on an existing DB updates forms without touching
//    row identity (INSERT OR REPLACE would cascade-delete word_stats rows).
const conjugations = JSON.parse(fs.readFileSync(path.join(__dirname, 'conjugations.json'), 'utf8'))
const pluralsMap = JSON.parse(fs.readFileSync(path.join(__dirname, 'plurals.json'), 'utf8'))
const comparativesMap = JSON.parse(fs.readFileSync(path.join(__dirname, 'comparatives.json'), 'utf8'))
// Curated word overrides (data/word-overrides.json equivalent, D1 era): merges
// corrected meanings/alternates on top of the frozen InsForge export.
const overrides = JSON.parse(fs.readFileSync(path.join(__dirname, 'word-overrides.json'), 'utf8')).overrides
// A dutch infinitive can double as an english loanword row ("eten" = food, "leven" = life);
// conjugations and verb forms only apply to actual verb rows.
const isVerbRow = (w) => w.category === 'verb' || w.category === 'separable_verb' || w.english.startsWith('to ')
const words = load('words').map((w) => {
  const hit = overrides.find(
    (o) => o.match.english.toLowerCase() === w.english.toLowerCase() && o.match.dutch.toLowerCase() === w.dutch.toLowerCase(),
  )
  return hit ? { ...w, ...hit.set } : w
})
const wordRows = words.map((w) => {
  const verb = isVerbRow(w)
  const c = verb ? conjugations[w.dutch.toLowerCase()] : undefined
  const pastForms = verb ? w.dutch_past_forms ?? [] : []
  const partForms = verb ? w.dutch_participle_forms ?? [] : []
  const pluralForms = !verb && pluralsMap[w.dutch.toLowerCase()] ? pluralsMap[w.dutch.toLowerCase()] : []
  const comp = comparativesMap[w.dutch.toLowerCase()]
  return [
    w.id, q(w.english), q(w.dutch), q(w.category),
    arr(w.english_alts), arr(w.dutch_alts), arr(pastForms), arr(partForms),
    arr(c?.present ?? []), q(c?.aux ?? 'hebben'), arr(pluralForms),
    arr(comp?.comp ?? []), arr(comp?.sup ?? []), q(w.created_at),
  ]
})
const wordsUpsert = (rows) => rows
  .map(
    (r) =>
      `INSERT INTO words (id, english, dutch, category, english_alts, dutch_alts, dutch_past_forms, dutch_participle_forms, dutch_present_forms, dutch_auxiliary, dutch_plural_forms, comparatief_forms, superlatief_forms, created_at)\n  VALUES (${r.join(',')})\n  ON CONFLICT(id) DO UPDATE SET english=excluded.english, dutch=excluded.dutch, category=excluded.category,\n    english_alts=excluded.english_alts, dutch_alts=excluded.dutch_alts, dutch_past_forms=excluded.dutch_past_forms,\n    dutch_participle_forms=excluded.dutch_participle_forms, dutch_present_forms=excluded.dutch_present_forms,\n    dutch_auxiliary=excluded.dutch_auxiliary, dutch_plural_forms=excluded.dutch_plural_forms,\n    comparatief_forms=excluded.comparatief_forms, superlatief_forms=excluded.superlatief_forms;`,
  )
  .join('\n')
fs.writeFileSync(path.join(SEED, '010-words.sql'), wordsUpsert(wordRows) + '\n')

// -- word_stats (booleans 0/1)
const stats = load('word_stats')
const statRows = stats.map((s) => [
  q(s.user_id), s.word_id, q(s.direction), s.box, s.correct_count, s.wrong_count, s.streak,
  bool(s.last_result), nul(s.last_seen_at), q(s.due_at), q(s.updated_at ?? s.due_at),
])
fs.writeFileSync(
  path.join(SEED, '020-word-stats.sql'),
  insertRows('word_stats', ['user_id', 'word_id', 'direction', 'box', 'correct_count', 'wrong_count', 'streak', 'last_result', 'last_seen_at', 'due_at', 'updated_at'], statRows) + '\n',
)

// -- attempts
const attempts = load('attempts')
const attemptRows = attempts.map((a) => [
  'NULL', q(a.user_id), a.word_id, q(a.direction), bool(a.is_correct), nul(a.typed_answer), q(a.created_at),
])
fs.writeFileSync(
  path.join(SEED, '030-attempts.sql'),
  insertRows('attempts', ['id', 'user_id', 'word_id', 'direction', 'is_correct', 'typed_answer', 'created_at'], attemptRows) + '\n',
)

// -- app_config
const config = load('app_config')
const configRows = config.map((c) => [q(c.key), q(c.value), q(c.updated_at)])
fs.writeFileSync(
  path.join(SEED, '040-app-config.sql'),
  insertRows('app_config', ['key', 'value', 'updated_at'], configRows) + '\n',
)

console.log(`users: ${userRows.length}, members: ${memberRows.length}, words: ${words.length}, stats: ${stats.length}, attempts: ${attempts.length}, config: ${configRows.length}`)
console.log('TEMP PASSWORDS (change via owner SQL later):')
tempPasswords.forEach((p) => console.log('  ' + p))
