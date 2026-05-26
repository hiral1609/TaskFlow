import React, { useState, useEffect, useCallback } from 'react';
import { fetchTasks, fetchStats, updateTask, deleteTask, createTask } from './services/api';
import DashboardStats from './components/DashboardStats';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import TaskCard from './components/TaskCard';
import Loader from './components/Loader';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({ status: 'all', minImportance: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch both tasks and statistics
  const loadData = useCallback(async (currentFilters) => {
    setLoading(true);
    setError('');
    try {
      const [tasksData, statsData] = await Promise.all([
        fetchTasks(currentFilters),
        fetchStats()
      ]);
      setTasks(tasksData);
      setStats(statsData);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Could not connect to the server. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch initial data or update when filters change
  useEffect(() => {
    loadData(filters);
  }, [filters, loadData]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Callback when a task is created
  const handleTaskCreated = () => {
    loadData(filters);
  };

  // Complete task action
  const handleMarkComplete = async (id) => {
    try {
      await updateTask(id, { status: 'completed' });
      loadData(filters);
    } catch (err) {
      alert('Failed to mark task as completed: ' + (err.response?.data?.error || err.message));
    }
  };

  // Delete task action
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadData(filters);
    } catch (err) {
      alert('Failed to delete task: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="app-container">
      <header>
        <div className="logo">
          <h1>TaskFlow <span>Smart Manager</span></h1>
        </div>
      </header>

      {/* Statistics Dashboard at the top */}
      <DashboardStats stats={stats} />

      <div className="main-grid">
        {/* Task Creation Form */}
        <TaskForm onTaskCreated={handleTaskCreated} apiCall={createTask} />

        {/* Task List and Filters */}
        <div className="tasks-column">
          <TaskFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            count={tasks.length}
          />

          {loading ? (
            <Loader message="Recalculating task priorities..." />
          ) : error ? (
            <div className="glass-panel error-state">
              <span className="error-icon" style={{ fontSize: '2rem' }}>⚠️</span>
              <h3 className="error-title">API Connection Failure</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{error}</p>
              <button className="btn-retry" onClick={() => loadData(filters)}>
                Retry Connection
              </button>
            </div>
          ) : tasks.length === 0 ? (
            <div className="glass-panel empty-state">
              <span className="empty-icon">📂</span>
              <h3 className="empty-title">No Tasks Found</h3>
              <p className="empty-desc">
                {filters.status !== 'all' || filters.minImportance > 1
                  ? "Try resetting your search filters or add a new task."
                  : "Get started by adding a task on the left panel!"}
              </p>
            </div>
          ) : (
            <div className="tasks-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onMarkComplete={handleMarkComplete}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
