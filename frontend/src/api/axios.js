import axios from 'axios';
import { logout } from '../store/authSlice.js';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export function setupInterceptors(store) {
  // Avant chaque requête : ajouter le jeton Bearer
  api.interceptors.request.use((config) => {
    const { token } = store.getState().auth;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  // Après chaque réponse : si le jeton a expiré, on déconnecte
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401 && store.getState().auth.token) {
        store.dispatch(logout());
      }
      return Promise.reject(error);
    }
  );
}

export const getError = (error) =>
  error.response?.data?.message || 'Impossible de contacter le serveur';

export default api;