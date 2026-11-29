import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { Screen } from '../components/Screen'
import { TabBar } from '../components/TabBar'
import { PrimaryButton } from '../components/PrimaryButton'
import { wordsForDirection, type VerbGroup } from '../lib/directions'
import type { Word } from '../lib/types'

type Filter = 'all' | VerbGroup

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'normal', label: 'Normal' },
  { value: 'separable', label: 'Separable' },
]

const PERSONS = ['ik', 'jij', 'hij', 'wij'] as const
// Auxiliary conjugations for the perfectum (hebben/zijn) and future (zullen).
const AUX_CONJ: Record<string, string[]> = {
  hebben: ['heb', 'hebt', 'heeft', 'hebben'],
  zijn: ['ben', 'bent', 'is', 'zijn'],
}
const FUTURE_CONJ = ['zal', 'zult', 'zal', 'zullen']
const joinExamples = (examples: string[]) => examples.join(' · ')

function ConjugationCard({ word }: { word: Word }) {
  const present = word.dutch_present_forms
  const pastSg = word.dutch_past_forms[0]
  const pastPl = word.dutch_past_forms[1] ?? pastSg
  const participle = word.dutch_participle_forms[0]
  const auxConj = AUX_CONJ[word.dutch_auxiliary] ?? AUX_CONJ.hebben!
  return (
    <section className="rounded-3xl bg-ioscard p-5 shadow-sm ring-1 ring-black/5">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-[20px] font-semibold">{word.dutch}</h2>
        <span className="text-[14px] text-iosgray">{word.english}</span>
      </div>
      <dl className="mt-3 space-y-2 text-[15px]">
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Present</dt>
          <dd>{joinExamples(PERSONS.map((p, i) => `${p} ${present[i] ?? ''}`))}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Past</dt>
          <dd>{joinExamples([`${PERSONS[0]} ${pastSg}`, `${PERSONS[1]} ${pastSg}`, `${PERSONS[2]} ${pastSg}`, `${PERSONS[3]} ${pastPl}`])}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Participle</dt>
          <dd>{participle}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Perfectum</dt>
          <dd>{joinExamples(PERSONS.map((p, i) => `${p} ${auxConj[i]} ${participle}`))}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Future</dt>
          <dd>{joinExamples(PERSONS.map((p, i) => `${p} ${FUTURE_CONJ[i]} ${word.dutch}`))}</dd>
        </div>
      </dl>
    </section>
  )
}

const pickRandom = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)]

export function VerbsScreen() {
  const { words } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  const [currentId, setCurrentId] = useState<number | null>(null)

  const verbs = useMemo(() => {
    // Dedupe by dutch: beginnen/bellen exist as two deck cards but are one verb.
    const seen = new Set<string>()
    return wordsForDirection(words, 'nl_past', filter === 'all' ? undefined : filter).filter((v) => {
      if (v.dutch_present_forms.length === 0 || seen.has(v.dutch.toLowerCase())) return false
      seen.add(v.dutch.toLowerCase())
      return true
    })
  }, [words, filter])
  const current = useMemo(() => verbs.find((v) => v.id === currentId), [verbs, currentId])

  // Draw when the pool first fills or the current verb left it (filter change).
  useEffect(() => {
    if (verbs.length > 0 && !verbs.some((v) => v.id === currentId)) {
      setCurrentId(pickRandom(verbs).id)
    }
  }, [verbs, currentId])

  function nextVerb() {
    const pool = verbs.filter((v) => v.id !== currentId)
    if (pool.length > 0) setCurrentId(pickRandom(pool).id)
  }

  return (
    <>
      <Screen title="Verb forms">
        <div className="mt-3 flex gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium ${
                filter === f.value ? 'bg-iosblue text-white' : 'bg-ioscard text-iosgray ring-1 ring-black/5'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-4">
          {current ? (
            <>
              <ConjugationCard word={current} />
              <p className="text-center text-[13px] text-iosgray">
                {verbs.findIndex((v) => v.id === current.id) + 1} of {verbs.length} verbs
              </p>
              <PrimaryButton onClick={nextVerb} disabled={verbs.length <= 1}>
                Next verb →
              </PrimaryButton>
            </>
          ) : (
            <p className="mt-8 text-center text-[15px] text-iosgray">
              {verbs.length === 0 ? 'No verbs match this filter.' : 'Shuffling the deck…'}
            </p>
          )}
        </div>
      </Screen>
      <TabBar />
    </>
  )
}
