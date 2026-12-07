import { useState, useEffect, useCallback } from 'react'
import { Search, SlidersHorizontal, MapPin, AlertTriangle } from 'lucide-react'
import api from '../api/axios'
import { SCAM_TYPES } from '../constants'
import ReportCard from '../components/ReportCard'
import { Spinner, ErrorBanner } from '../components/ui'

export default function Feed() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  const [search, setSearch] = useState('')
  const [type,   setType]   = useState('')
  const [region, setRegion] = useState('')

  const [dSearch, setDSearch] = useState('')
  const [dType,   setDType]   = useState('')
  const [dRegion, setDRegion] = useState('')

  useEffect(() => { const t = setTimeout(() => setDSearch(search), 300); return () => clearTimeout(t) }, [search])
  useEffect(() => { const t = setTimeout(() => setDType(type), 300);   return () => clearTimeout(t) }, [type])
  useEffect(() => { const t = setTimeout(() => setDRegion(region), 300); return () => clearTimeout(t) }, [region])

  const fetchReports = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = {}
      if (dType)   params.type   = dType
      if (dRegion) params.region = dRegion
      if (dSearch) params.search = dSearch
      const { data } = await api.get('/reports', { params })
      setReports(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load reports.')
    } finally {
      setLoading(false)
    }
  }, [dSearch, dType, dRegion])

  useEffect(() => { fetchReports() }, [fetchReports])

  const handleUpvote = async (id) => {
    try {
      const { data } = await api.post(`/reports/${id}/upvote`)
      setReports((prev) => prev.map((r) => (r.id === id ? data : r)))
    } catch (err) {
      alert(err.response?.data?.message || 'Could not upvote.')
    }
  }

  const activeFilters = [dType, dRegion, dSearch].filter(Boolean).length

  return (
    <div>
      {/* Page header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Recent Scam Reports</h1>
          <p className="text-muted text-sm mt-1">
            Community-verified fraud reports. Browse, upvote, and stay informed.
          </p>
        </div>
        {!loading && (
          <div className="shrink-0 bg-surface border border-line rounded-lg px-3 py-1.5 text-sm text-muted hidden sm:block">
            <span className="text-white font-semibold">{reports.length}</span> report{reports.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Filter bar */}
      <div className="bg-surface border border-line rounded-xl p-3 mb-5 flex flex-col sm:flex-row gap-2.5">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Search reports…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-panel border border-line rounded-lg pl-9 pr-3 py-2.5 text-white text-sm placeholder-muted/50 focus:outline-none focus:border-gold/60 transition-colors"
          />
        </div>

        {/* Type select */}
        <div className="relative sm:w-44">
          <SlidersHorizontal size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-panel border border-line rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-gold/60 transition-colors appearance-none"
          >
            <option value="">All Types</option>
            {SCAM_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        {/* Region */}
        <div className="relative sm:w-40">
          <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Region…"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full bg-panel border border-line rounded-lg pl-9 pr-3 py-2.5 text-white text-sm placeholder-muted/50 focus:outline-none focus:border-gold/60 transition-colors"
          />
        </div>

        {/* Clear filters */}
        {activeFilters > 0 && (
          <button
            onClick={() => { setSearch(''); setType(''); setRegion('') }}
            className="px-3 py-2 text-xs text-muted hover:text-danger border border-line rounded-lg transition-colors whitespace-nowrap"
          >
            Clear ({activeFilters})
          </button>
        )}
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : error ? (
        <ErrorBanner message={error} />
      ) : reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-14 h-14 rounded-full bg-surface border border-line flex items-center justify-center mb-4">
            <AlertTriangle size={22} className="text-muted" />
          </div>
          <h3 className="text-white font-semibold mb-1">No reports found</h3>
          <p className="text-muted text-sm max-w-xs">
            {activeFilters > 0
              ? 'Try adjusting your filters to see more results.'
              : 'Be the first to report a scam in the community.'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {reports.map((r) => (
            <ReportCard key={r.id} report={r} onUpvote={handleUpvote} />
          ))}
        </div>
      )}
    </div>
  )
}
