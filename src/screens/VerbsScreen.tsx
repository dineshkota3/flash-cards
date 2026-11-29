import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { Screen } from '../components/Screen'
import { TabBar } from '../components/TabBar'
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

export function VerbsScreen() {
  const { words } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const verbs = useMemo(
    () =>
      wordsForDirection(words, 'nl_past', filter === 'all' ? undefined : filter).filter(
        // Defensive: skip any word missing curated present forms (e.g. a stale cache).
        (v) => v.dutch_present_forms.length > 0,
      ),
    [words, filter],
  )
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return verbs
    return verbs.filter(
      (v) => v.dutch.toLowerCase().includes(q) || v.english.toLowerCase().includes(q),
    )
  }, [verbs, search])

  return (
    <>
      <Screen title="Verb forms">
        <div className="mt-3 space-y-2">
          <div className="flex gap-1.5">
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
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search a verb…"
            aria-label="Search verbs"
            className="w-full rounded-2xl border-0 bg-white px-4 py-3 text-[15px] shadow-sm outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-iosblue"
          />
        </div>
        <div className="mt-3 space-y-3 pb-4">
          {filtered.map((v) => (
            <ConjugationCard key={v.id} word={v} />
          ))}
          {filtered.length === 0 && (
            <p className="mt-8 text-center text-[15px] text-iosgray">No verbs match.</p>
          )}
        </div>
      </Screen>
      <TabBar />
    </>
  )
}
