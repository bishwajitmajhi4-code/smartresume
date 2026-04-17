import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Target, BarChart3, FileText, Zap, Shield } from 'lucide-react';

const features = [
  { icon: <Target size={28} />, title: 'ATS Score', desc: 'Get a precise match percentage powered by TF-IDF cosine similarity.' },
  { icon: <Sparkles size={28} />, title: 'AI Suggestions', desc: 'Receive actionable bullet-point improvements backed by NLP.' },
  { icon: <BarChart3 size={28} />, title: 'Skill Gap Analysis', desc: 'See exactly which skills are missing vs. what the role demands.' },
  { icon: <FileText size={28} />, title: 'Keyword Density', desc: 'Optimize keyword usage to pass automated ATS scanners.' },
  { icon: <Zap size={28} />, title: 'Instant Feedback', desc: 'Upload and get results in seconds — no waiting around.' },
  { icon: <Shield size={28} />, title: 'Privacy First', desc: 'Your resume data is processed securely and never shared.' },
];

export default function Home() {
  const user = JSON.parse(localStorage.getItem('resume_user') || 'null');

  return (
    <div className="animate-fade-in">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '6rem 0 4rem' }}>
        <div style={{ display: 'inline-block', background: 'rgba(0,242,254,0.08)', border: '1px solid rgba(0,242,254,0.2)', borderRadius: '20px', padding: '0.4rem 1rem', fontSize: '0.85rem', color: 'var(--accent-cyan)', marginBottom: '1.5rem' }}>
          ⚡ AI-Powered Resume Intelligence
        </div>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', maxWidth: '800px', margin: '0 auto 1.5rem' }}>
          Land your dream job with <span className="text-gradient">smarter resumes</span>
        </h1>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
          Upload your resume, paste a job description, and get an instant ATS score with skill gap analysis and AI-driven improvement suggestions.
        </p>
        <div className="flex justify-center gap-4">
          <Link to={user ? '/analyze' : '/register'} className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
            {user ? 'New Analysis' : 'Get Started Free'} →
          </Link>
          {!user && (
            <Link to="/login" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
              Sign In
            </Link>
          )}
        </div>
      </section>

      {/* Features Grid */}
      <section className="container" style={{ padding: '4rem 2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>
          Everything you need to <span className="text-gradient">beat the ATS</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {features.map((f, i) => (
            <div key={i} className="glass-panel" style={{ animationDelay: `${i * 0.1}s` }}>
              <div style={{ color: 'var(--accent-cyan)', marginBottom: '1rem' }}>{f.icon}</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: 'center', padding: '4rem 0 6rem' }}>
        <div className="glass-panel" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Ready to optimize your resume?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Join thousands of job seekers who boosted their ATS scores.</p>
          <Link to={user ? '/analyze' : '/register'} className="btn btn-primary">
            Start Analyzing →
          </Link>
        </div>
      </section>
    </div>
  );
}
