import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ChevronRight, History as HistoryIcon, PlayCircle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { getHistory } from '../services/interviewService.js';
import { formatDate, formatScore, scoreToColor } from '../utils/formatters.js';
import EmptyState from '../components/ui/EmptyState.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import { SkeletonList } from '../components/ui/Skeleton.jsx';

const STATUS_TONE = {
  completed: 'cyan',
  in_progress: 'amber',
  abandoned: 'neutral',
};

const HistoryPage = () => {
  useDocumentTitle('History');
  const [sessions, setSessions] = useState([]);
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getHistory();
        setSessions(data.sessions);
        setReports(data.reports);
      } catch (error) {
        toast.error(error.message || 'Failed to load history');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const reportBySession = Object.fromEntries(reports.map((r) => [r.session, r]));

  if (isLoading) {
    return (
      <div>
        <h1 className="font-display font-semibold text-2xl text-ink-50 mb-6">Interview history</h1>
        <SkeletonList rows={4} />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl text-ink-50 mb-1">Interview history</h1>
      <p className="text-sm text-ink-400 mb-8">Every practice session, in one place.</p>

      {sessions.length === 0 ? (
        <EmptyState
          icon={HistoryIcon}
          title="No interviews yet"
          description="Your completed and in-progress interviews will show up here."
          action={
            <Link to="/dashboard/interview/new">
              <Button variant="primary">Start your first interview</Button>
            </Link>
          }
        />
      ) : (
        <div className="glass-card divide-y divide-white/[0.06]">
          {sessions.map((session) => {
            const report = reportBySession[session._id];
            const linkTo =
              session.status === 'completed' && report
                ? `/dashboard/reports/${report._id}`
                : session.status === 'in_progress'
                ? `/dashboard/interview/${session._id}`
                : null;

            const content = (
              <div className="flex items-center justify-between px-5 py-4">
                <div className="min-w-0">
                  <p className="font-medium text-ink-50 text-sm truncate">{session.jobRole}</p>
                  <p className="text-xs text-ink-500 mt-0.5 capitalize">
                    {session.difficulty} · {formatDate(session.createdAt)} · {session.questions.length} questions
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Badge tone={STATUS_TONE[session.status]}>{session.status.replace('_', ' ')}</Badge>
                  {report && (
                    <span className={`font-mono font-semibold text-sm ${scoreToColor(report.scores.overall)}`}>
                      {formatScore(report.scores.overall)}
                    </span>
                  )}
                  {session.status === 'in_progress' && <PlayCircle className="w-4 h-4 text-amber-400" />}
                  {linkTo && <ChevronRight className="w-4 h-4 text-ink-600" />}
                </div>
              </div>
            );

            return linkTo ? (
              <Link key={session._id} to={linkTo} className="block hover:bg-white/[0.03] transition-colors first:rounded-t-2xl last:rounded-b-2xl">
                {content}
              </Link>
            ) : (
              <div key={session._id} className="opacity-60">
                {content}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
