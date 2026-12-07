import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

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
  forgotPassword: (payload) => api.post("/auth/forgot-password", payload),
  resetPassword: (payload) => api.post("/auth/reset-password", payload),
};

export const UserApi = {
  getUsers: (params) => api.get("/users", { params }),
  createUser: (user) => api.post("/users", user),
  updateUser: (id, user) => api.put(`/users/${id}`, user),
  deleteUser: (id) => api.delete(`/users/${id}`),
  getUserById: (id) => api.get(`/users/${id}`),
  getUsersByRole: (role) => api.get(`/users/role/${role}`),
};

export const ComplaintApi = {
  create: (payload) => api.post("/complaints/register", payload),
  assign: (id, employeeId) => api.post(`/complaints/${id}/assign`, { employeeId }),
  update: (id, data) => api.put(`/complaints/${id}`, data),
  get: (id) => api.get(`/complaints/${id}`),
  list: (params) => api.get("/complaints", { params }),
  getMyComplaints: (params) => api.get("/complaints/my", { params }),
  getAssignedComplaints: (params) => api.get("/complaints/assigned", { params }),
  search: (criteria, params) => api.post("/complaints/search", criteria, { params }),
};

export const AnalyticsApi = {
  counts: () => api.get("/analytics/counts"),
};

export const ChatApi = {
  chat: (message) => api.post("/chat", { message }),
};

export default api;
