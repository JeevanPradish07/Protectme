import { Link } from 'react-router-dom'
import { MapPin, Calendar, User, ChevronUp } from 'lucide-react'
import { typeLabel } from '../constants'
import { Badge } from './ui'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

export default function ReportCard({ report, onUpvote }) {
  const isMine = report.mine

  return (
    <article className="group bg-panel border border-line rounded-xl p-5 flex gap-4 hover:border-gold/30 hover:bg-panel/90 transition-all duration-200">
      {/* Body */}
      <div className="flex-1 min-w-0">
        {/* Badge */}
        <div className="mb-2.5">
          <Badge label={typeLabel(report.scamType)} />
        </div>

        {/* Title */}
        <h3 className="text-white font-semibold text-[15px] leading-snug mb-1.5 truncate">
          <Link
            to={`/reports/${report.id}`}
            className="hover:text-gold transition-colors"
          >
            {report.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-muted text-sm leading-relaxed line-clamp-2 mb-3">
          {report.description}
        </p>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted/70 text-xs">
          {report.region && (
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {report.region}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {formatDate(report.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <User size={11} />
            {report.reportedBy}
          </span>
        </div>
      </div>

      {/* Upvote */}
      <div className="flex flex-col items-center justify-center shrink-0">
        <div className="relative group/btn">
          <button
            onClick={() => !isMine && onUpvote(report.id)}
            disabled={isMine}
            aria-label="Upvote report"
            className={[
              'flex flex-col items-center gap-1 w-12 py-2.5 rounded-lg border text-xs font-bold transition-all duration-150',
              isMine
                ? 'border-line text-line cursor-not-allowed'
                : report.upvotedByMe
                ? 'border-gold bg-gold/10 text-gold'
                : 'border-line text-muted hover:border-gold/50 hover:text-gold hover:bg-gold/5',
            ].join(' ')}
          >
            <ChevronUp size={15} />
            <span>{report.upvoteCount}</span>
          </button>

          {isMine && (
            <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap bg-surface border border-line text-muted text-xs rounded-lg px-2.5 py-1.5 opacity-0 group-hover/btn:opacity-100 transition-opacity z-20">
              Can&apos;t upvote your own report
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
