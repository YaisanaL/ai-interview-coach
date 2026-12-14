const ScoreRing = ({ score = 0, size = 96, strokeWidth = 8, label }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(score, 0), 10) / 10;
  const offset = circumference * (1 - progress);

  const color = score >= 8 ? '#22d3ee' : score >= 6 ? '#8b7bff' : score >= 4 ? '#f59e0b' : '#f43f5e';

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth={strokeWidth} fill="none" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.8s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono font-semibold text-lg text-ink-50">
          {Number(score).toFixed(1)}
        </div>
      </div>
      {label && <span className="text-xs font-medium text-ink-400 uppercase tracking-wide">{label}</span>}
    </div>
  );
};

export default ScoreRing;
