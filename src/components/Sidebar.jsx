import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BiLayout,
  BiCloudUpload,
  BiFolder,
  BiCategory,
  BiCog,
  BiLogOut,
  BiHome,
  BiBookOpen
} from 'react-icons/bi';
import DarkModeToggle from './DarkModeToggle';
import logoImg from '../assets/clg logo.jpeg';

const Sidebar = ({ websiteName = 'Acadex', isOpen, setIsOpen }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/');
    window.location.reload();
  };

  const navItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: BiLayout },
    { to: '/admin/upload', label: 'Upload Material', icon: BiCloudUpload },
    { to: '/admin/materials', label: 'Manage Materials', icon: BiFolder },
    { to: '/admin/categories', label: 'Categories', icon: BiCategory },
    { to: '/admin/settings', label: 'Settings', icon: BiCog }
  ];

  return (
    <>
      {/* Mobile Sidebar overlay */}
      {isOpen && (
        <div
          className="modal-overlay"
          style={{ zIndex: 35, background: 'rgba(0, 0, 0, 0.4)' }}
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2.5rem' }}>
          <div className="sidebar-logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>
            <img src={logoImg} alt="College Logo" style={{ height: '40px', objectFit: 'contain' }} />
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: '1.2', textTransform: 'uppercase' }}>
              Shree Venkateshwara Hi-Tech Engineering College
            </span>
            <span style={{ fontSize: '1.2rem', color: 'var(--accent-primary)', lineHeight: '1.2' }}>{websiteName}</span>
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>
            Staff Panel
          </div>
        </div>

        <ul className="sidebar-menu">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Theme</span>
            <DarkModeToggle />
          </div>

          <button
            onClick={() => {
              setIsOpen(false);
              navigate('/');
            }}
            className="sidebar-link"
            style={{ width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex' }}
          >
            <BiHome size={20} />
            <span>Student View</span>
          </button>

          <button
            onClick={handleLogout}
            className="sidebar-link"
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: 'var(--danger)',
              display: 'flex'
            }}
          >
            <BiLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
