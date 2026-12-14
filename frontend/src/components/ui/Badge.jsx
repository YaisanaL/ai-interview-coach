const TONE_CLASS = {
  violet: 'bg-violet-500/10 text-violet-400 border border-violet-500/20',
  cyan: 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/20',
  amber: 'bg-amber-400/10 text-amber-400 border border-amber-400/20',
  rose: 'bg-rose-400/10 text-rose-400 border border-rose-400/20',
  neutral: 'bg-white/5 text-ink-200 border border-white/10',
};

const Badge = ({ children, tone = 'neutral', icon: Icon, className = '' }) => {
  return (
    <span className={`badge ${TONE_CLASS[tone]} ${className}`}>
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </span>
  );
};

export default Badge;
