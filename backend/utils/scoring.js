/**
 * Utility helpers for aggregating interview scores into a final report.
 */

export const average = (numbers = []) => {
  const valid = numbers.filter((n) => typeof n === 'number' && !Number.isNaN(n));
  if (valid.length === 0) return 0;
  const sum = valid.reduce((acc, n) => acc + n, 0);
  return Math.round((sum / valid.length) * 10) / 10;
};

export const computeOverallScore = ({ technical, communication, problemSolving, confidence }) => {
  const weights = {
    technical: 0.35,
    communication: 0.2,
    problemSolving: 0.3,
    confidence: 0.15,
  };

  const overall =
    technical * weights.technical +
    communication * weights.communication +
    problemSolving * weights.problemSolving +
    confidence * weights.confidence;

  return Math.round(overall * 10) / 10;
};
