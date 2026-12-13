import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { VerbsScreen } from '../screens/VerbsScreen'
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
  dutch_plural_forms: [], comparatief_forms: [], superlatief_forms: [], dutch_auxiliary: 'hebben',
}
const separableVerb: Word = {
  id: 2, english: 'to take along', dutch: 'meenemen', category: 'separable_verb',
  english_alts: [], dutch_alts: [],
  dutch_past_forms: ['nam mee', 'namen mee'], dutch_participle_forms: ['meegenomen'],
  dutch_present_forms: ['neem mee', 'neemt mee', 'neemt mee', 'nemen mee'],
  dutch_plural_forms: [], comparatief_forms: [], superlatief_forms: [], dutch_auxiliary: 'hebben',
}

function renderVerbs() {
  mockedUseApp.mockReturnValue({ words: [normalVerb, separableVerb] } as unknown as AppContextValue)
  return render(
    <MemoryRouter initialEntries={['/verbs']}>
      <VerbsScreen />
    </MemoryRouter>,
  )
}

describe('VerbsScreen random flashcards', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(Math, 'random').mockReturnValue(0)
  })
  afterEach(() => vi.restoreAllMocks())

  it('shows one random verb card with its forms, not the whole list', () => {
    renderVerbs() // shuffle with random=0 deals meenemen first
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.queryByText('werken')).not.toBeInTheDocument()
    expect(screen.getByText('heeft meegenomen')).toBeInTheDocument()
    expect(screen.getByText('1 of 2 verbs')).toBeInTheDocument()
  })

  it('deals every verb exactly once before reshuffling (uniform frequency)', async () => {
    const user = userEvent.setup()
    renderVerbs() // first deal: meenemen
    await user.click(screen.getByRole('button', { name: 'Next verb →' })) // deck's remaining card: werken
    expect(screen.getByText('werken')).toBeInTheDocument()
    expect(screen.queryByText('meenemen')).not.toBeInTheDocument()
    expect(screen.getByText('2 of 2 verbs')).toBeInTheDocument()
  })

  it('continues the cycle across visits (persisted bag)', async () => {
    const user = userEvent.setup()
    const first = renderVerbs() // meenemen dealt, deck = [werken]
    expect(screen.getByText('1 of 2 verbs')).toBeInTheDocument()
    first.unmount()
    // second visit: the bag is restored, no fresh shuffle, cycle continues
    renderVerbs()
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.getByText('1 of 2 verbs')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next verb →' }))
    expect(screen.getByText('werken')).toBeInTheDocument()
    expect(screen.getByText('2 of 2 verbs')).toBeInTheDocument()
  })

  it('the separable filter scopes the deck', async () => {
    const user = userEvent.setup()
    renderVerbs()
    await user.click(screen.getByRole('button', { name: 'Separable' })) // pool = meenemen only
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.getByText('1 of 1 verbs')).toBeInTheDocument()
  })
})
