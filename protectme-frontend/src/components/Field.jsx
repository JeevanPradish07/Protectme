import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function Field({ label, type = 'text', className = '', ...props }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (show ? 'text' : 'password') : type

  return (
    <label className="flex flex-col gap-1.5 mb-4">
      {label && (
        <span className="text-sm font-medium text-muted">{label}</span>
      )}
      <div className="relative">
        <input
          type={inputType}
          {...props}
          className={`w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-white text-sm placeholder-muted/50 focus:outline-none focus:border-gold/60 focus:bg-panel transition-colors ${isPassword ? 'pr-10' : ''} ${className}`}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-gold transition-colors"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </label>
  )
}
