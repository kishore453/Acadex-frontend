import React, { useEffect, useState } from 'react';
import { BiSun, BiMoon } from 'react-icons/bi';

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="theme-toggle"
      aria-label="Toggle dark mode"
    >
      {darkMode ? <BiSun style={{ color: 'var(--warning)' }} /> : <BiMoon style={{ color: 'var(--text-secondary)' }} />}
    </button>
  );
};

export default DarkModeToggle;
