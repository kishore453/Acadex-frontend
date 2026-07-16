import React from 'react';
import { BiBookOpen, BiLogoFacebook, BiLogoTwitter, BiLogoLinkedin, BiLogoInstagram } from 'react-icons/bi';
import logoImg from '../assets/clg logo.jpeg';

const Footer = ({ websiteName = 'Acadex' }) => {
  return (
    <footer className="footer" style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 2rem 2rem',
      marginTop: 'auto'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem'
      }}>
        {/* Brand Section */}
        <div className="footer-brand">
          <div className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', textDecoration: 'none' }}>
            <img src={logoImg} alt="College Logo" style={{ height: '40px', objectFit: 'contain' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: '1.2', textTransform: 'uppercase' }}>
                Shree Venkateshwara Hi-Tech Engineering College
              </span>
              <span style={{ fontSize: '1.2rem', color: 'var(--accent-primary)', lineHeight: '1.2', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
                {websiteName}
              </span>
            </div>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
            Empowering students with a centralized platform for discovering, accessing, and sharing quality educational materials.
          </p>
          <div className="social-links" style={{ display: 'flex', gap: '1rem' }}>
            <a href="https://www.facebook.com/groups/269690583108157" className="btn-icon" aria-label="Facebook"><BiLogoFacebook /></a>
            <a href="https://www.linkedin.com/school/shree-venkateshwara-hi-tech-engineering-college/" className="btn-icon" aria-label="LinkedIn"><BiLogoLinkedin /></a>
            <a href="https://www.instagram.com/shreevenkateshwaragobi/?__pwa=1" className="btn-icon" aria-label="Instagram"><BiLogoInstagram /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><a href="#materials" className="nav-link" style={{ fontWeight: 400 }}>Browse Materials</a></li>
          </ul>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid var(--border-color)',
        paddingTop: '2rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.9rem'
      }}>
        <p>&copy; {new Date().getFullYear()} {websiteName}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
