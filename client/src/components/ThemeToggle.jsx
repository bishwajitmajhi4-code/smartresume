import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('resume_theme') !== 'light';
  });

  useEffect(() => {
    document.body.classList.toggle('light-mode', !dark);
    localStorage.setItem('resume_theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      className="btn btn-ghost"
      onClick={() => setDark(d => !d)}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{ fontSize: '1.1rem', padding: '0.5rem' }}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
