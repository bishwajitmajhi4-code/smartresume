import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import { UserPlus } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await API.post('/auth/register', { name, email, password });
      localStorage.setItem('resume_token', res.data.token);
      localStorage.setItem('resume_user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '440px', margin: '4rem auto' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '0.5rem' }}>Create account</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Start optimizing your resume today</p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>Full Name</label>
          <input className="input-field" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required />

          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>Email</label>
          <input className="input-field" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />

          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>Password</label>
          <input className="input-field" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters" required minLength={6} />

          <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading}>
            <UserPlus size={18} /> {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent-cyan)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
