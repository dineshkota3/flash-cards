import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { Screen } from '../components/Screen'
import { TabBar } from '../components/TabBar'
import { PrimaryButton } from '../components/PrimaryButton'
import { shuffle } from '../lib/scheduler'
import { wordsForDirection, type VerbGroup } from '../lib/directions'
import type { Word } from '../lib/types'

type Filter = 'all' | VerbGroup

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'normal', label: 'Normal' },
  { value: 'separable', label: 'Separable' },
]

function ConjugationCard({ word }: { word: Word }) {
  const [ik, jij, hij, wij] = word.dutch_present_forms
  const [pastSg, ...pastPl] = word.dutch_past_forms
  const participle = word.dutch_participle_forms[0]
  const aux = word.dutch_auxiliary === 'zijn' ? 'is' : 'heeft'
  return (
    <section className="rounded-3xl bg-ioscard p-5 shadow-sm ring-1 ring-black/5">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-[20px] font-semibold">{word.dutch}</h2>
        <span className="text-[14px] text-iosgray">{word.english}</span>
      </div>
      <dl className="mt-3 space-y-2 text-[15px]">
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Present</dt>
          <dd>
            ik {ik} · jij {jij} · hij {hij} · wij {wij}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Past</dt>
          <dd>
            ik {pastSg} · jij {pastSg} · hij {pastSg} · wij {pastPl}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Participle</dt>
          <dd>{participle}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Perfectum</dt>
          <dd>
            {aux} {participle}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[92px] shrink-0 text-iosgray">Future</dt>
          <dd>
            ik zal {word.dutch} · jij zult {word.dutch} · hij zal {word.dutch} · wij zullen {word.dutch}
          </dd>
        </div>
      </dl>
    </section>
  )
}

export function VerbsScreen() {
  const { words } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  // Shuffle-bag: each cycle deals every verb of the pool exactly once, so no
  // verb shows more often than another; on exhaustion the deck reshuffles.
  const [deck, setDeck] = useState<Word[]>([])
  const [current, setCurrent] = useState<Word | null>(null)

  const verbs = useMemo(() => {
    // Dedupe by dutch: beginnen/bellen exist as two deck cards but are one verb.
    const seen = new Set<string>()
    return wordsForDirection(words, 'nl_past', filter === 'all' ? undefined : filter).filter((v) => {
      if (v.dutch_present_forms.length === 0 || seen.has(v.dutch.toLowerCase())) return false
      seen.add(v.dutch.toLowerCase())
      return true
    })
  }, [words, filter])

  // New pool (mount, filter change, words refetch): deal a fresh deck.
  useEffect(() => {
    if (verbs.length === 0) {
      setCurrent(null)
      setDeck([])
      return
    }
    const dealt = shuffle(verbs)
    setCurrent(dealt[0] ?? null)
    setDeck(dealt.slice(1))
  }, [verbs])

  function nextVerb() {
    if (deck.length > 0) {
      setCurrent(deck[0] ?? null)
      setDeck(deck.slice(1))
      return
    }
    // Deck exhausted: reshuffle; avoid showing the same verb twice in a row.
    const dealt = shuffle(verbs)
    const next = dealt[0]?.id === current?.id ? dealt[1] : dealt[0]
    setCurrent(next ?? null)
    setDeck(dealt.filter((w) => w.id !== next?.id))
  }

  const drawn = verbs.length - deck.length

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
                {drawn} of {verbs.length} verbs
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
