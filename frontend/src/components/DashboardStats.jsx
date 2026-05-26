import React from 'react';

const DashboardStats = ({ stats }) => {
  if (!stats) return null;

  const {
    totalTasks = 0,
    pendingTasks = 0,
    completedTasks = 0,
    averageImportance = 0,
    overdueTasks = 0,
    tasksByImportance = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 }
  } = stats;

  // Calculate percentages for the importance bar fills
  const getPercentage = (count) => {
    if (totalTasks === 0) return 0;
    return (count / totalTasks) * 100;
  };

  return (
    <div className="dashboard-container" style={{ width: '100%', marginBottom: '2.5rem' }}>
      <div className="dashboard-stats">
        <div className="stat-card glass-panel total">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value">{totalTasks}</span>
        </div>
        <div className="stat-card glass-panel pending">
          <span className="stat-label">Pending</span>
          <span className="stat-value">{pendingTasks}</span>
        </div>
        <div className="stat-card glass-panel completed">
          <span className="stat-label">Completed</span>
          <span className="stat-value">{completedTasks}</span>
        </div>
        <div className="stat-card glass-panel overdue">
          <span className="stat-label">Overdue</span>
          <span className="stat-value">{overdueTasks}</span>
        </div>
        <div className="stat-card glass-panel avg-imp">
          <span className="stat-label">Avg Importance</span>
          <span className="stat-value">{averageImportance.toFixed(2)}</span>
        </div>
      </div>

      <div className="glass-panel stat-card" style={{ padding: '1.25rem 1.5rem' }}>
        <h3 className="breakdown-title">Importance Distribution</h3>
        <div className="importance-bar-list">
          {[1, 2, 3, 4, 5].map((imp) => {
            const count = tasksByImportance[imp.toString()] || 0;
            const percentage = getPercentage(count);
            return (
              <div key={imp} className="importance-bar-item">
                <span className="imp-label">
                  Level {imp} ({count})
                </span>
                <div className="imp-bar-container">
                  <div 
                    className="imp-bar-fill" 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
