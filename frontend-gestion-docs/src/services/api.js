// src/services/api.js
import axios from 'axios';
import toast from 'react-hot-toast';

const instance = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Intercepteur de requête : ajoute le token automatiquement
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchDemandes = async () => {
  const response = await api.get('/demandes');
  return response.data;
};

// Intercepteur de réponse : détecte les erreurs d'authentification
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      toast.error('Session expirée. Veuillez vous reconnecter.');
      localStorage.removeItem('token');
      window.location.href = '/login'; // redirection immédiate
    }
    return Promise.reject(error);
  }
);
 export const getUsers = () => {
  return api.get('/users');
};
export default instance;
