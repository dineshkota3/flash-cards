import { describe, it, expect, vi } from 'vitest'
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

describe('VerbsScreen', () => {
  it('shows each verb with its forms', () => {
    renderVerbs()
    expect(screen.getByText('werken')).toBeInTheDocument()
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.getByText('ik werk · jij werkt · hij werkt · wij werken')).toBeInTheDocument()
    expect(screen.getByText('heeft gewerkt')).toBeInTheDocument()
    expect(screen.getByText('ik zal meenemen · wij zullen meenemen')).toBeInTheDocument()
  })

  it('the separable filter hides normal verbs', async () => {
    const user = userEvent.setup()
    renderVerbs()
    await user.click(screen.getByRole('button', { name: 'Separable' }))
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.queryByText('werken')).not.toBeInTheDocument()
  })

  it('searches by dutch or english', async () => {
    const user = userEvent.setup()
    renderVerbs()
    await user.type(screen.getByLabelText('Search verbs'), 'take along')
    expect(screen.getByText('meenemen')).toBeInTheDocument()
    expect(screen.queryByText('werken')).not.toBeInTheDocument()
  })
})
