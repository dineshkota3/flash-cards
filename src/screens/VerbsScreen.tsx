import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
            {pastSg}
            {pastPl.length > 0 && pastPl[0] !== pastSg && ` · ${pastPl.join(' · ')}`}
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
            ik zal {word.dutch} · wij zullen {word.dutch}
          </dd>
        </div>
      </dl>
    </section>
  )
}

/** Random conjugation flashcards (All index → Verbs box). */
export function VerbFlashcardsScreen() {
  const { words } = useApp()
  const navigate = useNavigate()
  const [filter, setFilter] = useState<Filter>('all')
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
      <div className="mx-auto flex min-h-0 w-full max-w-[26rem] flex-1 flex-col px-5">
        <header className="pt-safe px-1 pb-2">
          <button onClick={() => navigate('/verbs')} className="text-[15px] text-iosblue">
            ‹ All
          </button>
        </header>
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
        <div className="mt-4 flex-1 space-y-4 overflow-y-auto pb-6">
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
      <TabBar />
    </>
  )
}

/** Index: three boxes navigating into the verb, plural and comp/sup pages. */
export function VerbsScreen() {
  const navigate = useNavigate()
  const { words } = useApp()
  const boxes = [
    { to: '/verbs/flashcards', title: 'Verbs', subtitle: 'Random conjugation flashcards' },
    {
      to: '/verbs/plural',
      title: 'Plural',
      subtitle: `${words.filter((w) => (w.dutch_plural_forms ?? []).length > 0).length} words`,
    },
    {
      to: '/verbs/compsup',
      title: 'Comparative · Superlative',
      subtitle: `${words.filter((w) => (w.comparatief_forms ?? []).length > 0).length} adjectives`,
    },
  ]
  return (
    <>
      <Screen title="All forms">
        <div className="mt-3 space-y-3">
          {boxes.map((b) => (
            <button
              key={b.to}
              onClick={() => navigate(b.to)}
              className="pressable flex w-full items-center justify-between rounded-3xl bg-ioscard px-4 py-4 text-left shadow-sm ring-1 ring-black/5"
            >
              <div>
                <div className="text-[17px] font-semibold">{b.title}</div>
                <div className="mt-0.5 text-[13px] text-iosgray">{b.subtitle}</div>
              </div>
              <span className="text-iosgray">›</span>
            </button>
          ))}
        </div>
      </Screen>
      <TabBar />
    </>
  )
}

const th = 'px-2 py-2 text-left font-semibold'
const td = 'px-2 py-1.5 align-top break-words'

function TableScreen({
  title,
  headers,
  children,
}: {
  title: string
  headers: string[]
  children: React.ReactNode
}) {
  const navigate = useNavigate()
  return (
    <>
      <div className="mx-auto flex min-h-0 w-full max-w-[26rem] flex-1 flex-col px-5">
        <header className="pt-safe px-1 pb-2">
          <button onClick={() => navigate('/verbs')} className="text-[15px] text-iosblue">
            ‹ All
          </button>
        </header>
        <div className="flex-1 overflow-y-auto pb-6">
          <h1 className="text-[24px] font-bold">{title}</h1>
          <table className="mt-3 w-full table-fixed border-collapse text-[14px]">
            <thead className="sticky top-0 bg-iosbg">
              <tr>
                {headers.map((h) => (
                  <th key={h} className={`${th} border-b border-black/10`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{children}</tbody>
          </table>
        </div>
      </div>
      <TabBar />
    </>
  )
}

function NounRows({ words }: { words: Word[] }) {
  const nouns = useMemo(
    () =>
      words
        .filter((w) => (w.dutch_plural_forms ?? []).length > 0)
        .sort((a, b) => a.dutch.localeCompare(b.dutch)),
    [words],
  )
  return (
    <>
      {nouns.map((w) => (
        <tr key={w.id} className="border-b border-black/5">
          <td className={`${td} font-medium`}>{w.dutch}</td>
          <td className={`${td} break-words text-iosgray`}>{w.english}</td>
          <td className={td}>{(w.dutch_plural_forms ?? []).join(' / ')}</td>
        </tr>
      ))}
    </>
  )
}

export function PluralTableScreen() {
  const { words } = useApp()
  return (
    <TableScreen title="Plural" headers={['Singular', 'English', 'Plural']}>
      <NounRows words={words} />
    </TableScreen>
  )
}

function AdjectiveRows({ words }: { words: Word[] }) {
  const adjectives = useMemo(
    () =>
      words
        .filter((w) => (w.comparatief_forms ?? []).length > 0)
        .sort((a, b) => a.dutch.localeCompare(b.dutch)),
    [words],
  )
  return (
    <>
      {adjectives.map((w) => (
        <tr key={w.id} className="border-b border-black/5">
          <td className={`${td} font-medium`}>{w.dutch}</td>
          <td className={`${td} break-words text-iosgray`}>{w.english}</td>
          <td className={td}>{(w.comparatief_forms ?? []).join(' / ')}</td>
          <td className={td}>{(w.superlatief_forms ?? []).join(' / ')}</td>
        </tr>
      ))}
    </>
  )
}

export function CompSupTableScreen() {
  const { words } = useApp()
  return (
    <TableScreen title="Comparative · Superlative" headers={['Adjective', 'English', 'Comparative', 'Superlative']}>
      <AdjectiveRows words={words} />
    </TableScreen>
  )
}
