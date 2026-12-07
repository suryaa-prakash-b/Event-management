import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const eventAPI = {
  getAllEvents: (filters = {}) => api.get('/events', { params: filters }),
  getEvent: (id) => api.get(`/events/${id}`),
  createEvent: (eventData) => api.post('/events', eventData),
  updateEvent: (id, eventData) => api.put(`/events/${id}`, eventData),
  deleteEvent: (id) => api.delete(`/events/${id}`),
};

export const registrationAPI = {
  registerForEvent: (eventId) => api.post('/registrations', { eventId }),
  getMyRegistrations: () => api.get('/registrations/my-registrations'),
  getEventRegistrations: (eventId) => api.get(`/registrations/event/${eventId}`),
};

export default api;