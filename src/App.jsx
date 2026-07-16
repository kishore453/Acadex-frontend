import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/student/Home';
import ViewMaterial from './pages/student/ViewMaterial';
import Login from './pages/Login';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import UploadMaterial from './pages/admin/UploadMaterial';
import ManageMaterials from './pages/admin/ManageMaterials';
import ManageCategories from './pages/admin/ManageCategories';
import SettingsPage from './pages/admin/SettingsPage';

// API instance
import api from './services/api';

function App() {
  const [settings, setSettings] = useState({
    websiteName: 'Acadex',
    logoUrl: ''
  });

  // Pull settings from backend on startup
  useEffect(() => {
    fetchGeneralSettings();
  }, []);

  const fetchGeneralSettings = async () => {
    try {
      const res = await api.get('/settings');
      if (res.data.success) {
        setSettings({
          websiteName: res.data.data.websiteName || 'Acadex',
          logoUrl: res.data.data.logoUrl || ''
        });
        
        // Dynamically update document head title
        document.title = res.data.data.websiteName || 'Acadex';
      }
    } catch (err) {
      console.error('Failed to load website settings', err);
    }
  };

  const handleSettingsUpdate = (updatedSettings) => {
    setSettings({
      websiteName: updatedSettings.websiteName || 'Acadex',
      logoUrl: updatedSettings.logoUrl || ''
    });
    document.title = updatedSettings.websiteName || 'Acadex';
  };

  // Student Shell Layout
  const StudentLayout = ({ children }) => (
    <div className="student-layout">
      <Navbar websiteName={settings.websiteName} />
      <div style={{ flexGrow: 1 }}>{children}</div>
      <Footer websiteName={settings.websiteName} />
    </div>
  );

  return (
    <BrowserRouter>
      <Routes>
        {/* Student/Public Routes */}
        <Route
          path="/"
          element={
            <StudentLayout>
              <Home settings={settings} />
            </StudentLayout>
          }
        />
        <Route
          path="/material/:id"
          element={
            <StudentLayout>
              <ViewMaterial />
            </StudentLayout>
          }
        />
        <Route
          path="/login"
          element={
            <StudentLayout>
              <Login />
            </StudentLayout>
          }
        />

        {/* Staff/Admin Portal Routes */}
        <Route path="/admin" element={<AdminLayout settings={settings} />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="upload" element={<UploadMaterial />} />
          <Route path="edit/:id" element={<UploadMaterial />} />
          <Route path="materials" element={<ManageMaterials />} />
          <Route path="categories" element={<ManageCategories />} />
          <Route
            path="settings"
            element={<SettingsPage onSettingsChange={handleSettingsUpdate} />}
          />
        </Route>

        {/* Catch-all Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
