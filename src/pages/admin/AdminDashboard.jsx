import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BiFolder,
  BiCategory,
  BiCloudUpload,
  BiGlobe,
  BiFile,
  BiTimeFive,
  BiCog
} from 'react-icons/bi';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalMaterials: 0,
    totalCategories: 0,
    recentUploads: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get('/materials/stats');
      if (res.data.success) {
        setStats(res.data.stats);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const cardItems = [
    {
      title: 'Total Materials',
      value: stats.totalMaterials,
      icon: BiFolder,
      color: 'var(--accent-primary)'
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: BiCategory,
      color: 'var(--success)'
    },
    {
      title: 'Recent Uploads',
      value: stats.recentUploads.length,
      icon: BiCloudUpload,
      color: 'var(--danger)'
    }
  ];

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
        <p>Loading dashboard statistics...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Dashboard Stat Cards */}
      <div className="dashboard-grid">
        {cardItems.map((card, idx) => (
          <div key={idx} className="glass-card stat-card">
            <div className="stat-info">
              <h3>{card.title}</h3>
              <p>{card.value}</p>
            </div>
            <div className="stat-icon" style={{ background: `${card.color}18`, color: card.color }}>
              <card.icon size={26} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Uploads & Quick Actions — responsive via CSS class */}
      <div className="dashboard-subgrids">

        {/* Recent Uploads Card */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <BiCloudUpload size={20} style={{ color: 'var(--accent-primary)' }} />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0 }}>Recent Uploads</h2>
          </div>

          {stats.recentUploads.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No study materials uploaded yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {stats.recentUploads.map((material) => (
                <div key={material._id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.875rem',
                  padding: '0.875rem',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'var(--transition-fast)'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--accent-glow)',
                    color: 'var(--accent-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.15rem',
                    flexShrink: 0
                  }}>
                    <BiFile />
                  </div>
                  <div style={{ flexGrow: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '0.2rem' }}>
                      {material.title}
                    </h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {Array.isArray(material.department) ? material.department.join(', ') : material.department} &bull; {material.semester}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem', flexShrink: 0 }}>
                    <BiTimeFive />
                    {new Date(material.uploadDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions Card */}
        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <BiGlobe size={20} style={{ color: 'var(--accent-primary)' }} />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0 }}>Quick Actions</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
            <Link to="/admin/upload" className="btn btn-primary" style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
              <BiCloudUpload /> Upload
            </Link>
            <Link to="/admin/materials" className="btn btn-secondary" style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
              <BiFolder /> Manage
            </Link>
            <Link to="/admin/categories" className="btn btn-secondary" style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
              <BiCategory /> Categories
            </Link>
            <Link to="/admin/settings" className="btn btn-secondary" style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
              <BiCog /> Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
