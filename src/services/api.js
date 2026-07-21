import axios from 'axios';

const API_URL = 'https://acadex-backend-76ch.onrender.com/api';

const api = axios.create({
  baseURL: API_URL
});

// Automatically inject adminToken into headers if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers['x-admin-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
