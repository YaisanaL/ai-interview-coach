import api from './api.js';

export const uploadResume = async (file, onProgress) => {
  const formData = new FormData();
  formData.append('resume', file);

  const { data } = await api.post('/resumes/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (evt) => {
      if (onProgress && evt.total) {
        onProgress(Math.round((evt.loaded * 100) / evt.total));
      }
    },
  });

  return data.data.resume;
};

export const getActiveResume = async () => {
  const { data } = await api.get('/resumes/active');
  return data.data.resume;
};

export const getAllResumes = async () => {
  const { data } = await api.get('/resumes');
  return data.data.resumes;
};

export const deleteResume = async (id) => {
  const { data } = await api.delete(`/resumes/${id}`);
  return data;
};
