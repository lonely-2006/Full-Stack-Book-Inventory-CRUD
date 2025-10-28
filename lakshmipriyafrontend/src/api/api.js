import axios from 'axios';

// Create a reusable Axios instance for Lakshmipriya's Book Inventory
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Lakshmipriya's request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`📚 Lakshmipriya: Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Lakshmipriya: Request error', error);
    return Promise.reject(error);
  }
);

// Lakshmipriya's response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('✅ Lakshmipriya: API call successful');
    return response;
  },
  (error) => {
    console.error('❌ Lakshmipriya: API call failed', error.response?.data);
    
    if (error.response?.status === 404) {
      error.message = 'Lakshmipriya: Resource not found';
    } else if (error.response?.status === 500) {
      error.message = 'Lakshmipriya: Server error occurred';
    } else if (error.code === 'ECONNABORTED') {
      error.message = 'Lakshmipriya: Request timeout';
    } else if (!error.response) {
      error.message = 'Lakshmipriya: Network error - please check your connection';
    }
    
    return Promise.reject(error);
  }
);

export default api;