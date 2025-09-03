
import axios from 'axios';
const base = (import.meta.env.VITE_API_BASE || 'http://localhost:5000') + '/api';
const api = axios.create({ baseURL: base, withCredentials: true });
api.interceptors.request.use(cfg=>{ const token = localStorage.getItem('tm_token'); if(token) cfg.headers.Authorization = 'Bearer ' + token; return cfg; });
api.interceptors.response.use(r=>r, err=>{ if(err.response?.status===401){ localStorage.removeItem('tm_token'); localStorage.removeItem('tm_user'); window.location.href='/login'; } return Promise.reject(err); });
export default api;
