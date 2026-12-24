import axios from 'axios';

const axiosClient = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL,
  baseURL: "http://localhost:8082/api",
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
});

axiosClient.interceptors.request.use(
  (config) => {

    return config;
  },
  (error) => {

  }
)

axios.interceptors.response.use(
  (response) => response,
  (error) => {

  }
)

export { axiosClient };