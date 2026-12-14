import { CheckCircle2, AlertCircle } from 'lucide-react';
import { formatScore, scoreToColor } from '../../utils/formatters.js';
import { SCORE_LABELS } from '../../utils/constants.js';

const AnswerFeedback = ({ evaluation }) => {
  if (!evaluation) return null;

  const scores = [
    { key: 'technicalScore', label: SCORE_LABELS.technical },
    { key: 'communicationScore', label: SCORE_LABELS.communication },
    { key: 'problemSolvingScore', label: SCORE_LABELS.problemSolving },
    { key: 'confidenceScore', label: SCORE_LABELS.confidence },
  ];

  return (
    <div className="glass-card p-6 animate-fade-up">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
        {scores.map(({ key, label }) => (
          <div key={key} className="text-center">
            <p className={`font-mono font-semibold text-xl ${scoreToColor(evaluation[key])}`}>{formatScore(evaluation[key])}</p>
            <p className="text-[11px] text-ink-500 mt-1 uppercase tracking-wide">{label}</p>
          </div>
        ))}
      </div>

      {evaluation.feedback && (
        <p className="text-sm text-ink-300 leading-relaxed mb-4 pt-4 border-t border-white/[0.06]">{evaluation.feedback}</p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {evaluation.strengths?.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Strengths
            </p>
            <ul className="space-y-1.5">
              {evaluation.strengths.map((s, i) => (
                <li key={i} className="text-sm text-ink-300 flex gap-2">
                  <span className="text-cyan-400">·</span> {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {evaluation.weaknesses?.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> Could improve
            </p>
            <ul className="space-y-1.5">
              {evaluation.weaknesses.map((w, i) => (
                <li key={i} className="text-sm text-ink-300 flex gap-2">
                  <span className="text-amber-400">·</span> {w}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnswerFeedback;
