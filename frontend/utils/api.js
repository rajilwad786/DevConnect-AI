import axios from 'axios';

const API = axios.create({
  baseURL: 'https://devconnect-ai.onrender.com/api', // Humare backend ka URL
});

// Agar local storage me token hai, toh har request ke header me automatic lag jaye
API.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;