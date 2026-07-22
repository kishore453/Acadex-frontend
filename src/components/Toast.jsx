import React from 'react';
import { BiCheckCircle, BiXCircle } from 'react-icons/bi';

const Toast = ({ toast }) => {
  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      <div className={`toast toast-${toast.type}`} role="status">
        {isSuccess ? (
          <BiCheckCircle size={22} style={{ color: 'var(--success)', flexShrink: 0 }} />
        ) : (
          <BiXCircle size={22} style={{ color: 'var(--danger)', flexShrink: 0 }} />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};

export default Toast;
