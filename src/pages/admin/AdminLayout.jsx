import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { BiMenu, BiHome } from 'react-icons/bi';
import Sidebar from '../../components/Sidebar';

const AdminLayout = ({ settings = {} }) => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Authenticate Admin
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Close sidebar on Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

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
        {/* Admin Header */}
        <header className="admin-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Hamburger - visibility is controlled by CSS class, not inline style */}
            <button
              onClick={() => setSidebarOpen(prev => !prev)}
              className="mobile-hamburger"
              aria-label="Toggle sidebar menu"
              aria-expanded={sidebarOpen}
            >
              <BiMenu size={22} />
            </button>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0 }}>Staff Administration</h1>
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
    </div>
  );
};

export default AdminLayout;
