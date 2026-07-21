import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BiSearch, BiDownload, BiBookOpen, BiCalendar, BiGridAlt,
  BiFolder, BiChevronLeft, BiChevronRight, BiCheckCircle,
  BiXCircle, BiTrendingUp, BiFilterAlt, BiShieldQuarter,
  BiRocket, BiBrain, BiGroup, BiMessageRoundedDetail
} from 'react-icons/bi';
import api from '../../services/api';
import Dialog from '../../components/Dialog';
import heroImage1 from '../../assets/image 1.jpg.jpeg';
import heroImage2 from '../../assets/image 2.jpg.jpeg';
import heroImage3 from '../../assets/image 3.jpg.jpeg';
import heroImage4 from '../../assets/image 4.jpeg';
import EmptyState from '../../components/EmptyState';
import Toast from '../../components/Toast';
import { DEPARTMENTS, SEMESTERS, YEARS } from '../../constants';

const Home = ({ settings = {} }) => {
  const navigate = useNavigate();

  // Data states
  const [materials, setMaterials] = useState([]);
  const [popularMaterials, setPopularMaterials] = useState([]);
  const [categories, setCategories] = useState([]);
  
  // Search & Filter states
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedSem, setSelectedSem] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [sort, setSort] = useState('newest');
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Dialog & Toast states
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [activeMaterial, setActiveMaterial] = useState(null);
  const [downloadPasswordError, setDownloadPasswordError] = useState('');
  const [toast, setToast] = useState(null);

  // Filter options lists
  const departments = DEPARTMENTS;
  const semesters = SEMESTERS;
  const years = YEARS;

  // Slider states
  const heroImages = [heroImage1, heroImage2, heroImage3, heroImage4];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // Preload images
    heroImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetchCategories();
    fetchPopularMaterials();
  }, []);

  useEffect(() => {
    fetchMaterials();
  }, [selectedCategory, selectedDept, selectedSem, selectedYear, sort, page]);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (err) {
      showToast('danger', 'Failed to load categories');
    }
  };

  const fetchPopularMaterials = async () => {
    try {
      const res = await api.get('/materials?sort=popular&limit=3');
      if (res.data.success) {
        setPopularMaterials(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load popular materials', err);
    }
  };

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const params = {
        page, limit: 6, sort, isAdmin: 'false'
      };
      if (search) params.search = search;
      if (selectedCategory) params.category = selectedCategory;
      if (selectedDept) params.department = selectedDept;
      if (selectedSem) params.semester = selectedSem;
      if (selectedYear) params.year = selectedYear;

      const res = await api.get('/materials', { params });
      if (res.data.success) {
        setMaterials(res.data.data);
        setTotalPages(res.data.pagination.pages);
      }
    } catch (err) {
      showToast('danger', 'Failed to fetch materials catalog');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchMaterials();
    document.getElementById('materials').scrollIntoView({ behavior: 'smooth' });
  };

  const triggerDownloadPrompt = (material) => {
    setActiveMaterial(material);
    setDownloadPasswordError('');
    setIsDownloadOpen(true);
  };

  const handleDownloadPasswordSubmit = async (password) => {
    try {
      // Step 1: Track download — verifies password, increments count, returns new count
      const trackRes = await api.post(`/download/track/${activeMaterial._id}`, { password });

      if (!trackRes.data.success) {
        setDownloadPasswordError('Incorrect download password. Please try again.');
        return;
      }

      setIsDownloadOpen(false);
      showToast('success', 'Starting download...');

      // Step 2: Trigger direct file download via anchor
      const downloadUrl = `https://acadex-backend-76ch.onrender.com${activeMaterial._id}?password=${encodeURIComponent(password)}`;
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = activeMaterial.fileName || 'material';
      document.body.appendChild(a);
      a.click();
      a.remove();

      // Step 3: Refresh popular materials to reflect updated count
      setTimeout(() => fetchPopularMaterials(), 2000);

    } catch (err) {
      setDownloadPasswordError('Incorrect download password. Please try again.');
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getCategoryGradient = (catName = '') => {
    return 'var(--accent-light)'; // Simplified to use our theme color for missing thumbnails
  };

  return (
    <div className="main-content">
      {/* Hero Section */}
      <section className="hero-fullscreen">
        {heroImages.map((src, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url("${src}")` }}
            loading={index === 0 ? "eager" : "lazy"}
          ></div>
        ))}
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title animate-title">
            Shree Venkateshwara Hi-Tech Engineering College
          </h1>
          <p className="hero-desc animate-subtitle">
            Your Central Hub for Academic Resources.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-glow)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <BiShieldQuarter size={32} style={{ color: 'var(--accent-primary)' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: 800 }}>Secure Downloads</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Materials are protected to ensure exclusive access for our college students and staff.</p>
            </div>
            <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-glow)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <BiGridAlt size={32} style={{ color: 'var(--accent-primary)' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: 800 }}>Organized Catalog</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Easily find what you need filtered by department, semester, and academic year.</p>
            </div>
            <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-glow)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <BiRocket size={32} style={{ color: 'var(--accent-primary)' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: 800 }}>Instant Access</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Preview PDF and image documents directly in your browser without downloading.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section id="materials" style={{ padding: '5rem 0' }}>
        <div className="container">
          
          {/* Popular Materials Section */}
          {popularMaterials.length > 0 && !search && page === 1 && (
            <div style={{ marginBottom: '5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                <BiTrendingUp size={28} style={{ color: 'var(--accent-primary)' }} />
                <h2 style={{ fontSize: '2rem', marginBottom: 0 }}>Trending Downloads</h2>
              </div>
              
              <div className="materials-grid">
                {popularMaterials.map((material) => (
                  <div key={material._id} className="premium-card material-card" style={{ padding: 0 }}>
                    <div className="material-card-banner" style={{ background: material.thumbnailUrl ? 'none' : 'var(--accent-light)' }}>
                      {material.thumbnailUrl ? (
                        <img src={`https://acadex-backend-76ch.onrender.com${material.thumbnailUrl}`} alt={material.title} className="material-card-thumb" />
                      ) : (
                        <BiBookOpen className="material-card-icon" />
                      )}
                      <span className="material-card-tag">{material.category?.name || 'Material'}</span>
                    </div>
                    <div className="material-card-content">
                      <h3 className="material-card-title" style={{ height: '3.6em', overflow: 'hidden' }}>{material.title}</h3>
                      <div className="material-card-meta">
                        <div className="meta-item"><BiFolder /> <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{material.subject}</span></div>
                        <div className="meta-item"><BiCalendar /> <span>{new Date(material.uploadDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span></div>
                        <div className="meta-item" style={{ gridColumn: 'span 2', color: 'var(--accent-primary)', fontWeight: 600 }}>
                          {Array.isArray(material.department) ? material.department.join(', ') : material.department} ({material.semester})
                        </div>
                      </div>
                      <div className="material-card-actions">
                        <button className="btn btn-secondary" onClick={() => navigate(`/material/${material._id}`)}>View</button>
                        <button className="btn btn-primary" onClick={() => triggerDownloadPrompt(material)}><BiDownload /> Download</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BiGridAlt size={28} style={{ color: 'var(--accent-primary)' }} />
              <h2 style={{ fontSize: '2rem', marginBottom: 0 }}>Explore Catalog</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <BiFilterAlt style={{ color: 'var(--text-muted)' }} />
              <select className="form-input" style={{ padding: '0.5rem 1rem' }} value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="category-pills">
            <button className={`category-pill ${selectedCategory === '' ? 'active' : ''}`} onClick={() => { setSelectedCategory(''); setPage(1); }}>
              All Categories
            </button>
            {categories.map((cat) => (
              <button key={cat._id} className={`category-pill ${selectedCategory === cat._id ? 'active' : ''}`} onClick={() => { setSelectedCategory(cat._id); setPage(1); }}>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="premium-card" style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Department</label>
                <select className="form-input" value={selectedDept} onChange={(e) => { setSelectedDept(e.target.value); setPage(1); }}>
                  <option value="">All Departments</option>
                  {departments.map((dept) => <option key={dept} value={dept}>{dept}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Semester</label>
                <select className="form-input" value={selectedSem} onChange={(e) => { setSelectedSem(e.target.value); setPage(1); }}>
                  <option value="">All Semesters</option>
                  {semesters.map((sem) => <option key={sem} value={sem}>{sem}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Year</label>
                <select className="form-input" value={selectedYear} onChange={(e) => { setSelectedYear(e.target.value); setPage(1); }}>
                  <option value="">All Years</option>
                  {years.map((year) => <option key={year} value={year}>{year}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Catalog Grid */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '5rem' }}>
              <div style={{ width: '50px', height: '50px', border: '4px solid var(--accent-light)', borderTopColor: 'var(--accent-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }} />
              <p>Loading catalog...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : materials.length === 0 ? (
            <EmptyState title="No Materials Found" description="Try adjusting your search or filters to find what you're looking for." actionText="Clear Filters" onAction={() => { setSearch(''); setSelectedCategory(''); setSelectedDept(''); setSelectedSem(''); setSelectedYear(''); setSort('newest'); setPage(1); }} />
          ) : (
            <>
              <div className="materials-grid">
                {materials.map((material) => (
                  <div key={material._id} className="premium-card material-card" style={{ padding: 0 }}>
                    <div className="material-card-banner" style={{ background: material.thumbnailUrl ? 'none' : 'var(--accent-light)' }}>
                      {material.thumbnailUrl ? (
                        <img src={`https://acadex-backend-76ch.onrender.com${material.thumbnailUrl}`} alt={material.title} className="material-card-thumb" />
                      ) : (
                        <BiBookOpen className="material-card-icon" />
                      )}
                      <span className="material-card-tag">{material.category?.name || 'Material'}</span>
                    </div>
                    <div className="material-card-content">
                      <h3 className="material-card-title" style={{ height: '3.6em', overflow: 'hidden' }}>{material.title}</h3>
                      <div className="material-card-meta">
                        <div className="meta-item"><BiFolder /> <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{material.subject}</span></div>
                        <div className="meta-item"><BiCalendar /> <span>{new Date(material.uploadDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span></div>
                        <div className="meta-item" style={{ gridColumn: 'span 2', color: 'var(--accent-primary)', fontWeight: 600 }}>
                          {Array.isArray(material.department) ? material.department.join(', ') : material.department} ({material.semester})
                        </div>
                        <div className="meta-item" style={{ gridColumn: 'span 2', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          Size: {formatBytes(material.fileSize)}
                        </div>
                      </div>
                      <div className="material-card-actions">
                        <button className="btn btn-secondary" onClick={() => navigate(`/material/${material._id}`)}>View</button>
                        <button className="btn btn-primary" onClick={() => triggerDownloadPrompt(material)}><BiDownload /> Download</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '4rem' }}>
                  <button className="btn btn-icon" disabled={page === 1} onClick={() => setPage(p => Math.max(p - 1, 1))} style={{ opacity: page === 1 ? 0.5 : 1 }}>
                    <BiChevronLeft size={24} />
                  </button>
                  <span style={{ fontWeight: 600 }}>Page {page} of {totalPages}</span>
                  <button className="btn btn-icon" disabled={page === totalPages} onClick={() => setPage(p => Math.min(p + 1, totalPages))} style={{ opacity: page === totalPages ? 0.5 : 1 }}>
                    <BiChevronRight size={24} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Download Password Dialog */}
      <Dialog
        isOpen={isDownloadOpen}
        type="password"
        title="Download Protection"
        message={`Enter the security password to download "${activeMaterial?.title}".`}
        placeholder="Enter Download Password"
        error={downloadPasswordError}
        onSubmit={handleDownloadPasswordSubmit}
        onClose={() => setIsDownloadOpen(false)}
      />

      {/* Toasts */}
      <Toast toast={toast} />
    </div>
  );
};

export default Home;
