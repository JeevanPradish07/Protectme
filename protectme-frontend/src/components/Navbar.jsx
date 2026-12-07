import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Shield, Rss, FilePlus, ClipboardList, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = [
  { to: '/feed',       label: 'Feed',          Icon: Rss },
  { to: '/submit',     label: 'Submit Report', Icon: FilePlus },
  { to: '/my-reports', label: 'My Reports',    Icon: ClipboardList },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    [
      'flex items-center gap-1.5 text-sm font-medium px-1 py-0.5 transition-colors relative',
      isActive
        ? 'text-gold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold after:rounded-full'
        : 'text-muted hover:text-white',
    ].join(' ')

  return (
    <nav className="sticky top-0 z-50 bg-ink/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-6">
        {/* Logo */}
        <Link to="/feed" className="flex items-center gap-2 shrink-0 group">
          <div className="w-7 h-7 rounded-md bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
            <Shield size={14} className="text-gold" />
          </div>
          <span className="text-white font-bold text-base tracking-tight">
            Protect<span className="text-gold">Me</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-7 mx-auto pb-0.5">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3 shrink-0 ml-auto">
          {/* User chip */}
          <div className="flex items-center gap-2 bg-surface border border-line rounded-lg px-3 py-1.5">
            <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center">
              <span className="text-gold text-xs font-bold leading-none">
                {user?.name?.[0]?.toUpperCase() ?? '?'}
              </span>
            </div>
            <span className="text-white text-xs font-medium max-w-[120px] truncate">
              {user?.name}
            </span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 border border-line text-muted text-sm rounded-lg px-3 py-1.5 hover:border-danger/50 hover:text-danger transition-colors"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden ml-auto text-muted hover:text-white p-1"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-surface px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-gold/10 text-gold' : 'text-muted hover:text-white hover:bg-panel'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
          <div className="border-t border-line mt-2 pt-2 flex items-center justify-between">
            <span className="text-muted text-xs">{user?.name}</span>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-danger text-sm"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
