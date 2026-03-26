import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000', // Default FastAPI port
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generic error handler for interceptors if needed later
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default api;
