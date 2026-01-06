import axios from 'axios';

const axiosInstance = axios.create({
 // baseURL: 'https://persuadably-convergent-jaliyah.ngrok-free.dev/api',
  baseURL: 'https://localhost:7201/api',
  headers: {
    'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',

  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
