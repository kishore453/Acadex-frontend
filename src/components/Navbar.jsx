import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BiBookOpen, BiLogInCircle, BiLayout, BiMenu, BiX } from 'react-icons/bi';
import DarkModeToggle from './DarkModeToggle';
import logoImg from '../assets/clg logo.jpeg';

const Navbar = ({ websiteName = 'Acadex' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminLoggedIn = !!localStorage.getItem('adminToken');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo" onClick={closeMobileMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', zIndex: 101 }}>
        <img src={logoImg} alt="College Logo" style={{ height: '50px', objectFit: 'contain' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span className="hide-mobile" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: '1.2', textTransform: 'uppercase' }}>
            Shree Venkateshwara Hi-Tech Engineering College
          </span>
          <span style={{ fontSize: '1.4rem', color: 'var(--accent-primary)', lineHeight: '1.2' }}>
            {websiteName}
          </span>
        </div>
      </Link>

      <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Toggle navigation">
        {isMobileMenuOpen ? <BiX size={28} /> : <BiMenu size={28} />}
      </button>

      <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
        {location.pathname === '/' && (
          <>
            <a href="#materials" className="nav-link" onClick={closeMobileMenu}>Materials</a>
          </>
        )}

        <div className="mobile-theme-wrapper">
          <span className="mobile-only-text">Theme: </span>
          <DarkModeToggle />
        </div>

        {location.pathname !== '/login' && (
          isAdminLoggedIn ? (
            <Link to="/admin/dashboard" className="btn btn-primary" onClick={closeMobileMenu}>
              <BiLayout />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link to="/login" className="btn btn-secondary" onClick={closeMobileMenu}>
              <BiLogInCircle />
              <span>Staff Login</span>
            </Link>
          )
        )}
      </div>

      {isMobileMenuOpen && <div className="modal-overlay" onClick={closeMobileMenu} style={{ zIndex: 99 }} />}
    </nav>
  );
};

export default Navbar;
