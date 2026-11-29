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
  dutch_present_forms: ['werk', 'werkt', 'werkt', 'werken'], dutch_auxiliary: 'hebben',
}
const separableVerb: Word = {
  id: 2, english: 'to take along', dutch: 'meenemen', category: 'separable_verb',
  english_alts: [], dutch_alts: [],
  dutch_past_forms: ['nam mee', 'namen mee'], dutch_participle_forms: ['meegenomen'],
  dutch_present_forms: ['neem mee', 'neemt mee', 'neemt mee', 'nemen mee'], dutch_auxiliary: 'hebben',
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
  beforeEach(() => vi.spyOn(Math, 'random').mockReturnValue(0))
  afterEach(() => vi.restoreAllMocks())

  it('shows one random verb card with its forms, not the whole list', () => {
    renderVerbs() // random=0 → first verb in the pool
    expect(screen.getByText('werken')).toBeInTheDocument()
    expect(screen.getByText('ik werk · jij werkt · hij werkt · wij werken')).toBeInTheDocument()
    expect(screen.getByText('ik werkte · jij werkte · hij werkte · wij werkten')).toBeInTheDocument()
    expect(screen.getByText('ik heb gewerkt · jij hebt gewerkt · hij heeft gewerkt · wij hebben gewerkt')).toBeInTheDocument()
    expect(screen.getByText('ik zal werken · jij zult werken · hij zal werken · wij zullen werken')).toBeInTheDocument()
    expect(screen.queryByText('meenemen')).not.toBeInTheDocument()
    expect(screen.getByText('1 of 2 verbs')).toBeInTheDocument()
  })

  it('next verb draws a different one from the pool', async () => {
    const user = userEvent.setup()
    renderVerbs() // random=0 → werken
    await user.click(screen.getByRole('button', { name: 'Next verb →' })) // pool minus werken, random=0 → meenemen
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.getByText('meegenomen')).toBeInTheDocument()
    expect(screen.getByText('ik neem mee · jij neemt mee · hij neemt mee · wij nemen mee')).toBeInTheDocument()
    expect(screen.getByText('ik heb meegenomen · jij hebt meegenomen · hij heeft meegenomen · wij hebben meegenomen')).toBeInTheDocument()
    expect(screen.queryByText('werken')).not.toBeInTheDocument()
    expect(screen.getByText('2 of 2 verbs')).toBeInTheDocument()
  })

  it('the separable filter scopes the random draw', async () => {
    const user = userEvent.setup()
    renderVerbs() // current = werken (normal)
    await user.click(screen.getByRole('button', { name: 'Separable' })) // werken leaves the pool → redraw from separables
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.queryByText('werken')).not.toBeInTheDocument()
    expect(screen.getByText('1 of 1 verbs')).toBeInTheDocument()
  })
})
