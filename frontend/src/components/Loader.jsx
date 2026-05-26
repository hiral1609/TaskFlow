import React from 'react';

const Loader = ({ message = 'Loading tasks...' }) => {
  return (
    <div className="loader-container glass-panel">
      <div className="spinner"></div>
      <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{message}</p>
    </div>
  );
};

export default Loader;
