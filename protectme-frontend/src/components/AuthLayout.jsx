import { Link } from 'react-router-dom'

/* ── Globe video ────────────────────────────────────────────────────────── */
function GlobeVideo() {
  return (
    <video
      src="/globe.mp4"
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    />
  )
}

/* ── Layout ─────────────────────────────────────────────────────────────── */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex">
      {/* ── Left: form ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-10 relative z-10">
        {/* Subtle radial glow behind card */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 40% 50%, rgba(245,166,35,0.05) 0%, transparent 70%)' }}
        />

        <div className="w-full max-w-md relative">
          {/* Logo */}
          <Link to="/login" className="flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center">
              <img
                src="/logo.png"
                alt=""
                className="w-5 h-5 object-contain"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
              <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="text-gold font-bold text-xl tracking-tight">ProtectMe</span>
          </Link>

          {/* Card */}
          <div className="bg-panel border border-line rounded-2xl p-8 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
            <h1 className="text-2xl font-bold text-white mb-1">{title}</h1>
            <p className="text-muted text-sm mb-7">{subtitle}</p>
            {children}
            {footer && (
              <p className="text-sm text-muted text-center mt-6">{footer}</p>
            )}
          </div>
        </div>
      </div>

      {/* ── Right: animated panel ── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden border-l border-line bg-surface items-center justify-center">
        <GlobeVideo />
        {/* Overlay gradient */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,166,35,0.08) 0%, transparent 65%)' }}
        />
        {/* Text overlay */}
        <div className="relative z-10 text-center px-14 max-w-md">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 rounded-full px-4 py-1.5 text-gold text-xs font-semibold tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            COMMUNITY THREAT INTELLIGENCE
          </div>
          <h2 className="text-4xl font-bold leading-tight text-white mb-4">
            Stay Alert.<br />
            <span className="text-gold">Stay Protected.</span>
          </h2>
          <p className="text-muted text-sm leading-relaxed">
            Report scams, verify community experiences, and warn others before they become the next victim.
          </p>

          {/* Stats row */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[['10K+', 'Reports'], ['50K+', 'Protected'], ['99%', 'Accuracy']].map(([val, lbl]) => (
              <div key={lbl} className="bg-panel/60 border border-line rounded-xl py-3 px-2">
                <p className="text-gold font-bold text-lg">{val}</p>
                <p className="text-muted text-xs mt-0.5">{lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
