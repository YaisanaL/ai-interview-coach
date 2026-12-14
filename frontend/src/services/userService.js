import api from './api.js';

export const getDashboardData = async () => {
  const { data } = await api.get('/users/me/dashboard');
  return data.data;
};

export const updateProfile = async (payload) => {
  const { data } = await api.patch('/users/me', payload);
  return data.data.user;
};

export const changePassword = async (payload) => {
  const { data } = await api.patch('/users/me/password', payload);
  return data;
};

export const deleteAccount = async () => {
  const { data } = await api.delete('/users/me');
  return data;
};
