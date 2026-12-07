import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, User, ChevronUp, Link2, Trash2, AlertTriangle } from 'lucide-react'
import api from '../api/axios'
import { typeLabel } from '../constants'
import { Badge, Spinner, ErrorBanner, PrimaryBtn, GhostBtn, Card } from '../components/ui'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

export default function ReportDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [report,        setReport]        = useState(null)
  const [loading,       setLoading]       = useState(true)
  const [error,         setError]         = useState('')
  const [upvoting,      setUpvoting]      = useState(false)
  const [deleting,      setDeleting]      = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [actionError,   setActionError]   = useState('')

  useEffect(() => {
    setLoading(true); setError('')
    api.get(`/reports/${id}`)
      .then(({ data }) => setReport(data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load report.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleUpvote = async () => {
    setUpvoting(true); setActionError('')
    try {
      const { data } = await api.post(`/reports/${id}/upvote`)
      setReport(data)
    } catch (err) {
      setActionError(err.response?.data?.message || 'Could not upvote.')
    } finally {
      setUpvoting(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true); setActionError('')
    try {
      await api.delete(`/reports/${id}`)
      navigate('/my-reports')
    } catch (err) {
      setActionError(err.response?.data?.message || 'Could not delete report.')
      setDeleting(false); setConfirmDelete(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-28">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <Link to="/feed" className="inline-flex items-center gap-1.5 text-muted text-sm hover:text-gold transition-colors mb-4">
          <ArrowLeft size={15} /> Back to Feed
        </Link>
        <ErrorBanner message={error} />
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back */}
      <Link
        to="/feed"
        className="inline-flex items-center gap-1.5 text-muted text-sm hover:text-gold transition-colors mb-5"
      >
        <ArrowLeft size={15} /> Back to Feed
      </Link>

      <Card glow>
        <div className="p-6 sm:p-7">
          {/* Badge + title */}
          <div className="mb-1">
            <Badge label={typeLabel(report.scamType)} />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white leading-snug mt-3 mb-3">
            {report.title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-muted text-sm mb-6 pb-5 border-b border-line">
            <span className="flex items-center gap-1.5">
              <User size={13} className="text-gold" />
              {report.reportedBy}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} className="text-gold" />
              {formatDate(report.createdAt)}
            </span>
            {report.region && (
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-gold" />
                {report.region}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-muted leading-relaxed whitespace-pre-wrap text-sm mb-6">
            {report.description}
          </p>

          {/* Contact / Link box */}
          {report.contactOrLink && (
            <div className="flex items-start gap-3 bg-gold/5 border border-gold/20 rounded-lg px-4 py-3.5 mb-6">
              <Link2 size={15} className="text-gold mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-1">
                  Contact / Link Involved
                </p>
                <p className="text-gold text-sm break-all font-mono">{report.contactOrLink}</p>
              </div>
            </div>
          )}

          {/* Action error */}
          {actionError && <div className="mb-4"><ErrorBanner message={actionError} /></div>}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-line">
            {/* Upvote */}
            <button
              onClick={handleUpvote}
              disabled={report.mine || upvoting}
              title={report.mine ? "You can't upvote your own report" : ''}
              className={[
                'flex items-center gap-2.5 px-5 py-2.5 rounded-lg border font-semibold text-sm transition-all duration-150',
                report.mine
                  ? 'border-line text-line cursor-not-allowed'
                  : report.upvotedByMe
                  ? 'border-gold bg-gold/10 text-gold hover:bg-gold/15'
                  : 'border-line text-muted hover:border-gold/50 hover:text-gold hover:bg-gold/5',
              ].join(' ')}
            >
              {upvoting ? (
                <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
              ) : (
                <ChevronUp size={16} />
              )}
              <span>
                {report.upvoteCount}{' '}
                {report.upvoteCount === 1 ? 'person' : 'people'} reported similar experiences
              </span>
            </button>

            {/* Delete (owner only) */}
            {report.mine && !confirmDelete && (
              <GhostBtn danger onClick={() => setConfirmDelete(true)}>
                <Trash2 size={14} />
                Delete
              </GhostBtn>
            )}

            {report.mine && confirmDelete && (
              <div className="flex items-center gap-2 bg-danger/8 border border-danger/25 rounded-lg px-3 py-2">
                <AlertTriangle size={14} className="text-danger shrink-0" />
                <span className="text-danger text-xs font-medium">Delete permanently?</span>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="bg-danger text-white text-xs font-bold rounded px-3 py-1.5 hover:bg-danger/80 disabled:opacity-60 transition-colors"
                >
                  {deleting ? '…' : 'Yes'}
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="border border-line text-muted text-xs rounded px-3 py-1.5 hover:border-gold/40 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
