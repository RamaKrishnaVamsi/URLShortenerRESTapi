import axios from "axios";

// Base Axios instance
const api = axios.create({
  baseURL: "https://urlshortenerrestapi-backend-yms7.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor for attaching auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `
Bearer ${token}
`;
  }
  return config;
});

export default api;
