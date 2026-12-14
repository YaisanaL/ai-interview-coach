export const formatDate = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatScore = (score) => {
  if (score === null || score === undefined) return '—';
  return Number(score).toFixed(1);
};

export const scoreToColor = (score) => {
  if (score >= 8) return 'text-cyan-400';
  if (score >= 6) return 'text-violet-400';
  if (score >= 4) return 'text-amber-400';
  return 'text-rose-400';
};
