const InterviewProgressBar = ({ current, max }) => {
  const percent = Math.min((current / max) * 100, 100);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-ink-400">
          Question {Math.min(current, max)} of {max}
        </span>
        <span className="text-xs font-mono text-violet-400">{Math.round(percent)}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default InterviewProgressBar;
