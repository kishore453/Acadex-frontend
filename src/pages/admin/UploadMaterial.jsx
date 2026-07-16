import React, { useState, useEffect, useRef } from 'react';
import { useNavigate as useNav, useParams as usePar, Link } from 'react-router-dom';
import {
  BiCloudUpload,
  BiArrowBack,
  BiCheckCircle,
  BiXCircle,
  BiFile,
  BiImage
} from 'react-icons/bi';

import api from '../../services/api';
import { DEPARTMENTS, SEMESTERS, YEARS } from '../../constants';
import Toast from '../../components/Toast';

const UploadMaterial = () => {
  const navigate = useNav();
  const { id } = usePar(); // If present, we are in Edit Mode
  const isEditMode = !!id;

  // Form states
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [department, setDepartment] = useState([]); // multi-select array
  const [semester, setSemester] = useState('');
  const [year, setYear] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Active');
  const [file, setFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);

  // File names for UI display
  const [fileName, setFileName] = useState('');
  const [thumbName, setThumbName] = useState('');

  // Dropdowns lists
  const [categories, setCategories] = useState([]);
  const departments = DEPARTMENTS;
  const semesters = SEMESTERS;
  const years = YEARS;

  // Department dropdown open/close
  const [deptOpen, setDeptOpen] = useState(false);
  const deptRef = useRef(null);

  // Close department dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (deptRef.current && !deptRef.current.contains(e.target)) {
        setDeptOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // App feedback
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories();
    if (isEditMode) {
      fetchMaterialDetails();
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (err) {
      showToast('danger', 'Failed to retrieve categories');
    }
  };

  const fetchMaterialDetails = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/materials/${id}`);
      if (res.data.success) {
        const doc = res.data.data;
        setTitle(doc.title);
        setSubject(doc.subject);
        setDepartment(
          Array.isArray(doc.department) ? doc.department : (doc.department ? [doc.department] : [])
        );
        setSemester(doc.semester);
        setYear(doc.year);
        setCategory(doc.category?._id || doc.category || '');
        setDescription(doc.description || '');
        setStatus(doc.status || 'Active');
        setFileName(doc.fileName || '');
        setThumbName(doc.thumbnailUrl ? 'Current Thumbnail' : '');
      }
    } catch (err) {
      showToast('danger', 'Failed to retrieve material details');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      const ext = selected.name.substring(selected.name.lastIndexOf('.')).toLowerCase();
      if (!['.pdf', '.docx', '.ppt', '.pptx', '.zip'].includes(ext)) {
        setError('Unsupported document file format. Only PDF, DOCX, PPT, PPTX, and ZIP are allowed.');
        setFile(null);
        setFileName('');
        return;
      }
      
      // Check if file size exceeds 1GB (1024 * 1024 * 1024 bytes)
const MAX_FILE_SIZE = 1024 * 1024 * 1024; // 1 GB

if (selected.size > MAX_FILE_SIZE) {
  setError('File size exceeds the maximum limit of 1GB.');
  setFile(null);
  setFileName('');
  return;

      }

      setError('');
      setFile(selected);
      setFileName(selected.name);
    }
  };

  const handleThumbChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      const ext = selected.name.substring(selected.name.lastIndexOf('.')).toLowerCase();
      if (!['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) {
        setError('Unsupported thumbnail format. Only JPG, JPEG, PNG, WEBP, and GIF images are allowed.');
        setThumbnail(null);
        setThumbName('');
        return;
      }
      setError('');
      setThumbnail(selected);
      setThumbName(selected.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Check required fields
    if (!title || !subject || department.length === 0 || !semester || !year || !category) {
      setError('Please fill in all required fields including at least one department.');
      return;
    }

    if (!isEditMode && !file) {
      setError('Please upload a study material file (PDF, DOCX, PPT, PPTX, or ZIP).');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('title', title);
    formData.append('subject', subject);
    formData.append('department', JSON.stringify(department));
    formData.append('semester', semester);
    formData.append('year', year);
    formData.append('category', category);
    formData.append('description', description);
    formData.append('status', status);
    
    if (file) formData.append('file', file);
    if (thumbnail) formData.append('thumbnail', thumbnail);

    try {
      let res;
      if (isEditMode) {
        res = await api.put(`/materials/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        res = await api.post('/materials', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      if (res.data.success) {
        showToast('success', isEditMode ? 'Material updated successfully' : 'Material uploaded successfully');
        setTimeout(() => navigate('/admin/materials'), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit form. Check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
          {isEditMode ? 'Edit Study Material' : 'Upload Study Material'}
        </h2>
        <button className="btn btn-secondary" onClick={() => navigate('/admin/materials')}>
          <BiArrowBack /> Back to Management
        </button>
      </div>

      {error && (
        <div style={{
          padding: '0.75rem 1rem',
          background: 'rgba(239, 68, 68, 0.1)',
          color: 'var(--danger)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.85rem',
          fontWeight: 600,
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <BiXCircle /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem', borderRadius: 'var(--radius-md)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-grid">
          
          {/* Title */}
          <div className="form-group">
            <label className="form-label">Material Title *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Data Structures Chapter 1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Subject */}
          <div className="form-group">
            <label className="form-label">Subject *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Computer Programming"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          {/* Department - Click-to-open dropdown multi-select */}
          <div className="form-group" style={{ gridColumn: 'span 2', position: 'relative' }} ref={deptRef}>
            <label className="form-label">
              Department * <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.8rem' }}>(Select one or more)</span>
            </label>

            {/* Trigger — looks like the original select */}
            <div
              onClick={() => setDeptOpen(o => !o)}
              className="form-input"
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                userSelect: 'none',
                marginTop: '0.35rem'
              }}
            >
              <span style={{ color: department.length === 0 ? 'var(--text-muted)' : 'var(--text-primary)', fontSize: '0.9rem' }}>
                {department.length === 0
                  ? 'Select Department'
                  : department.join(', ')}
              </span>
              {/* Arrow icon */}
              <span style={{
                borderLeft: '5px solid transparent',
                borderRight: '5px solid transparent',
                borderTop: `5px solid var(--text-muted)`,
                display: 'inline-block',
                transform: deptOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
                flexShrink: 0
              }} />
            </div>

            {/* Dropdown list — only visible when open */}
            {deptOpen && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 2px)',
                left: 0,
                right: 0,
                border: '1.5px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-secondary)',
                maxHeight: '220px',
                overflowY: 'auto',
                zIndex: 999,
                boxShadow: '0 8px 24px rgba(0,0,0,0.18)'
              }}>
                {['All Departments', ...departments].map((dept, idx) => {
                  const isSelected = department.includes(dept);
                  return (
                    <label
                      key={dept}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.6rem 1rem',
                        borderBottom: idx < departments.length ? '1px solid var(--border-color)' : 'none',
                        background: isSelected ? 'var(--accent-glow)' : 'transparent',
                        color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        fontWeight: isSelected ? 700 : 500,
                        fontSize: '0.88rem',
                        transition: 'background 0.15s ease',
                        userSelect: 'none'
                      }}
                    >
                      <input
                        type="checkbox"
                        style={{ display: 'none' }}
                        checked={isSelected}
                        onChange={() => {
                          if (dept === 'All Departments') {
                            setDepartment(isSelected ? [] : ['All Departments']);
                          } else {
                            setDepartment(prev => {
                              const without = prev.filter(d => d !== 'All Departments');
                              return isSelected
                                ? without.filter(d => d !== dept)
                                : [...without, dept];
                            });
                          }
                        }}
                      />
                      {/* Round dot */}
                      <span style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                        background: isSelected ? 'var(--accent-primary)' : 'transparent',
                        flexShrink: 0,
                        transition: 'all 0.15s ease',
                        display: 'inline-block'
                      }} />
                      {dept}
                    </label>
                  );
                })}
              </div>
            )}

            {department.length === 0 && (
              <p style={{ fontSize: '0.78rem', color: 'var(--danger)', marginTop: '0.35rem' }}>
                Please select at least one department.
              </p>
            )}
          </div>


          {/* Category */}
          <div className="form-group">
            <label className="form-label">Category *</label>
            <select
              className="form-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Semester */}
          <div className="form-group">
            <label className="form-label">Semester *</label>
            <select
              className="form-input"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              required
            >
              <option value="">Select Semester</option>
              {semesters.map((sem) => (
                <option key={sem} value={sem}>{sem}</option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div className="form-group">
            <label className="form-label">Academic Year *</label>
            <select
              className="form-input"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              required
            >
              <option value="">Select Year</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <label className="form-label">Description</label>
            <textarea
              className="form-input"
              rows={4}
              placeholder="Provide a summary of what this document covers..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* Document Upload Zone */}
          <div className="form-group">
            <label className="form-label">Study Material Attachment (PDF/DOCX/PPT/ZIP) *</label>
            <div style={{ position: 'relative' }}>
              <input
                type="file"
                id="doc-upload"
                onChange={handleFileChange}
                style={{ display: 'none' }}
                accept=".pdf,.docx,.ppt,.pptx,.zip"
              />
              <label htmlFor="doc-upload" className="file-dropzone">
                <BiCloudUpload className="file-dropzone-icon" />
                <span style={{ fontWeight: 600 }}>Click to browse document file</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Supports PDF, DOCX, PPT, PPTX, ZIP (Max 1GB)
                </span>
                {fileName && (
                  <div style={{
                    marginTop: '0.5rem',
                    padding: '0.4rem 0.8rem',
                    background: 'var(--accent-glow)',
                    color: 'var(--accent-primary)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}>
                    <BiFile /> {fileName}
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Thumbnail Image Zone */}
          <div className="form-group">
            <label className="form-label">Card Cover Thumbnail (Optional)</label>
            <div style={{ position: 'relative' }}>
              <input
                type="file"
                id="thumb-upload"
                onChange={handleThumbChange}
                style={{ display: 'none' }}
                accept="image/*"
              />
              <label htmlFor="thumb-upload" className="file-dropzone">
                <BiCloudUpload className="file-dropzone-icon" />
                <span style={{ fontWeight: 600 }}>Click to browse image file</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Supports JPG, JPEG, PNG, WEBP, GIF
                </span>
                {thumbName && (
                  <div style={{
                    marginTop: '0.5rem',
                    padding: '0.4rem 0.8rem',
                    background: 'rgba(16, 185, 129, 0.1)',
                    color: 'var(--success)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}>
                    <BiImage /> {thumbName}
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Status */}
          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <label className="form-label">Material Catalog Status</label>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600 }}>
                <input
                  type="radio"
                  name="status"
                  value="Active"
                  checked={status === 'Active'}
                  onChange={() => setStatus('Active')}
                />
                Active (Visible to Students)
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600 }}>
                <input
                  type="radio"
                  name="status"
                  value="Inactive"
                  checked={status === 'Inactive'}
                  onChange={() => setStatus('Inactive')}
                />
                Inactive (Hidden from Students)
              </label>
            </div>
          </div>

        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2.5rem' }}>
          <Link to="/admin/materials" className="btn btn-secondary" style={{ padding: '0.85rem 2rem' }}>
            Cancel
          </Link>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ padding: '0.85rem 2rem' }}
            disabled={loading}
          >
            {loading ? 'Submitting Form...' : isEditMode ? 'Save Changes' : 'Upload Material'}
          </button>
        </div>
      </form>

      {/* Toast notifications */}
      <Toast toast={toast} />

      {/* Inline styles for responsive form */}
      <style>{`
        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr !important;
          }
          .form-group {
            grid-column: span 1 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default UploadMaterial;
