import React, { useState, useEffect, useRef } from 'react';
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
  const overlayRef = useRef(null);
  const inputRef   = useRef(null);
  const firstBtnRef = useRef(null);

  // Reset input when dialog opens
  useEffect(() => {
    if (isOpen) {
      setInputValue('');
      // Focus the input (password type) or first button (confirm type) after mount
      const timer = setTimeout(() => {
        if (type === 'password' && inputRef.current) {
          inputRef.current.focus();
        } else if (firstBtnRef.current) {
          firstBtnRef.current.focus();
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen, type]);

  // Escape key to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when dialog is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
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

  // Click outside overlay to close
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      aria-describedby="dialog-message"
    >
      <div className="modal-content glass">
        {/* Close Button */}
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
            cursor: 'pointer',
            fontSize: '1.25rem'
          }}
          aria-label="Close dialog"
        >
          <BiX size={22} />
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
          {/* Icon */}
          <div style={{
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            background: type === 'password' ? 'var(--accent-glow)' : 'rgba(239, 68, 68, 0.1)',
            color: type === 'password' ? 'var(--accent-primary)' : 'var(--danger)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.6rem',
            marginBottom: '0.25rem',
            flexShrink: 0
          }}>
            {type === 'password' ? <BiLockOpen /> : <BiTrash />}
          </div>

          <h2 id="dialog-title" style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>{title}</h2>
          <p id="dialog-message" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.55', margin: 0 }}>{message}</p>

          <form onSubmit={handleSubmit} style={{ width: '100%', marginTop: '0.5rem' }}>
            {type === 'password' && (
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <input
                  ref={inputRef}
                  type="password"
                  className="form-input"
                  style={{ textAlign: 'center', fontSize: '1.05rem', letterSpacing: '0.15em' }}
                  placeholder={placeholder}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  required
                  autoComplete="current-password"
                  aria-label="Password"
                />
                {error && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem',
                    color: 'var(--danger)',
                    fontSize: '0.83rem',
                    fontWeight: 600,
                    marginTop: '0.5rem'
                  }} role="alert" aria-live="polite">
                    <BiErrorCircle /> {error}
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem', width: '100%' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                ref={firstBtnRef}
              >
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
