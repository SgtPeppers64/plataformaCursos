import React from 'react';

interface Props {
  type: 'success' | 'danger' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const AlertMessage: React.FC<Props> = ({ type, message, onClose }) => (
  <div className={`alert alert-${type} d-flex justify-content-between align-items-center`} style={{background:'var(--surface-light)', border:'none', color:'var(--text)'}}>
    <span>{message}</span>
    {onClose && <button className="btn-close btn-close-white" onClick={onClose} />}
  </div>
);

export default AlertMessage;
