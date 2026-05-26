import React, { useState } from 'react';

const TaskCard = ({ task, onMarkComplete, onDelete }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const isHighPriority = task.priorityScore >= 50;
  const isPending = task.status === 'pending';
  
  const dueDateObj = new Date(task.dueDate);
  const isOverdue = isPending && dueDateObj < new Date();

  const formattedDate = dueDateObj.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    onDelete(task._id);
    setShowConfirm(false);
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
  };

  return (
    <>
      <div className={`task-card glass-panel ${isHighPriority ? 'high-priority' : ''} ${task.status === 'completed' ? 'completed' : ''}`}>
        <div className="card-header">
          <div className="card-title-area">
            <h4 className="card-title">{task.title}</h4>
          </div>
          <div className="card-badges">
            {isHighPriority && <span className="badge high-priority-alert">🔥 High Priority</span>}
            <span className={`badge status-${task.status}`}>{task.status}</span>
            <span className="badge importance">⭐ {task.importance}</span>
          </div>
        </div>

        {task.description && <p className="card-description">{task.description}</p>}

        <div className="card-footer">
          <div className="card-meta">
            <div className={`meta-item ${isOverdue ? 'overdue' : ''}`}>
              <svg style={{ width: '14px', height: '14px', fill: 'currentColor' }} viewBox="0 0 24 24">
                <path d="M19,4H18V2H16V4H8V2H6V4H5A2,2 0 0,0 3,6V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V6A2,2 0 0,0 19,4M19,20H5V10H19V20M19,8H5V6H19V8Z" />
              </svg>
              <span>{isOverdue ? '⚠️ Overdue: ' : '📅 Due: '}{formattedDate}</span>
            </div>
            <div className="meta-score">
              Priority Score: <span>{task.priorityScore.toFixed(2)}</span>
            </div>
          </div>

          <div className="card-actions">
            {isPending && (
              <button
                className="btn-icon complete"
                onClick={() => onMarkComplete(task._id)}
                title="Mark as Completed"
              >
                <svg style={{ width: '14px', height: '14px', fill: 'currentColor' }} viewBox="0 0 24 24">
                  <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" />
                </svg>
                <span>Complete</span>
              </button>
            )}
            <button
              className="btn-icon delete"
              onClick={handleDeleteClick}
              title="Delete Task"
            >
              <svg style={{ width: '14px', height: '14px', fill: 'currentColor' }} viewBox="0 0 24 24">
                <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
              </svg>
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <h3 className="modal-header">Confirm Deletion</h3>
            <div className="modal-body">
              Are you sure you want to delete the task <strong>"{task.title}"</strong>? This action cannot be undone.
            </div>
            <div className="modal-actions">
              <button className="btn-modal cancel" onClick={handleCancelDelete}>
                Cancel
              </button>
              <button className="btn-modal confirm-delete" onClick={handleConfirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskCard;
