import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, AlertCircle, Lightbulb, ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { getReport } from '../services/interviewService.js';
import { SCORE_LABELS } from '../utils/constants.js';
import { formatDate } from '../utils/formatters.js';
import ScoreRing from '../components/ui/ScoreRing.jsx';
import Button from '../components/ui/Button.jsx';
import { SkeletonCard } from '../components/ui/Skeleton.jsx';

const InterviewReportPage = () => {
  useDocumentTitle('Interview Report');
  const { reportId } = useParams();
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getReport(reportId);
        setReport(data);
      } catch (error) {
        toast.error(error.message || 'Failed to load report');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [reportId]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (!report) return null;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/dashboard/history" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-50 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to history
      </Link>

      <div className="glass-card p-7 mb-6 text-center">
        <p className="text-xs font-medium text-ink-500 uppercase tracking-wide mb-1">{formatDate(report.createdAt)}</p>
        <h1 className="font-display font-semibold text-2xl text-ink-50 mb-1">{report.jobRole}</h1>
        <p className="text-sm text-ink-400 capitalize mb-6">{report.difficulty} difficulty · {report.questionCount} questions</p>

        <div className="flex justify-center mb-4">
          <ScoreRing score={report.scores.overall} size={140} strokeWidth={10} label="Overall Score" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/[0.06]">
          <ScoreRing score={report.scores.technical} size={72} strokeWidth={6} label={SCORE_LABELS.technical} />
          <ScoreRing score={report.scores.communication} size={72} strokeWidth={6} label={SCORE_LABELS.communication} />
          <ScoreRing score={report.scores.problemSolving} size={72} strokeWidth={6} label={SCORE_LABELS.problemSolving} />
          <ScoreRing score={report.scores.confidence} size={72} strokeWidth={6} label={SCORE_LABELS.confidence} />
        </div>
      </div>

      {report.summary && (
        <div className="glass-card p-6 mb-6">
          <h2 className="font-display font-semibold text-ink-50 mb-3">Summary</h2>
          <p className="text-sm text-ink-300 leading-relaxed">{report.summary}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {report.strengths?.length > 0 && (
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wide mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Strengths
            </h3>
            <ul className="space-y-2">
              {report.strengths.map((s, i) => (
                <li key={i} className="text-sm text-ink-300 flex gap-2">
                  <span className="text-cyan-400 mt-0.5">·</span> {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {report.weaknesses?.length > 0 && (
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wide mb-3 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" /> Areas to improve
            </h3>
            <ul className="space-y-2">
              {report.weaknesses.map((w, i) => (
                <li key={i} className="text-sm text-ink-300 flex gap-2">
                  <span className="text-amber-400 mt-0.5">·</span> {w}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {report.improvementSuggestions?.length > 0 && (
        <div className="glass-card p-6 mb-8">
          <h3 className="text-sm font-semibold text-violet-400 uppercase tracking-wide mb-3 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4" /> Suggestions for next time
          </h3>
          <ul className="space-y-2">
            {report.improvementSuggestions.map((s, i) => (
              <li key={i} className="text-sm text-ink-300 flex gap-2">
                <span className="text-violet-400 mt-0.5">·</span> {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex gap-3">
        <Link to="/dashboard/interview/new" className="flex-1">
          <Button variant="primary" className="w-full">
            Practice again
          </Button>
        </Link>
        <Link to="/dashboard/history" className="flex-1">
          <Button variant="secondary" className="w-full">
            View all history
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default InterviewReportPage;
