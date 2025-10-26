import api from './api';

export const getUserSettings = async () => {
  const res = await api.get('/settings');
  return res.data;
};

export const updateUserSettings = async (formData) => {
  const res = await api.put('/settings', formData);
  return res.data;
};

export const changePassword = async (passwordData) => {
  const res = await api.put('/settings/password', passwordData);
  return res.data;
};
