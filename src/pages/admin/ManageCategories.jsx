import React, { useState, useEffect } from 'react';
import {
  BiPlus,
  BiEdit,
  BiTrash,
  BiCheckCircle,
  BiXCircle,
  BiGridAlt
} from 'react-icons/bi';
import api from '../../services/api';
import Dialog from '../../components/Dialog';
import Toast from '../../components/Toast';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [catName, setCatName] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Modals & Feedback
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get('/categories');
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (err) {
      showToast('danger', 'Failed to retrieve categories');
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!catName.trim()) {
      setError('Category name cannot be empty');
      return;
    }

    setFormLoading(true);
    try {
      let res;
      if (editingId) {
        // Edit Mode
        res = await api.put(`/categories/${editingId}`, { name: catName });
      } else {
        // Create Mode
        res = await api.post('/categories', { name: catName });
      }

      if (res.data.success) {
        showToast('success', editingId ? 'Category updated successfully' : 'Category created successfully');
        setCatName('');
        setEditingId(null);
        fetchCategories();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save category. It may already exist.');
    } finally {
      setFormLoading(false);
    }
  };

  const startEdit = (cat) => {
    setError('');
    setCatName(cat.name);
    setEditingId(cat._id);
  };

  const cancelEdit = () => {
    setError('');
    setCatName('');
    setEditingId(null);
  };

  const triggerDelete = (cat) => {
    setActiveCategory(cat);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const res = await api.delete(`/categories/${activeCategory._id}`);
      if (res.data.success) {
        setIsDeleteOpen(false);
        showToast('success', 'Category deleted successfully');
        if (editingId === activeCategory._id) {
          cancelEdit();
        }
        fetchCategories();
      }
    } catch (err) {
      showToast('danger', err.response?.data?.message || 'Failed to delete category');
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
        <BiGridAlt size={24} style={{ color: 'var(--accent-primary)' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Manage Categories</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }} className="categories-grid">
        
        {/* Left Column: Form */}
        <div>
          <div className="glass-card" style={{ padding: '2rem', borderRadius: 'var(--radius-md)', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.25rem' }}>
              {editingId ? 'Edit Category' : 'Add New Category'}
            </h3>

            {error && (
              <div style={{
                padding: '0.6rem 0.8rem',
                background: 'rgba(239, 68, 68, 0.1)',
                color: 'var(--danger)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}>
                <BiXCircle /> {error}
              </div>
            )}

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Category Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Question Papers, Lecture Slides"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  required
                  disabled={formLoading}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ flexGrow: 1 }}
                    onClick={cancelEdit}
                    disabled={formLoading}
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flexGrow: 2 }}
                  disabled={formLoading}
                >
                  {formLoading ? 'Saving...' : editingId ? 'Update' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: List Table */}
        <div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                border: '3px solid var(--accent-glow)',
                borderTopColor: 'var(--accent-primary)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 1rem'
              }} />
              <p style={{ color: 'var(--text-secondary)' }}>Loading categories...</p>
            </div>
          ) : categories.length === 0 ? (
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No categories exist. Create one using the form on the left.
            </div>
          ) : (
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Category Name</th>
                    <th>URL Slug</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat._id}>
                      <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        {cat.name}
                      </td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {cat.slug}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button
                            className="btn btn-secondary btn-icon"
                            style={{ padding: '0.4rem', fontSize: '1.1rem', color: 'var(--accent-primary)' }}
                            title="Edit"
                            onClick={() => startEdit(cat)}
                          >
                            <BiEdit />
                          </button>
                          <button
                            className="btn btn-secondary btn-icon"
                            style={{ padding: '0.4rem', fontSize: '1.1rem', color: 'var(--danger)' }}
                            title="Delete"
                            onClick={() => triggerDelete(cat)}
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
          )}
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      <Dialog
        isOpen={isDeleteOpen}
        type="confirm"
        title="Confirm Category Deletion"
        message={`Are you sure you want to delete the "${activeCategory?.name}" category? Files tagged with this category will not be deleted, but they will lose their category tag association.`}
        onSubmit={handleDeleteConfirm}
        onClose={() => setIsDeleteOpen(false)}
      />

      {/* Toast popup */}
      <Toast toast={toast} />

      {/* Embedded CSS for responsive side layout */}
      <style>{`
        @media (max-width: 768px) {
          .categories-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ManageCategories;
