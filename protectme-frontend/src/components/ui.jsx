/**
 * Shared UI primitives used across all pages.
 * No external dependencies beyond React and Tailwind.
 */

/** Spinner */
export function Spinner({ size = 'md' }) {
  const s = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-10 h-10' : 'w-7 h-7'
  return (
    <div
      className={`${s} rounded-full border-2 border-line border-t-gold animate-spin`}
    />
  )
}

/** Scam-type badge pill */
export function Badge({ label, variant = 'default' }) {
  const styles = {
    default: 'bg-gold/10 text-gold border-gold/30',
    muted:   'bg-line/60 text-muted border-line',
  }
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[variant]}`}
    >
      {label}
    </span>
  )
}

/** Error banner */
export function ErrorBanner({ message }) {
  if (!message) return null
  return (
    <div className="flex items-start gap-2.5 bg-danger/8 border border-danger/30 text-danger rounded-lg px-4 py-3 text-sm">
      <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      {message}
    </div>
  )
}

/** Primary (gold) button */
export function PrimaryBtn({ children, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark active:scale-[.98] text-black font-bold rounded-lg px-5 py-2.5 text-sm transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  )
}

/** Ghost / outline button */
export function GhostBtn({ children, className = '', danger = false, ...props }) {
  const col = danger
    ? 'border-danger/50 text-danger hover:bg-danger/10'
    : 'border-line text-muted hover:border-gold/50 hover:text-white'
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 border rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${col} ${className}`}
    >
      {children}
    </button>
  )
}

/** Labeled text input */
export function FormField({ label, required, hint, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-muted flex items-center gap-1">
          {label}
          {required && <span className="text-gold">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className="text-xs text-muted/70">{hint}</p>}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
}

/** Dark glass card */
export function Card({ children, className = '', glow = false }) {
  return (
    <div
      className={`bg-panel border border-line rounded-xl ${glow ? 'shadow-[0_0_28px_rgba(245,166,35,0.07)]' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
