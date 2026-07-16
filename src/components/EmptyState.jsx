import React from 'react';
import { BiFolderOpen } from 'react-icons/bi';

const EmptyState = ({
  icon: Icon = BiFolderOpen,
  title = 'No materials found',
  description = 'Try refining your search or filters to locate what you need.',
  actionText,
  onAction
}) => {
  return (
    <div className="empty-state">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: 'var(--accent-glow)',
        color: 'var(--accent-primary)',
        fontSize: '3rem',
        marginBottom: '1rem'
      }}>
        <Icon />
      </div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>{description}</p>
      {actionText && onAction && (
        <button className="btn btn-primary" onClick={onAction} style={{ marginTop: '1rem' }}>
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
