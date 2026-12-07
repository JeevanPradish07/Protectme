import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileWarning, ChevronDown, Info } from 'lucide-react'
import api from '../api/axios'
import { SCAM_TYPES } from '../constants'
import { PrimaryBtn, ErrorBanner, Card } from '../components/ui'

const MAX_DESC = 2000

const inputCls =
  'w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-white text-sm placeholder-muted/50 focus:outline-none focus:border-gold/60 focus:bg-panel transition-colors'

function FieldLabel({ children, required }) {
  return (
    <span className="block text-sm font-medium text-muted mb-1.5">
      {children}{required && <span className="text-gold ml-1">*</span>}
    </span>
  )
}

export default function SubmitReport() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    scamType: '',
    region: '',
    contactOrLink: '',
    description: '',
  })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.scamType) { setError('Please select a scam type.'); return }
    setLoading(true)
    try {
      const { data } = await api.post('/reports', form)
      navigate(`/reports/${data.id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit report.')
    } finally {
      setLoading(false)
    }
  }

  const descPct = Math.round((form.description.length / MAX_DESC) * 100)
  const descOver = form.description.length > MAX_DESC * 0.9

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
          <FileWarning size={18} className="text-gold" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Report a Scam</h1>
          <p className="text-muted text-sm">Help protect the community by sharing your experience.</p>
        </div>
      </div>

      <Card glow>
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          {/* Title */}
          <div>
            <FieldLabel required>Title</FieldLabel>
            <input
              type="text"
              required
              maxLength={150}
              placeholder="e.g. Fake bank KYC call asking for OTP"
              value={form.title}
              onChange={set('title')}
              className={inputCls}
            />
          </div>

          {/* Two-col: Type + Region */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel required>Scam Type</FieldLabel>
              <div className="relative">
                <select
                  required
                  value={form.scamType}
                  onChange={set('scamType')}
                  className={`${inputCls} appearance-none pr-9`}
                >
                  <option value="">Select a type…</option>
                  {SCAM_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
              </div>
            </div>

            <div>
              <FieldLabel>Region</FieldLabel>
              <input
                type="text"
                placeholder="City, state, or country"
                value={form.region}
                onChange={set('region')}
                className={inputCls}
              />
            </div>
          </div>

          {/* Contact / Link */}
          <div>
            <FieldLabel>Contact / Link Involved</FieldLabel>
            <input
              type="text"
              placeholder="Phone number, email, or website"
              value={form.contactOrLink}
              onChange={set('contactOrLink')}
              className={inputCls}
            />
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <FieldLabel required>Description</FieldLabel>
              <span className={`text-xs ${descOver ? 'text-danger' : 'text-muted'}`}>
                {form.description.length} / {MAX_DESC}
              </span>
            </div>
            <textarea
              required
              rows={7}
              maxLength={MAX_DESC}
              placeholder="Describe how the scam works, what happened, and warning signs to watch out for…"
              value={form.description}
              onChange={set('description')}
              className={`${inputCls} resize-y`}
            />
            {/* Progress bar */}
            <div className="mt-1.5 h-0.5 rounded-full bg-line overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${descOver ? 'bg-danger' : 'bg-gold'}`}
                style={{ width: `${Math.min(descPct, 100)}%` }}
              />
            </div>
          </div>

          {/* Error */}
          {error && <ErrorBanner message={error} />}

          {/* Notice */}
          <div className="flex items-start gap-2.5 bg-gold/5 border border-gold/15 rounded-lg px-4 py-3">
            <Info size={15} className="text-gold shrink-0 mt-0.5" />
            <p className="text-muted text-xs leading-relaxed">
              Reports are reviewed by the community. Please provide accurate information — false reports may be removed.
            </p>
          </div>

          {/* Submit */}
          <PrimaryBtn type="submit" disabled={loading} className="w-full py-3 text-base">
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                Submitting…
              </>
            ) : (
              'Submit Report'
            )}
          </PrimaryBtn>
        </form>
      </Card>
    </div>
  )
}
