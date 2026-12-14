const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="glass-card flex flex-col items-center justify-center text-center py-16 px-6">
    {Icon && (
      <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
        <Icon className="w-6 h-6 text-violet-400" />
      </div>
    )}
    <h3 className="font-display font-semibold text-lg text-ink-50 mb-2">{title}</h3>
    {description && <p className="text-sm text-ink-400 max-w-sm mb-6">{description}</p>}
    {action}
  </div>
);

export default EmptyState;
