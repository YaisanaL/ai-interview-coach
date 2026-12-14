import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { formatDate, formatScore, scoreToColor } from '../../utils/formatters.js';
import EmptyState from '../ui/EmptyState.jsx';
import { MessageSquareText } from 'lucide-react';

const RecentInterviews = ({ reports }) => {
  if (!reports || reports.length === 0) {
    return (
      <EmptyState
        icon={MessageSquareText}
        title="No interviews yet"
        description="Complete your first mock interview to see your report here."
      />
    );
  }

  return (
    <div className="glass-card divide-y divide-white/[0.06]">
      {reports.map((report) => (
        <Link
          key={report._id}
          to={`/dashboard/reports/${report._id}`}
          className="flex items-center justify-between px-5 py-4 hover:bg-white/[0.03] transition-colors first:rounded-t-2xl last:rounded-b-2xl"
        >
          <div>
            <p className="font-medium text-ink-50 text-sm">{report.jobRole}</p>
            <p className="text-xs text-ink-500 mt-0.5 capitalize">
              {report.difficulty} · {formatDate(report.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`font-mono font-semibold ${scoreToColor(report.scores.overall)}`}>
              {formatScore(report.scores.overall)}
            </span>
            <ChevronRight className="w-4 h-4 text-ink-600" />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default RecentInterviews;
