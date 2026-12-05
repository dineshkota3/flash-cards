import { useNavigate, useParams } from 'react-router-dom'
import { TabBar } from '../components/TabBar'
import { GRAMMAR_TOPICS } from '../lib/grammatica'

/** Reading notes: one page per grammar section of the A2 writing course. */
export function GrammaticaScreen() {
  const navigate = useNavigate()
  return (
    <>
      <div className="mx-auto flex min-h-0 w-full max-w-[26rem] flex-1 flex-col px-5">
        <header className="pt-safe px-1 pb-2">
          <h1 className="text-[28px] font-bold">Grammatica</h1>
          <p className="mt-0.5 text-[14px] text-iosgray">
            Reading notes for the A2 writing course — {GRAMMAR_TOPICS.length} sections
          </p>
        </header>
        <div className="flex-1 space-y-2 overflow-y-auto pb-4">
          {GRAMMAR_TOPICS.map((topic, i) => (
            <button
              key={topic.id}
              onClick={() => navigate(`/grammar/${topic.id}`)}
              className="pressable flex w-full items-center justify-between rounded-2xl bg-ioscard px-4 py-3.5 text-left shadow-sm ring-1 ring-black/5"
            >
              <div>
                <div className="text-[16px] font-semibold">
                  {i + 1}. {topic.title}
                </div>
                <div className="mt-0.5 line-clamp-1 text-[13px] text-iosgray">{topic.intro}</div>
              </div>
              <span className="ml-2 text-iosgray">›</span>
            </button>
          ))}
        </div>
      </div>
      <TabBar />
    </>
  )
}

export function GrammarTopicScreen() {
  const { topicId } = useParams<{ topicId: string }>()
  const navigate = useNavigate()
  const index = GRAMMAR_TOPICS.findIndex((t) => t.id === topicId)
  const topic = GRAMMAR_TOPICS[index]
  const prev = index > 0 ? GRAMMAR_TOPICS[index - 1] : null
  const next = index >= 0 && index < GRAMMAR_TOPICS.length - 1 ? GRAMMAR_TOPICS[index + 1] : null

  if (!topic) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center text-iosgray">
        Unknown topic.
      </div>
    )
  }

  return (
    <>
      <div className="mx-auto flex min-h-0 w-full max-w-[26rem] flex-1 flex-col px-5">
        <header className="pt-safe flex items-center justify-between px-1 pb-2">
          <button onClick={() => navigate('/grammar')} className="text-[15px] text-iosblue">
            ‹ Grammatica
          </button>
          <span className="text-[13px] text-iosgray">{`${index + 1}/${GRAMMAR_TOPICS.length}`}</span>
        </header>
        <div className="flex-1 overflow-y-auto pb-6">
          <h1 className="text-[24px] font-bold">{topic.title}</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-iosgray">{topic.intro}</p>
          <ul className="mt-4 space-y-2">
            {topic.rules.map((rule, i) => (
              <li key={i} className="flex gap-2 text-[15px] leading-snug">
                <span className="text-iosblue">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-5 text-[13px] font-semibold uppercase tracking-wide text-iosgray">
            Examples
          </h3>
          <ul className="mt-2 space-y-1.5">
            {topic.examples.map((ex, i) => (
              <li key={i} className="rounded-xl bg-ioscard px-3.5 py-2 text-[15px] shadow-sm ring-1 ring-black/5">
                {ex}
              </li>
            ))}
          </ul>
          {topic.table && (
            <>
              <h3 className="mt-5 text-[13px] font-semibold uppercase tracking-wide text-iosgray">Table</h3>
              <div className="mt-2 overflow-x-auto rounded-xl ring-1 ring-black/5">
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr>
                      {topic.table.headers.map((h) => (
                        <th key={h} className="bg-iosgray/10 px-3 py-2 text-left font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topic.table.rows.map((row, i) => (
                      <tr key={i} className="border-t border-black/5">
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className={`px-3 py-2 ${j === 0 ? 'font-medium text-iosgray' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <div className="mt-6 flex items-center justify-between gap-2 border-t border-black/5 pt-4">
            {prev ? (
              <button onClick={() => navigate(`/grammar/${prev.id}`)} className="text-[15px] text-iosblue">
                ‹ {prev.title}
              </button>
            ) : (
              <span />
            )}
            {next ? (
              <button onClick={() => navigate(`/grammar/${next.id}`)} className="text-[15px] text-iosblue">
                {next.title} ›
              </button>
            ) : (
              <span />
            )}
          </div>
        </div>
      </div>
      <TabBar />
    </>
  )
}
