import React from 'react';

const LoadingSpinner: React.FC = () => (
  <div className="d-flex justify-content-center align-items-center py-5">
    <div className="spinner-border" style={{color:'var(--accent)'}} role="status">
      <span className="visually-hidden">Carregando...</span>
    </div>
  </div>
);

export default LoadingSpinner;
