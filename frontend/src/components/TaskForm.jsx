import React, { useState, useEffect } from 'react';

const TaskForm = ({ onTaskCreated, apiCall }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [importance, setImportance] = useState(3);
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Notification states
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Local min date-time for validation & input restriction
  const [minDateTime, setMinDateTime] = useState('');

  useEffect(() => {
    const updateMinDateTime = () => {
      const now = new Date();
      // Adjust to local timezone string format YYYY-MM-DDTHH:MM
      const offsetMs = now.getTimezoneOffset() * 60000;
      const localISOTime = new Date(now.getTime() - offsetMs).toISOString().slice(0, 16);
      setMinDateTime(localISOTime);
    };

    updateMinDateTime();
    // Update every minute
    const interval = setInterval(updateMinDateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Client-side validations
    if (!title || title.trim().length < 3) {
      setErrorMsg('Title must be at least 3 characters long.');
      return;
    }
    if (title.length > 100) {
      setErrorMsg('Title cannot exceed 100 characters.');
      return;
    }
    if (description.length > 500) {
      setErrorMsg('Description cannot exceed 500 characters.');
      return;
    }
    if (!dueDate) {
      setErrorMsg('Due date is required.');
      return;
    }

    const selectedDate = new Date(dueDate);
    if (selectedDate <= new Date()) {
      setErrorMsg('Due date must be in the future.');
      return;
    }

    setLoading(true);

    try {
      const taskData = {
        title: title.trim(),
        description: description.trim(),
        importance,
        dueDate
      };

      const response = await apiCall(taskData);
      
      // Reset form
      setTitle('');
      setDescription('');
      setImportance(3);
      setDueDate('');
      
      setSuccessMsg('Task created successfully!');
      onTaskCreated(response);

      // Dismiss success message after 3 seconds
      setTimeout(() => {
        setSuccessMsg('');
      }, 3000);
    } catch (err) {
      console.error(err);
      const serverError = err.response?.data?.error || 'Failed to create task. Please try again.';
      setErrorMsg(serverError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel form-card">
      <h3 className="form-title">
        <svg style={{ width: '20px', height: '20px', fill: 'var(--accent-blue)' }} viewBox="0 0 24 24">
          <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
        </svg>
        Create New Task
      </h3>

      {errorMsg && (
        <div className="alert-banner alert-error">
          <span>⚠️ {errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="alert-banner alert-success">
          <span>✨ {successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="task-title">Title *</label>
          <input
            id="task-title"
            type="text"
            className="form-input"
            placeholder="e.g. Complete MERN assignment"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="task-desc">Description</label>
          <textarea
            id="task-desc"
            className="form-input form-textarea"
            placeholder="Provide task description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Importance (1-5) *</label>
          <div className="importance-selector">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                className={`importance-btn ${importance === num ? 'active' : ''}`}
                onClick={() => setImportance(num)}
                disabled={loading}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="task-due">Due Date *</label>
          <input
            id="task-due"
            type="datetime-local"
            className="form-input"
            value={dueDate}
            min={minDateTime}
            onChange={(e) => setDueDate(e.target.value)}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="spinner" style={{ width: '16px', height: '16px', borderTopColor: '#fff', margin: 0 }}></div>
              <span>Creating...</span>
            </>
          ) : (
            'Add Task'
          )}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
