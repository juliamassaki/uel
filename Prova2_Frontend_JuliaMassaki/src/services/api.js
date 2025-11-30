import axios from 'axios';

const API_URL = 'http://192.168.100.71:8080/api/atletas';

const api = axios.create({
  baseURL: API_URL,
});

export default api;