import React from 'react';
import { BiLogoFacebook, BiLogoLinkedin, BiLogoInstagram } from 'react-icons/bi';
import logoImg from '../assets/clg logo.jpeg';

const Footer = ({ websiteName = 'Acadex' }) => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '3.5rem 0 2rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem'
        }}>
          {/* Brand Section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img src={logoImg} alt="College Logo" style={{ height: '40px', width: 'auto', objectFit: 'contain', flexShrink: 0 }} />
              <div style={{ lineHeight: 1.2 }}>
                <span style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                  Shree Venkateshwara Hi-Tech Engineering College
                </span>
                <span style={{ display: 'block', fontSize: '1.15rem', color: 'var(--accent-primary)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
                  {websiteName}
                </span>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.65', fontSize: '0.9rem' }}>
              Empowering students with a centralized platform for discovering, accessing, and sharing quality educational materials.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href="https://www.facebook.com/groups/269690583108157"
                className="btn-icon"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer noopener"
                style={{ fontSize: '1.15rem' }}
              >
                <BiLogoFacebook />
              </a>
              <a
                href="https://www.linkedin.com/school/shree-venkateshwara-hi-tech-engineering-college/"
                className="btn-icon"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer noopener"
                style={{ fontSize: '1.15rem' }}
              >
                <BiLogoLinkedin />
              </a>
              <a
                href="https://www.instagram.com/shreevenkateshwaragobi/?__pwa=1"
                className="btn-icon"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer noopener"
                style={{ fontSize: '1.15rem' }}
              >
                <BiLogoInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1.25rem', fontWeight: 700 }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li>
                <a href="#materials" className="nav-link" style={{ fontWeight: 500, fontSize: '0.9rem' }}>
                  Browse Materials
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1.5rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.85rem'
        }}>
          <p>&copy; {new Date().getFullYear()} {websiteName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
