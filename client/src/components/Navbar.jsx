import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('resume_user') || 'null');

  const logout = () => {
    localStorage.removeItem('resume_token');
    localStorage.removeItem('resume_user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-brand">
          <span className="text-gradient">⚡ ResumeIQ</span>
        </Link>
        <div className="nav-links">
          <ThemeToggle />
          {user ? (
            <>
              <Link to="/dashboard" title="Dashboard"><LayoutDashboard size={18} /> <span>Dashboard</span></Link>
              <Link to="/analyze" title="New Analysis"><Sparkles size={18} /> <span>Analyze</span></Link>
              <button className="btn btn-ghost" onClick={logout} title="Logout">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
