// src/utils/api.js — Axios Instance
// =============================================
// Creates a pre-configured axios instance so we
// don't repeat the base URL in every component.
// The Vite proxy forwards /api → http://localhost:5000

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',              // Maps to http://localhost:5000/api via Vite proxy
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
