import api from './api.js';

export const startInterview = async (payload) => {
  const { data } = await api.post('/interviews/start', payload);
  return data.data;
};

export const submitAnswer = async (sessionId, questionId, answer) => {
  const { data } = await api.post(`/interviews/${sessionId}/answer`, { questionId, answer });
  return data.data;
};

export const completeInterview = async (sessionId) => {
  const { data } = await api.post(`/interviews/${sessionId}/complete`);
  return data.data.report;
};

export const abandonInterview = async (sessionId) => {
  const { data } = await api.post(`/interviews/${sessionId}/abandon`);
  return data;
};

export const getSession = async (sessionId) => {
  const { data } = await api.get(`/interviews/${sessionId}`);
  return data.data.session;
};

export const getHistory = async () => {
  const { data } = await api.get('/interviews');
  return data.data;
};

export const getReport = async (reportId) => {
  const { data } = await api.get(`/interviews/reports/${reportId}`);
  return data.data.report;
};
