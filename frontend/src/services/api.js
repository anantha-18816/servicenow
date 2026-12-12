import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('smartwell_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getApiError(error, fallback = 'Something went wrong. Please try again.') {
  if (!error?.response) {
    return 'Unable to connect to SmartWell. Please check your connection and try again.';
  }

  const { status, data } = error.response;

  if (data?.message === 'Validation failed' && Array.isArray(data.details) && data.details.length) {
    return data.details.join(' ');
  }
  if (status === 409) {
    return 'An account with this email already exists. Please sign in instead.';
  }
  if (data?.message) return data.message;
  if (status === 400) return 'Please check the information you entered and try again.';
  if (status === 401) return 'Your session has expired. Please sign in again.';
  if (status === 403) return 'You do not have access to this action.';
  if (status >= 500) return 'The SmartWell server ran into a problem. Please try again later.';
  return fallback;
}

export default api;
