import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  BiEdit,
  BiTrash,
  BiShow,
  BiPlus,
  BiSearch,
  BiFilterAlt,
  BiChevronLeft,
  BiChevronRight,
  BiCheckCircle,
  BiXCircle,
  BiBookOpen
} from 'react-icons/bi';
import api from '../../services/api';
import Dialog from '../../components/Dialog';
import EmptyState from '../../components/EmptyState';
import Toast from '../../components/Toast';
import { DEPARTMENTS, SEMESTERS, YEARS } from '../../constants';

const ManageMaterials = () => {
  const navigate = useNavigate();

  // State lists
  const [materials, setMaterials] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedSem, setSelectedSem] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Modal / Feedback state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [activeMaterial, setActiveMaterial] = useState(null);
  const [toast, setToast] = useState(null);

  const departments = DEPARTMENTS;
  const semesters   = SEMESTERS;

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchMaterials();
  }, [selectedCategory, selectedDept, selectedSem, selectedStatus, page]);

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

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 8,
        isAdmin: 'true'
      };
      if (search)          params.search   = search;
      if (selectedCategory) params.category  = selectedCategory;
      if (selectedDept)     params.department = selectedDept;
      if (selectedSem)      params.semester   = selectedSem;
      if (selectedStatus)   params.status     = selectedStatus;

      const res = await api.get('/materials', { params });
      if (res.data.success) {
        setMaterials(res.data.data);
        setTotalPages(res.data.pagination.pages);
      }
    } catch (err) {
      showToast('danger', 'Failed to retrieve materials list');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchMaterials();
  };

  const triggerDeletePrompt = (material) => {
    setActiveMaterial(material);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const res = await api.delete(`/materials/${activeMaterial._id}`);
      if (res.data.success) {
        setIsDeleteOpen(false);
        showToast('success', 'Study material deleted successfully');
        fetchMaterials();
      }
    } catch (err) {
      showToast('danger', err.response?.data?.message || 'Failed to delete material');
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>Manage Study Materials</h2>
        <Link to="/admin/upload" className="btn btn-primary">
          <BiPlus /> Upload New Material
        </Link>
      </div>

      {/* Filter and Search Panel */}
      <div className="glass-card" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.75rem' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '0.875rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          <div className="search-box" style={{ flexGrow: 1, boxShadow: 'none', minWidth: '200px' }}>
            <BiSearch size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search title, subject or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search materials"
            />
          </div>
          <button type="submit" className="btn btn-secondary">
            Apply Search
          </button>
        </form>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.875rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ fontSize: '0.78rem' }}>Category</label>
            <select
              className="form-input"
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ fontSize: '0.78rem' }}>Department</label>
            <select
              className="form-input"
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              value={selectedDept}
              onChange={(e) => { setSelectedDept(e.target.value); setPage(1); }}
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ fontSize: '0.78rem' }}>Semester</label>
            <select
              className="form-input"
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              value={selectedSem}
              onChange={(e) => { setSelectedSem(e.target.value); setPage(1); }}
            >
              <option value="">All Semesters</option>
              {semesters.map((sem) => (
                <option key={sem} value={sem}>{sem}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ fontSize: '0.78rem' }}>Status</label>
            <select
              className="form-input"
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setPage(1); }}
            >
              <option value="">All Statuses</option>
              <option value="Active">Active Only</option>
              <option value="Inactive">Inactive Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Materials Table List */}
      {loading ? (
        <div className="page-loader" style={{ minHeight: '30vh' }}>
          <div className="spinner" />
          <p>Loading catalog data...</p>
        </div>
      ) : materials.length === 0 ? (
        <EmptyState
          title="No materials uploaded"
          description="Click the Upload button at the top to add your first course material."
        />
      ) : (
        <>
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Subject</th>
                  <th>Category</th>
                  <th>Department &amp; Sem</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {materials.map((item) => (
                  <tr key={item._id}>
                    <td style={{ fontWeight: 700, color: 'var(--text-primary)', maxWidth: '200px' }}>
                      <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.title}
                      </span>
                    </td>
                    <td style={{ maxWidth: '140px' }}>
                      <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.subject}
                      </span>
                    </td>
                    <td>
                      <span className="badge" style={{ background: 'var(--accent-glow)', color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>
                        {item.category?.name || 'Material'}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.875rem', fontWeight: 600, maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {Array.isArray(item.department) ? item.department.join(', ') : item.department}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{item.semester}</div>
                    </td>
                    <td>
                      <span className={`badge ${item.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'flex-end' }}>
                        <button
                          className="btn btn-secondary btn-icon"
                          style={{ padding: '0.4rem', fontSize: '1rem' }}
                          title="Preview material"
                          aria-label={`Preview ${item.title}`}
                          onClick={() => navigate(`/material/${item._id}`)}
                        >
                          <BiShow />
                        </button>
                        <button
                          className="btn btn-secondary btn-icon"
                          style={{ padding: '0.4rem', fontSize: '1rem', color: 'var(--accent-primary)' }}
                          title="Edit material"
                          aria-label={`Edit ${item.title}`}
                          onClick={() => navigate(`/admin/edit/${item._id}`)}
                        >
                          <BiEdit />
                        </button>
                        <button
                          className="btn btn-secondary btn-icon"
                          style={{ padding: '0.4rem', fontSize: '1rem', color: 'var(--danger)' }}
                          title="Delete material"
                          aria-label={`Delete ${item.title}`}
                          onClick={() => triggerDeletePrompt(item)}
                        >
                          <BiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-secondary btn-icon"
                disabled={page === 1}
                onClick={() => setPage(p => Math.max(p - 1, 1))}
                aria-label="Previous page"
              >
                <BiChevronLeft size={18} />
              </button>
              <span style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                Page {page} of {totalPages}
              </span>
              <button
                className="btn btn-secondary btn-icon"
                disabled={page === totalPages}
                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                aria-label="Next page"
              >
                <BiChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      <Dialog
        isOpen={isDeleteOpen}
        type="confirm"
        title="Confirm File Deletion"
        message={`Are you sure you want to permanently delete "${activeMaterial?.title}"? This will remove the file from storage and clear its download history logs.`}
        onSubmit={handleDeleteConfirm}
        onClose={() => setIsDeleteOpen(false)}
      />

      {/* Toast Notifications */}
      <Toast toast={toast} />
    </div>
  );
};

export default ManageMaterials;
