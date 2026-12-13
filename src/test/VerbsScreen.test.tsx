import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import {
  CompSupTableScreen,
  PluralTableScreen,
  VerbFlashcardsScreen,
  VerbsScreen,
} from '../screens/VerbsScreen'
import { useApp } from '../context/AppContext'
import type { AppContextValue } from '../context/AppContext'
import type { Word } from '../lib/types'

vi.mock('../context/AppContext', () => ({
  useApp: vi.fn(),
}))
const mockedUseApp = vi.mocked(useApp)

const normalVerb: Word = {
  id: 1, english: 'to work', dutch: 'werken', category: 'easy',
  english_alts: [], dutch_alts: [],
  dutch_past_forms: ['werkte', 'werkten'], dutch_participle_forms: ['gewerkt'],
  dutch_present_forms: ['werk', 'werkt', 'werkt', 'werken'],
  dutch_plural_forms: ['werken'], comparatief_forms: [], superlatief_forms: [], dutch_auxiliary: 'hebben',
}
const separableVerb: Word = {
  id: 2, english: 'to take along', dutch: 'meenemen', category: 'separable_verb',
  english_alts: [], dutch_alts: [],
  dutch_past_forms: ['nam mee', 'namen mee'], dutch_participle_forms: ['meegenomen'],
  dutch_present_forms: ['neem mee', 'neemt mee', 'neemt mee', 'nemen mee'],
  dutch_plural_forms: [], comparatief_forms: [], superlatief_forms: [], dutch_auxiliary: 'hebben',
}
const adjective: Word = {
  id: 3, english: 'big', dutch: 'groot', category: 'adjective',
  english_alts: [], dutch_alts: [],
  dutch_past_forms: [], dutch_participle_forms: [], dutch_present_forms: [],
  dutch_plural_forms: [], comparatief_forms: ['groter'], superlatief_forms: ['grootst'],
  dutch_auxiliary: 'hebben',
}

function mockApp() {
  mockedUseApp.mockReturnValue({ words: [normalVerb, separableVerb, adjective] } as unknown as AppContextValue)
}

function renderAt(route: string) {
  mockApp()
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/verbs" element={<VerbsScreen />} />
        <Route path="/verbs/flashcards" element={<VerbFlashcardsScreen />} />
        <Route path="/verbs/plural" element={<PluralTableScreen />} />
        <Route path="/verbs/compsup" element={<CompSupTableScreen />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('VerbsScreen index', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(Math, 'random').mockReturnValue(0)
  })
  afterEach(() => vi.restoreAllMocks())

  it('shows the three boxes with live counts', () => {
    renderAt('/verbs')
    expect(screen.getByText('Verbs')).toBeInTheDocument()
    expect(screen.getByText('1 words')).toBeInTheDocument()
    expect(screen.getByText('1 adjectives')).toBeInTheDocument()
  })
})

describe('VerbFlashcardsScreen random flashcards', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(Math, 'random').mockReturnValue(0)
  })
  afterEach(() => vi.restoreAllMocks())

  it('shows one random verb card with its forms, not the whole list', () => {
    renderAt('/verbs/flashcards') // shuffle with random=0 deals meenemen first
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.queryByText('werken')).not.toBeInTheDocument()
    expect(screen.getByText('heeft meegenomen')).toBeInTheDocument()
    expect(screen.getByText('1 of 2 verbs')).toBeInTheDocument()
  })

  it('deals every verb exactly once before reshuffling (uniform frequency)', async () => {
    const user = userEvent.setup()
    renderAt('/verbs/flashcards') // first deal: meenemen
    await user.click(screen.getByRole('button', { name: 'Next verb →' })) // deck's remaining card: werken
    expect(screen.getByText('werken')).toBeInTheDocument()
    expect(screen.queryByText('meenemen')).not.toBeInTheDocument()
    expect(screen.getByText('2 of 2 verbs')).toBeInTheDocument()
  })

  it('continues the cycle across visits (persisted bag)', async () => {
    const user = userEvent.setup()
    const first = renderAt('/verbs/flashcards') // meenemen dealt, deck = [werken]
    expect(screen.getByText('1 of 2 verbs')).toBeInTheDocument()
    first.unmount()
    // second visit: the bag is restored, no fresh shuffle, cycle continues
    renderAt('/verbs/flashcards')
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.getByText('1 of 2 verbs')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next verb →' }))
    expect(screen.getByText('werken')).toBeInTheDocument()
    expect(screen.getByText('2 of 2 verbs')).toBeInTheDocument()
  })

  it('the separable filter scopes the deck', async () => {
    const user = userEvent.setup()
    renderAt('/verbs/flashcards')
    await user.click(screen.getByRole('button', { name: 'Separable' })) // pool = meenemen only
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.getByText('1 of 1 verbs')).toBeInTheDocument()
  })
})

describe('plural and comp/sup table screens', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(Math, 'random').mockReturnValue(0)
  })
  afterEach(() => vi.restoreAllMocks())

  it('plural table lists singular, english and plural', () => {
    renderAt('/verbs/plural')
    expect(screen.getByRole('heading', { name: 'Plural' })).toBeInTheDocument()
    expect(screen.getAllByText('werken').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('to work')).toBeInTheDocument()
  })

  it('comp/sup table lists the adjective with its forms', () => {
    renderAt('/verbs/compsup')
    expect(screen.getByRole('heading', { name: 'Comparative · Superlative' })).toBeInTheDocument()
    expect(screen.getByText('groot')).toBeInTheDocument()
    expect(screen.getByText('groter')).toBeInTheDocument()
    expect(screen.getByText('grootst')).toBeInTheDocument()
  })
})
