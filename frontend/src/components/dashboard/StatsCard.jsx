const StatsCard = ({ icon: Icon, label, value, tone = 'violet' }) => {
  const toneMap = {
    violet: 'bg-violet-500/10 border-violet-500/20 text-violet-400',
    cyan: 'bg-cyan-400/10 border-cyan-400/20 text-cyan-400',
    amber: 'bg-amber-400/10 border-amber-400/20 text-amber-400',
  };

  return (
    <div className="glass-card p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${toneMap[tone]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-2xl font-display font-semibold text-ink-50 leading-tight">{value}</p>
        <p className="text-xs text-ink-400 mt-0.5">{label}</p>
      </div>
    </div>
  );
};

export default StatsCard;
