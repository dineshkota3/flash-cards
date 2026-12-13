import type { CheckResult, Direction, Word } from './types'

/**
 * The answer side for a direction: accepted forms (canonical first) and the
 * canonical string shown in feedback. Exhaustive on purpose — adding a
 * direction must fail here until its answer side is defined.
 */
function targetForms(word: Word, direction: Direction): { forms: string[]; canonical: string } {
  switch (direction) {
    case 'nl_en':
      return { forms: [word.english, ...word.english_alts], canonical: word.english }
    case 'nl_past':
      return { forms: word.dutch_past_forms, canonical: word.dutch_past_forms[0] ?? '' }
    case 'nl_participle':
      return { forms: word.dutch_participle_forms, canonical: word.dutch_participle_forms[0] ?? '' }
    case 'nl_plural':
      return { forms: word.dutch_plural_forms, canonical: word.dutch_plural_forms[0] ?? '' }
    case 'nl_comparatief':
      return { forms: word.comparatief_forms, canonical: word.comparatief_forms[0] ?? '' }
    case 'nl_superlatief':
      return { forms: word.superlatief_forms, canonical: word.superlatief_forms[0] ?? '' }
    case 'en_nl':
      return { forms: [word.dutch, ...word.dutch_alts], canonical: word.dutch }
  }
}

/** The canonical answer shown in feedback for a direction. */
export function canonicalAnswer(word: Word, direction: Direction): string {
  return targetForms(word, direction).canonical
}

/**
 * Normalize a typed answer for comparison:
 * trim → strip edge punctuation → lowercase → accent-fold (é→e) → collapse spaces.
 */
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .replace(/^[.,;:!?"'()]+|[.,;:!?"'()]+$/g, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
}

const ARTICLES = ['de', 'het', 'een']

function stripArticle(normalized: string): string | null {
  const first = normalized.split(' ')[0]
  if (ARTICLES.includes(first) && normalized.includes(' ')) {
    return normalized.slice(first.length + 1)
  }
  return null
}

/**
 * Every accepted normalized answer for a word in the given direction:
 * the canonical answer + its alternatives, each also available article-stripped
 * (so "de boom" ↔ "boom" match regardless of which form is canonical).
 */
export function acceptedAnswers(word: Word, direction: Direction): Set<string> {
  const accepted = new Set<string>()
  for (const candidate of targetForms(word, direction).forms) {
    const normalized = normalizeAnswer(candidate)
    if (!normalized) continue
    accepted.add(normalized)
    const stripped = stripArticle(normalized)
    if (stripped) accepted.add(stripped)
  }
  return accepted
}

/** Check a typed answer against a word in the given direction. */
export function checkAnswer(
  typed: string,
  word: Word,
  direction: Direction,
): CheckResult {
  const canonical = canonicalAnswer(word, direction)
  const normalizedTyped = normalizeAnswer(typed)
  const accepted = acceptedAnswers(word, direction)
  const strippedTyped = stripArticle(normalizedTyped)

  const correct =
    (normalizedTyped !== '' && accepted.has(normalizedTyped)) ||
    (strippedTyped !== null && accepted.has(strippedTyped))

  return { correct, canonical, typed }
}
