import axios from 'axios';

const axiosClient = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL,
  baseURL: "http://localhost:8082/api/v1/masters/",
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
});

export { axiosClient };