import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  BiChevronLeft,
  BiDownload,
  BiFile,
  BiCheckCircle,
  BiXCircle,
  BiCalendar,
  BiBadge,
  BiLayer
} from 'react-icons/bi';
import api from '../../services/api';
import Dialog from '../../components/Dialog';
import Toast from '../../components/Toast';

const BACKEND = 'https://acadex-backend-76ch.onrender.com';

const ViewMaterial = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [downloadPasswordError, setDownloadPasswordError] = useState('');
  const [toast, setToast] = useState(null);
  const [iframeLoading, setIframeLoading] = useState(true);

  useEffect(() => {
    fetchMaterialDetails();
  }, [id]);

  const fetchMaterialDetails = async () => {
    try {
      const res = await api.get(`/materials/${id}`);
      if (res.data.success) {
        setMaterial(res.data.data);
      }
    } catch (err) {
      showToast('danger', 'Failed to retrieve material details');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPasswordSubmit = async (password) => {
    try {
      // Step 1: Track download — verifies password, increments count, returns new count
      const trackRes = await api.post(`/download/track/${material._id}`, { password });

      if (!trackRes.data.success) {
        setDownloadPasswordError('Incorrect download password. Please try again.');
        return;
      }

      setIsDownloadOpen(false);
      showToast('success', 'Starting download...');

      // Step 2: Trigger file download via direct anchor (single browser request, no double-count)
      const downloadUrl = `${BACKEND}/api/download/${material._id}?password=${encodeURIComponent(password)}`;
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = material.fileName || 'material';
      a.rel = 'noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();

    } catch (err) {
      setDownloadPasswordError('Incorrect download password. Please try again.');
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner spinner-lg" />
        <p>Loading material preview...</p>
      </div>
    );
  }

  if (!material) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Material Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          The requested document could not be loaded or has been deleted.
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Return Home
        </button>
      </div>
    );
  }

  // Determine file type
  const fileUrl = material.fileUrl.toLowerCase();
  const isPdf    = fileUrl.endsWith('.pdf');
  const isImage  = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].some(ext => fileUrl.endsWith(ext));

  const MetaRow = ({ label, value }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', fontSize: '0.9rem', gap: '1rem' }}>
      <span style={{ color: 'var(--text-muted)', fontWeight: 600, flexShrink: 0 }}>{label}</span>
      <span style={{ fontWeight: 700, textAlign: 'right', wordBreak: 'break-word' }}>{value}</span>
    </div>
  );

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Back Link */}
      <button
        onClick={() => navigate(-1)}
        className="btn btn-secondary"
        style={{ marginBottom: '1.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <BiChevronLeft size={20} />
        Back to Library
      </button>

      <div className="pdf-viewer-container">
        {/* Document Display Area */}
        <div>
          {isPdf ? (
            <div className="pdf-frame-wrap">
              {/* Loading overlay for iframe */}
              {iframeLoading && (
                <div className="pdf-loading-overlay">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div className="spinner" />
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Loading document...</p>
                  </div>
                </div>
              )}
              <iframe
                src={`${BACKEND}${material.fileUrl}#toolbar=0`}
                className="pdf-frame"
                title={material.title}
                onLoad={() => setIframeLoading(false)}
              />
            </div>
          ) : isImage ? (
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '2rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '400px'
            }}>
              <img
                src={`${BACKEND}${material.fileUrl}`}
                alt={material.title}
                style={{ maxWidth: '100%', maxHeight: '70vh', borderRadius: 'var(--radius-sm)', objectFit: 'contain' }}
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : (
            // Fallback for DOCX, PPTX, ZIP, etc.
            <div className="preview-fallback glass-card">
              <BiFile size={72} style={{ color: 'var(--accent-primary)', marginBottom: '1.25rem' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.75rem' }}>Preview not supported</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '380px', fontSize: '0.9rem', marginBottom: '1.75rem', lineHeight: '1.6' }}>
                Files formatted as DOCX, PPTX, or ZIP documents cannot be previewed natively in the browser. Please download this material to view its contents.
              </p>
              <button className="btn btn-primary" onClick={() => setIsDownloadOpen(true)}>
                <BiDownload /> Download Material
              </button>
            </div>
          )}
        </div>

        {/* Metadata Details Column */}
        <div className="glass-card" style={{ padding: '2rem', height: 'fit-content' }}>
          <span className="badge badge-success" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
            {material.category?.name || 'Academic Material'}
          </span>
          
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.875rem', lineHeight: '1.35' }}>
            {material.title}
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.65', marginBottom: '1.5rem' }}>
            {material.description || 'No description provided for this material.'}
          </p>

          <hr style={{ borderColor: 'var(--border-color)', margin: '1.5rem 0', borderWidth: '1px', borderStyle: 'solid', borderBottom: 'none' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            <MetaRow label="Subject" value={material.subject} />
            <MetaRow label="Department" value={Array.isArray(material.department) ? material.department.join(', ') : material.department} />
            <MetaRow label="Semester" value={material.semester} />
            <MetaRow label="Academic Year" value={material.year} />
            <MetaRow
              label="File Name"
              value={
                <span title={material.fileName} style={{ maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'inline-block' }}>
                  {material.fileName}
                </span>
              }
            />
            <MetaRow label="File Size" value={formatBytes(material.fileSize)} />
            <MetaRow label="Upload Date" value={new Date(material.uploadDate).toLocaleDateString(undefined, { dateStyle: 'medium' })} />
          </div>

          <button
            className="btn btn-primary"
            onClick={() => setIsDownloadOpen(true)}
            style={{ width: '100%', marginTop: '2rem' }}
          >
            <BiDownload /> Download Material
          </button>
        </div>
      </div>

      {/* Download Password Modal */}
      <Dialog
        isOpen={isDownloadOpen}
        type="password"
        title="Security Access Required"
        message={`Enter the password below to download "${material.title}".`}
        placeholder="Enter password..."
        error={downloadPasswordError}
        onSubmit={handleDownloadPasswordSubmit}
        onClose={() => setIsDownloadOpen(false)}
      />

      {/* Toast Notification */}
      <Toast toast={toast} />
    </div>
  );
};

export default ViewMaterial;
