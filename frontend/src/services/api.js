import axios from 'axios';

// Get base URL from env variables, fallback to local development URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/bfhl/tasks';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetch all tasks with optional filters
export const fetchTasks = async (filters = {}) => {
  const params = {};
  if (filters.status && filters.status !== 'all') {
    params.status = filters.status;
  }
  if (filters.minImportance && filters.minImportance > 1) {
    params.minImportance = filters.minImportance;
  }
  const response = await api.get('/', { params });
  return response.data;
};

// Create a new task
export const createTask = async (taskData) => {
  const response = await api.post('/', taskData);
  return response.data;
};

// Update an existing task (partial update)
export const updateTask = async (id, updatedFields) => {
  const response = await api.patch(`/${id}`, updatedFields);
  return response.data;
};

// Delete a task
export const deleteTask = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

// Fetch aggregation stats for dashboard
export const fetchStats = async () => {
  const response = await api.get('/stats');
  return response.data;
};

export default {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  fetchStats,
};
