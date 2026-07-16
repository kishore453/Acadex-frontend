import React, { useState, useEffect } from 'react';
import { BiLockOpen, BiX, BiErrorCircle, BiTrash } from 'react-icons/bi';

const Dialog = ({
  isOpen,
  type = 'confirm', // 'confirm' | 'password'
  title = '',
  message = '',
  placeholder = 'Enter password...',
  error = '',
  onSubmit,
  onClose
}) => {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (isOpen) {
      setInputValue('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === 'password') {
      onSubmit(inputValue);
    } else {
      onSubmit();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass">
        <button
          onClick={onClose}
          className="btn-icon"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer'
          }}
          aria-label="Close dialog"
        >
          <BiX size={24} />
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
          {type === 'password' ? (
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'var(--accent-glow)',
              color: 'var(--accent-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.75rem',
              marginBottom: '0.5rem'
            }}>
              <BiLockOpen />
            </div>
          ) : (
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'rgba(239, 68, 68, 0.1)',
              color: 'var(--danger)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.75rem',
              marginBottom: '0.5rem'
            }}>
              <BiTrash />
            </div>
          )}

          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{title}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>{message}</p>

          <form onSubmit={handleSubmit} style={{ width: '100%', marginTop: '1rem' }}>
            {type === 'password' && (
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <input
                  type="password"
                  className="form-input"
                  style={{ textAlign: 'center', width: '100%', fontSize: '1.1rem', letterSpacing: '0.2em' }}
                  placeholder={placeholder}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  autoFocus
                  required
                />
                {error && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem',
                    color: 'var(--danger)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    marginTop: '0.5rem'
                  }}>
                    <BiErrorCircle /> {error}
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%' }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button
                type="submit"
                className={`btn ${type === 'password' ? 'btn-primary' : 'btn-danger'}`}
              >
                {type === 'password' ? 'Submit' : 'Delete'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Dialog;
