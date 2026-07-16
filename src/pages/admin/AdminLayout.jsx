import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import { BiMenu, BiBookOpen, BiHome } from 'react-icons/bi';
import Sidebar from '../../components/Sidebar';

const AdminLayout = ({ settings = {} }) => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Authenticate Admin
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="admin-layout">
      {/* Sidebar navigation */}
      <Sidebar
        websiteName={settings.websiteName}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Admin content wrapper */}
      <div className="admin-main">
        {/* Admin Header (especially for mobile viewports) */}
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '2rem',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '2.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ display: 'none', border: 'none', background: 'transparent' }}
              className="btn btn-secondary btn-icon mobile-hamburger"
              aria-label="Toggle menu"
            >
              <BiMenu size={24} />
            </button>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Staff Administration</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to="/" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <BiHome />
              <span className="hide-mobile">View Library</span>
            </Link>
          </div>
        </header>

        {/* Nested Routing Render */}
        <Outlet />
      </div>

      {/* Styling specific to header mobile burger */}
      <style>{`
        .mobile-hamburger {
          display: none;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: var(--radius-sm);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
        }
        .hide-mobile {
          display: inline;
        }
        @media (max-width: 992px) {
          .mobile-hamburger {
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .hide-mobile {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;
