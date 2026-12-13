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

const deckKey = (filter: Filter) => `verbs_deck_v1:${filter}`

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

type BoxId = 'verbs' | 'plural' | 'compsup'

export function VerbsScreen() {
  const { words } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  const [openBox, setOpenBox] = useState<BoxId | null>('verbs')
  // Shuffle-bag: each cycle deals every verb of the pool exactly once, so no
  // verb shows more often than another; on exhaustion the deck reshuffles.
  // The bag persists in localStorage so the cycle survives reloads and
  // visits — 10 verbs today, the cycle continues with unseen ones later.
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

  const pluralRows = useMemo(
    () =>
      words
        .filter((w) => (w.dutch_plural_forms ?? []).length > 0)
        .sort((a, b) => a.dutch.localeCompare(b.dutch)),
    [words],
  )
  const compRows = useMemo(
    () =>
      words
        .filter((w) => (w.comparatief_forms ?? []).length > 0)
        .sort((a, b) => a.dutch.localeCompare(b.dutch)),
    [words],
  )

  // Restore the saved bag for this filter; deal a fresh deck when none exists
  // or the saved one no longer matches the verb pool.
  useEffect(() => {
    if (verbs.length === 0) {
      setCurrent(null)
      setDeck([])
      return
    }
    const key = deckKey(filter)
    const byId = new Map(verbs.map((v) => [v.id, v]))
    try {
      const raw = localStorage.getItem(key)
      if (raw) {
        const { currentId, deckIds } = JSON.parse(raw) as { currentId: number | null; deckIds: number[] }
        const current = currentId != null ? (byId.get(currentId) ?? null) : null
        const deck = deckIds.map((id) => byId.get(id)).filter((w): w is Word => !!w)
        if (current || deck.length > 0) {
          setCurrent(current ?? deck[0] ?? null)
          setDeck(current ? deck : deck.slice(1))
          return
        }
      }
    } catch {
      // corrupt storage: fall through to a fresh shuffle
    }
    const dealt = shuffle(verbs)
    setCurrent(dealt[0] ?? null)
    setDeck(dealt.slice(1))
  }, [verbs, filter])

  // Persist after every change so the cycle continues across visits.
  useEffect(() => {
    if (verbs.length === 0) return
    try {
      localStorage.setItem(
        deckKey(filter),
        JSON.stringify({ currentId: current?.id ?? null, deckIds: deck.map((w) => w.id) }),
      )
    } catch {
      // storage unavailable: in-memory bag still works for this visit
    }
  }, [verbs.length, current, deck, filter])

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
      <Screen title="All forms">
        {/* Box 1 — Verbs (random flashcard, as before) */}
        <section className="mt-4 rounded-3xl bg-ioscard p-4 shadow-sm ring-1 ring-black/5">
          <button
            onClick={() => setOpenBox(openBox === 'verbs' ? null : 'verbs')}
            className="flex w-full items-center justify-between"
          >
            <span className="text-[17px] font-semibold">Verbs</span>
            <span className="text-iosgray">{openBox === 'verbs' ? '▾' : '▸'}</span>
          </button>
          {openBox === 'verbs' && (
            <div className="mt-4">
              <div className="flex gap-1.5">
                {FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium ${
                      filter === f.value ? 'bg-iosblue text-white' : 'bg-iosbg text-iosgray ring-1 ring-black/5'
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
            </div>
          )}
        </section>

        {/* Box 2 — Plural table */}
        <section className="mt-3 rounded-3xl bg-ioscard shadow-sm ring-1 ring-black/5">
          <button
            onClick={() => setOpenBox(openBox === 'plural' ? null : 'plural')}
            className="flex w-full items-center justify-between px-4 py-4"
          >
            <span className="text-[17px] font-semibold">Plural</span>
            <span className="text-[13px] text-iosgray">{pluralRows.length} words</span>
          </button>
          {openBox === 'plural' && (
            <div className="max-h-96 overflow-y-auto px-4 pb-4">
              <table className="w-full border-collapse text-[14px]">
                <thead className="sticky top-0 bg-white">
                  <tr>
                    <th className="px-2 py-2 text-left font-semibold">Singular</th>
                    <th className="px-2 py-2 text-left font-semibold">English</th>
                    <th className="px-2 py-2 text-left font-semibold">Plural</th>
                  </tr>
                </thead>
                <tbody>
                  {pluralRows.map((w) => (
                    <tr key={w.id} className="border-t border-black/5">
                      <td className="px-2 py-1.5 font-medium">{w.dutch}</td>
                      <td className="px-2 py-1.5 text-iosgray">{w.english}</td>
                      <td className="px-2 py-1.5">{(w.dutch_plural_forms ?? []).join(' / ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Box 3 — Comparative · Superlative table */}
        <section className="mt-3 rounded-3xl bg-ioscard shadow-sm ring-1 ring-black/5">
          <button
            onClick={() => setOpenBox(openBox === 'compsup' ? null : 'compsup')}
            className="flex w-full items-center justify-between px-4 py-4"
          >
            <span className="text-[17px] font-semibold">Comparative · Superlative</span>
            <span className="text-[13px] text-iosgray">{compRows.length} adjectives</span>
          </button>
          {openBox === 'compsup' && (
            <div className="max-h-96 overflow-y-auto px-4 pb-4">
              <table className="w-full border-collapse text-[14px]">
                <thead className="sticky top-0 bg-white">
                  <tr>
                    <th className="px-2 py-2 text-left font-semibold">Adjective</th>
                    <th className="px-2 py-2 text-left font-semibold">English</th>
                    <th className="px-2 py-2 text-left font-semibold">Comp.</th>
                    <th className="px-2 py-2 text-left font-semibold">Sup.</th>
                  </tr>
                </thead>
                <tbody>
                  {compRows.map((w) => (
                    <tr key={w.id} className="border-t border-black/5">
                      <td className="px-2 py-1.5 font-medium">{w.dutch}</td>
                      <td className="px-2 py-1.5 text-iosgray">{w.english}</td>
                      <td className="px-2 py-1.5">{(w.comparatief_forms ?? []).join(' / ')}</td>
                      <td className="px-2 py-1.5">{(w.superlatief_forms ?? []).join(' / ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </Screen>
      <TabBar />
    </>
  )
}
