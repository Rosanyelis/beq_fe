import axios from 'axios';

const API_URL = import.meta.env.VITE_APP_HOMOLOGACION_API_URL2;

const axiosInstance = axios.create({
  baseURL: API_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const authDataString = localStorage.getItem('kt-auth-react-v');
  const authData = authDataString ? JSON.parse(authDataString) : null;
  const token = authData?.Jwt;

  if (token) {
    config.headers?.set('Authorization', `Bearer ${token}`);
  }

  const isFormData = config.data instanceof FormData;

  if (!isFormData) {
    config.headers?.set('Content-Type', 'application/json');
  }

  return config;
});

export default axiosInstance;
