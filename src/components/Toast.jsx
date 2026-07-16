import React from 'react';
import { BiCheckCircle, BiXCircle } from 'react-icons/bi';

const Toast = ({ toast }) => {
  if (!toast) return null;

  return (
    <div className="toast-container">
      <div className={`toast toast-${toast.type}`}>
        {toast.type === 'success' ? (
          <BiCheckCircle size={24} style={{ color: 'var(--success)' }} />
        ) : (
          <BiXCircle size={24} style={{ color: 'var(--danger)' }} />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};

export default Toast;
