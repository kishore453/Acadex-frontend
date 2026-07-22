import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BiBookOpen, BiLogInCircle, BiLayout, BiMenu, BiX } from 'react-icons/bi';
import DarkModeToggle from './DarkModeToggle';
import logoImg from '../assets/clg logo.jpeg';

const Navbar = ({ websiteName = 'Acadex' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminLoggedIn = !!localStorage.getItem('adminToken');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Close menu on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);
  const closeMobileMenu  = () => setIsMobileMenuOpen(false);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      {/* Logo / Brand */}
      <Link
        to="/"
        className="nav-logo"
        onClick={closeMobileMenu}
        aria-label={`${websiteName} - Home`}
      >
        <img src={logoImg} alt="College Logo" style={{ height: '46px', width: 'auto', objectFit: 'contain' }} />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
          <span className="hide-mobile" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
            Shree Venkateshwara Hi-Tech Engineering College
          </span>
          <span style={{ fontSize: '1.35rem', color: 'var(--accent-primary)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
            {websiteName}
          </span>
        </div>
      </Link>

      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={toggleMobileMenu}
        aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMobileMenuOpen}
        aria-controls="nav-links"
      >
        {isMobileMenuOpen ? <BiX size={26} /> : <BiMenu size={26} />}
      </button>

      {/* Nav links */}
      <div
        id="nav-links"
        className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}
        role="menubar"
      >
        {location.pathname === '/' && (
          <a href="#materials" className="nav-link" onClick={closeMobileMenu} role="menuitem">
            Materials
          </a>
        )}

        <div className="mobile-theme-wrapper" role="menuitem">
          <span className="mobile-only-text">Theme:</span>
          <DarkModeToggle />
        </div>

        {location.pathname !== '/login' && (
          isAdminLoggedIn ? (
            <Link to="/admin/dashboard" className="btn btn-primary" onClick={closeMobileMenu} role="menuitem">
              <BiLayout />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link to="/login" className="btn btn-secondary" onClick={closeMobileMenu} role="menuitem">
              <BiLogInCircle />
              <span>Staff Login</span>
            </Link>
          )
        )}
      </div>

      {/* Mobile overlay backdrop */}
      {isMobileMenuOpen && (
        <div
          className="modal-overlay"
          onClick={closeMobileMenu}
          style={{ zIndex: 48, background: 'rgba(0,0,0,0.3)', backdropFilter: 'none' }}
          aria-hidden="true"
        />
      )}
    </nav>
  );
};

export default Navbar;
