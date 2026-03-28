import axios from 'axios';
import {TokenStore} from '../store/auth';

const BASE_URL = 'http://103.57.223.160:8082/api/v1';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
  headers: {'Content-Type': 'application/json'},
});

api.interceptors.request.use(async config => {
  const token = await TokenStore.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
export {BASE_URL};
