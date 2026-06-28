import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon },
  { to: '/clients', label: 'Clients', icon: ClientsIcon },
  { to: '/automation', label: 'Automation', icon: AutomationIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
]

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-60 flex-col border-r border-zinc-200 bg-white">
      {/* Wordmark */}
      <div className="flex items-center gap-2 px-6 py-7">
        <div className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
        <span className="text-sm font-semibold tracking-tight text-zinc-900">
          Internal CRM
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              [
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                isActive
                  ? 'bg-indigo-50 font-medium text-indigo-600'
                  : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={[
                    'h-[18px] w-[18px] shrink-0',
                    isActive ? 'text-indigo-600' : 'text-zinc-400 group-hover:text-zinc-600',
                  ].join(' ')}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Profile footer */}
      <div className="flex items-center gap-3 border-t border-zinc-100 px-6 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-xs font-medium text-zinc-600">
          DA
        </div>
        <div className="leading-tight">
          <p className="text-sm font-medium text-zinc-900">Dimas Aji</p>
          <p className="text-xs text-zinc-400">Admin</p>
        </div>
      </div>
    </aside>
  )
}

/* --- Inline icons (tanpa dependency tambahan) --- */

function DashboardIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="3" width="7" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function ClientsIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15.5 14.2c2.7.3 4.8 2.6 4.8 5.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function AutomationIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 12h4l2-5 4 10 2-5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SettingsIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M19.4 13.5a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V20a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.98 18.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09c.71 0 1.32-.42 1.56-1.03a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06c.5.5 1.24.65 1.87.34A1.7 1.7 0 0 0 10 4.09V4a2 2 0 1 1 4 0v.09c0 .71.42 1.32 1.03 1.56.63.31 1.37.16 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06c-.5.5-.65 1.24-.34 1.87.24.61.85 1.03 1.56 1.03H21a2 2 0 1 1 0 4h-.09c-.71 0-1.32.42-1.56 1.03Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
