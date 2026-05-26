import React from 'react';

const TaskFilters = ({ filters, onFilterChange, count }) => {
  const handleStatusChange = (e) => {
    onFilterChange({ ...filters, status: e.target.value });
  };

  const handleImportanceChange = (e) => {
    onFilterChange({ ...filters, minImportance: parseInt(e.target.value, 10) });
  };

  return (
    <div className="glass-panel filter-bar">
      <div className="filters-left">
        <div className="filter-group">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            className="filter-select"
            value={filters.status}
            onChange={handleStatusChange}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="importance-filter">Min Importance</label>
          <select
            id="importance-filter"
            className="filter-select"
            value={filters.minImportance}
            onChange={handleImportanceChange}
          >
            <option value={1}>Show All (1+)</option>
            <option value={2}>Importance 2+</option>
            <option value={3}>Importance 3+</option>
            <option value={4}>Importance 4+</option>
            <option value={5}>Importance 5 Only</option>
          </select>
        </div>
      </div>

      <div className="results-count">
        Showing <strong>{count}</strong> {count === 1 ? 'task' : 'tasks'}
      </div>
    </div>
  );
};

export default TaskFilters;
