import axios from "axios";

const API_BASE = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthApi = {
  login: (payload) => api.post("/auth/login", payload),
  register: (payload) => api.post("/auth/register", payload),
  refresh: (payload) => api.post("/auth/refresh", payload),
};

export const ComplaintApi = {
  create: (payload) => api.post("/complaints/register", payload),
  updateStatus: (id, status) => api.patch(`/complaints/${id}/status`, status),
  get: (id) => api.get(`/complaints/${id}`),
  list: (params) => api.get("/complaints", { params }),
  search: (criteria, params) => api.post("/complaints/search", criteria, { params }),
};

export const AnalyticsApi = {
  counts: () => api.get("/analytics/counts"),
};

export default api;

