import React, { useState, useEffect } from 'react';
import {
  BiCog,
  BiCheckCircle,
  BiXCircle,
  BiShow,
  BiHide
} from 'react-icons/bi';
import api from '../../services/api';
import Toast from '../../components/Toast';

const SettingsPage = ({ onSettingsChange }) => {
  const [websiteName, setWebsiteName]           = useState('');
  const [logoUrl, setLogoUrl]                   = useState('');
  const [downloadPassword, setDownloadPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading]           = useState(true);
  const [saving, setSaving]             = useState(false);
  
  // Feedback
  const [toast, setToast] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      // The api.js will automatically attach the admin token, ensuring we get the download password
      const res = await api.get('/settings');
      if (res.data.success) {
        const data = res.data.data;
        setWebsiteName(data.websiteName || 'Acadex');
        setLogoUrl(data.logoUrl || '');
        setDownloadPassword(data.downloadPassword || 'student123');
      }
    } catch (err) {
      showToast('danger', 'Failed to retrieve website settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setError('');

    if (!websiteName.trim()) {
      setError('Website Name is required.');
      return;
    }

    if (!downloadPassword.trim()) {
      setError('Download security password cannot be empty.');
      return;
    }

    setSaving(true);
    try {
      const res = await api.put('/settings', {
        websiteName,
        logoUrl,
        downloadPassword
      });

      if (res.data.success) {
        showToast('success', 'System settings saved successfully');
        // Notify parent App component to refresh header title dynamically!
        if (onSettingsChange) {
          onSettingsChange(res.data.data);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save system settings.');
    } finally {
      setSaving(false);
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
        <p>Retrieving system configurations...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '720px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
        <BiCog size={22} style={{ color: 'var(--accent-primary)' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>Website Settings</h2>
      </div>

      {error && (
        <div className="alert alert-danger">
          <BiXCircle /> {error}
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="glass-card" style={{ padding: '2.5rem', borderRadius: 'var(--radius-md)' }}>
        
        {/* Website Name */}
        <div className="form-group">
          <label className="form-label">Website Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g., EduShare, College Library"
            value={websiteName}
            onChange={(e) => setWebsiteName(e.target.value)}
            required
            disabled={saving}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            This text controls the main header brand label and browser document title.
          </span>
        </div>

        {/* Logo Text/Title */}
        <div className="form-group">
          <label className="form-label">Branding Text Logo</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g., EduShare Hub"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            disabled={saving}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Optional alternative brand text used in specific UI layout banners.
          </span>
        </div>

        {/* Download Security Password */}
        <div className="form-group">
          <label className="form-label">Download Security Password</label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              className="form-input"
              style={{ paddingRight: '3rem' }}
              placeholder="Enter new download password"
              value={downloadPassword}
              onChange={(e) => setDownloadPassword(e.target.value)}
              required
              disabled={saving}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              style={{
                position: 'absolute',
                right: '0.875rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '1.2rem',
                display: 'flex',
                alignItems: 'center',
                padding: '0.25rem'
              }}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <BiHide /> : <BiShow />}
            </button>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Students will be prompted to enter this exact security password whenever they attempt to download study materials.
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <button
            type="submit"
            className={`btn btn-primary ${saving ? 'btn-loading' : ''}`}
            style={{ padding: '0.85rem 2.5rem' }}
            disabled={saving}
          >
            {saving ? '' : 'Save Configuration'}
          </button>
        </div>

      </form>

      {/* Toast notifications */}
      <Toast toast={toast} />
    </div>
  );
};

export default SettingsPage;
