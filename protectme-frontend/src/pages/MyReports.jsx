import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import {
  FileText, ThumbsUp, TrendingUp, Trash2, AlertTriangle,
  Plus, ExternalLink, Calendar,
} from 'lucide-react'
import api from '../api/axios'
import { typeLabel, SCAM_TYPES } from '../constants'
import { Badge, Spinner, ErrorBanner, PrimaryBtn, Card } from '../components/ui'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

/* Stat card */
function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <Card className="p-5 flex items-start gap-4">
      <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
        <Icon size={18} className="text-gold" />
      </div>
      <div className="min-w-0">
        <p className="text-muted text-xs font-medium mb-0.5">{label}</p>
        <p className="text-white text-2xl font-bold leading-none">{value}</p>
        {sub && <p className="text-muted text-xs mt-1 truncate">{sub}</p>}
      </div>
    </Card>
  )
}

/* Custom tooltip for recharts */
function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-panel border border-line rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-muted">{payload[0]?.payload?.name}</p>
      <p className="text-gold font-bold">{payload[0]?.value} upvote{payload[0]?.value !== 1 ? 's' : ''}</p>
    </div>
  )
}

export default function MyReports() {
  const [reports,   setReports]   = useState([])
  const [loading,   setLoading]   = useState(true)
  const [error,     setError]     = useState('')
  const [confirmId, setConfirmId] = useState(null)
  const [deleting,  setDeleting]  = useState(false)

  useEffect(() => {
    api.get('/reports/mine')
      .then(({ data }) => setReports(data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load your reports.'))
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    setDeleting(true)
    try {
      await api.delete(`/reports/${id}`)
      setReports((prev) => prev.filter((r) => r.id !== id))
      setConfirmId(null)
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete.')
    } finally {
      setDeleting(false)
    }
  }

  /* Stats */
  const totalReports = reports.length
  const totalUpvotes = reports.reduce((s, r) => s + r.upvoteCount, 0)
  const topReport    = reports.reduce((best, r) => (!best || r.upvoteCount > best.upvoteCount ? r : best), null)

  /* Chart data: upvotes per scam type */
  const chartData = SCAM_TYPES.map((t) => ({
    name: t.label,
    upvotes: reports
      .filter((r) => r.scamType === t.value)
      .reduce((s, r) => s + r.upvoteCount, 0),
    count: reports.filter((r) => r.scamType === t.value).length,
  })).filter((d) => d.count > 0)

  /* ── Loading / error / empty ──────────────────────────────────────────── */
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error) return <ErrorBanner message={error} />

  if (reports.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-surface border border-line flex items-center justify-center mb-4">
          <FileText size={24} className="text-muted" />
        </div>
        <h3 className="text-white font-semibold text-lg mb-1">No reports yet</h3>
        <p className="text-muted text-sm mb-6 max-w-xs">
          You haven&apos;t submitted any reports. Help the community by reporting a scam.
        </p>
        <Link to="/submit">
          <PrimaryBtn>
            <Plus size={15} />
            Submit Your First Report
          </PrimaryBtn>
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Page header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">My Reports</h1>
          <p className="text-muted text-sm mt-1">Track and manage your submitted scam reports.</p>
        </div>
        <Link to="/submit">
          <PrimaryBtn className="shrink-0">
            <Plus size={15} />
            <span className="hidden sm:inline">New Report</span>
          </PrimaryBtn>
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <StatCard icon={FileText}   label="Total Reports"   value={totalReports} />
        <StatCard icon={ThumbsUp}   label="Total Upvotes"   value={totalUpvotes} />
        <StatCard
          icon={TrendingUp}
          label="Most Upvoted"
          value={topReport?.upvoteCount ?? 0}
          sub={topReport?.title}
        />
      </div>

      {/* Chart (only when there's enough variety) */}
      {chartData.length >= 2 && (
        <Card className="p-5 mb-6">
          <p className="text-sm font-semibold text-white mb-4">Upvotes by Scam Type</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData} barCategoryGap="30%">
              <XAxis
                dataKey="name"
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(245,166,35,0.05)' }} />
              <Bar dataKey="upvotes" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.upvotes > 0 ? '#F5A623' : '#292929'}
                    fillOpacity={entry.upvotes > 0 ? 0.85 : 1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Reports table */}
      <Card>
        {/* Table header (desktop) */}
        <div className="hidden sm:grid grid-cols-[1fr_148px_112px_84px_52px] gap-4 px-5 py-3 border-b border-line text-xs text-muted uppercase tracking-wider font-semibold">
          <span>Title</span>
          <span>Type</span>
          <span>Date</span>
          <span className="text-center">Upvotes</span>
          <span />
        </div>

        {reports.map((r, i) => (
          <div
            key={r.id}
            className={`flex flex-col sm:grid sm:grid-cols-[1fr_148px_112px_84px_52px] sm:items-center gap-2.5 sm:gap-4 px-5 py-4 hover:bg-white/[0.015] transition-colors ${
              i !== reports.length - 1 ? 'border-b border-line' : ''
            }`}
          >
            {/* Title */}
            <div className="flex items-center gap-2 min-w-0">
              <Link
                to={`/reports/${r.id}`}
                className="text-white text-sm font-medium hover:text-gold transition-colors truncate flex items-center gap-1.5 group"
              >
                {r.title}
                <ExternalLink size={11} className="shrink-0 opacity-0 group-hover:opacity-60 transition-opacity" />
              </Link>
            </div>

            {/* Badge */}
            <Badge label={typeLabel(r.scamType)} />

            {/* Date */}
            <span className="flex items-center gap-1.5 text-muted text-xs">
              <Calendar size={11} />
              {formatDate(r.createdAt)}
            </span>

            {/* Upvotes */}
            <span className="flex items-center justify-start sm:justify-center gap-1 text-gold text-sm font-bold">
              ▲ {r.upvoteCount}
            </span>

            {/* Delete */}
            <div className="flex justify-start sm:justify-end">
              {confirmId === r.id ? (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleDelete(r.id)}
                    disabled={deleting}
                    className="text-xs bg-danger text-white rounded-md px-2.5 py-1.5 font-bold disabled:opacity-60 hover:bg-danger/80 transition-colors"
                  >
                    {deleting ? '…' : 'Yes'}
                  </button>
                  <button
                    onClick={() => setConfirmId(null)}
                    className="text-xs border border-line text-muted rounded-md px-2.5 py-1.5 hover:border-gold/40 transition-colors"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmId(r.id)}
                  title="Delete report"
                  className="p-1.5 rounded-lg text-muted hover:text-danger hover:bg-danger/8 transition-colors"
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          </div>
        ))}
      </Card>
    </div>
  )
}
