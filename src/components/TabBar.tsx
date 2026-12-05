import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Home' },
  { to: '/verbs', label: 'Verbs' },
  { to: '/grammar', label: 'Grammar' },
  { to: '/review', label: 'Pile' },
  { to: '/stats', label: 'Stats' },
]

/**
 * In-flow bottom bar (not fixed): screens are h-full flex columns, so the bar
 * reserves its own height and content can never scroll behind it — regardless
 * of safe-area insets or mobile viewport quirks.
 */
export function TabBar() {
  return (
    <nav className="border-t border-black/5 bg-white pb-safe">
      <div className="mx-auto flex w-full max-w-[26rem]">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) =>
              `flex-1 py-2 text-center text-[12px] font-medium ${
                isActive ? 'text-iosblue' : 'text-iosgray'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
