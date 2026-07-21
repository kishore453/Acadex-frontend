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

const ViewMaterial = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [downloadPasswordError, setDownloadPasswordError] = useState('');
  const [toast, setToast] = useState(null);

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

      // Step 3: Trigger file download via direct anchor (single browser request, no double-count)
      const downloadUrl = `https://acadex-backend-76ch.onrender.com/api/download/${material._id}?password=${encodeURIComponent(password)}`;
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = material.fileName || 'material';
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
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid var(--accent-glow)',
          borderTopColor: 'var(--accent-primary)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Loading material preview...</p>
      </div>
    );
  }

  if (!material) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2>Material Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem' }}>The requested document could not be loaded or has been deleted.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  // Determine file type
  const fileUrl = material.fileUrl.toLowerCase();
  const isPdf = fileUrl.endsWith('.pdf');
  const isImage = fileUrl.endsWith('.jpg') || fileUrl.endsWith('.jpeg') || fileUrl.endsWith('.png') || fileUrl.endsWith('.webp') || fileUrl.endsWith('.gif');

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Back Link */}
      <button
        onClick={() => navigate(-1)}
        className="btn btn-secondary"
        style={{ marginBottom: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <BiChevronLeft size={20} />
        Back to Library
      </button>

      <div className="pdf-viewer-container">
        {/* Document Display Area */}
        <div>
          {isPdf ? (
            <iframe
              src={`https://acadex-backend-76ch.onrender.com${material.fileUrl}#toolbar=0`}
              className="pdf-frame"
              title={material.title}
            />
          ) : isImage ? (
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '2rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '400px'
            }}>
              <img
                src={`https://acadex-backend-76ch.onrender.com${material.fileUrl}`}
                alt={material.title}
                style={{ maxWidth: '100%', maxHeight: '600px', borderRadius: 'var(--radius-sm)', objectFit: 'contain' }}
              />
            </div>
          ) : (
            // Fallback for DOCX, PPTX, ZIP, etc.
            <div className="preview-fallback glass-card">
              <BiFile size={80} style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Preview not supported</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', fontSize: '0.9rem' }}>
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
          <span className="badge badge-success" style={{ marginBottom: '1rem' }}>
            {material.category?.name || 'Academic Material'}
          </span>
          
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', lineHeight: '1.3' }}>
            {material.title}
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {material.description || 'No description provided for this material.'}
          </p>

          <hr style={{ borderColor: 'var(--border-color)', margin: '1.5rem 0' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Subject</span>
              <span style={{ fontWeight: 700 }}>{material.subject}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Department</span>
              <span style={{ fontWeight: 700 }}>{Array.isArray(material.department) ? material.department.join(', ') : material.department}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Semester</span>
              <span style={{ fontWeight: 700 }}>{material.semester}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Academic Year</span>
              <span style={{ fontWeight: 700 }}>{material.year}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>File Name</span>
              <span style={{ fontWeight: 700, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '160px' }} title={material.fileName}>
                {material.fileName}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>File Size</span>
              <span style={{ fontWeight: 700 }}>{formatBytes(material.fileSize)}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Upload Date</span>
              <span style={{ fontWeight: 700 }}>
                {new Date(material.uploadDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}
              </span>
            </div>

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
