import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Change port if your backend uses a different one
  withCredentials: true,
});

export default api;
