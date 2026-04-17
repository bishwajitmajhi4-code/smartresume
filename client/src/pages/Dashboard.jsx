import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import ScoreChart from '../components/ScoreChart';
import { PlusCircle, FileText, AlertTriangle, TrendingUp, Target, Award } from 'lucide-react';

export default function Dashboard() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/analyze').then(res => {
      if (res.data.success) setAnalyses(res.data.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const avgScore = analyses.length > 0
    ? Math.round(analyses.reduce((s, a) => s + a.matchScore, 0) / analyses.length)
    : 0;
  const bestScore = analyses.length > 0 ? Math.max(...analyses.map(a => a.matchScore)) : 0;
  const totalScans = analyses.length;
  const latestScore = analyses.length > 0 ? analyses[0].matchScore : 0;
  const prevScore = analyses.length > 1 ? analyses[1].matchScore : 0;
  const trend = analyses.length > 1 ? latestScore - prevScore : 0;

  if (loading) return <div className="spinner" style={{ marginTop: '6rem' }}></div>;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2>Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.25rem' }}>
            Track your resume optimization journey
          </p>
        </div>
        <Link to="/analyze" className="btn btn-primary"><PlusCircle size={18} /> New Scan</Link>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="stat-value text-gradient">{totalScans}</div>
          <div className="stat-label">Total Scans</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: avgScore >= 70 ? 'var(--success)' : 'var(--warning)' }}>{avgScore}%</div>
          <div className="stat-label">Average Score</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--success)' }}>{bestScore}%</div>
          <div className="stat-label">Best Score</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: trend >= 0 ? 'var(--success)' : 'var(--error)' }}>
            {trend >= 0 ? '+' : ''}{trend}%
          </div>
          <div className="stat-label">Latest Trend</div>
        </div>
      </div>

      {/* Score History Chart */}
      <ScoreChart analyses={analyses} />

      {/* Analysis History */}
      <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Recent Analyses</h3>
      <div className="cards-grid">
        {analyses.length === 0 ? (
          <div className="glass-panel" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem' }}>
            <AlertTriangle size={40} color="var(--text-secondary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: 'var(--text-secondary)' }}>No analyses yet</h3>
            <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem' }}>Upload your resume and get your first ATS score.</p>
            <Link to="/analyze" className="btn btn-primary">Start your first scan</Link>
          </div>
        ) : (
          analyses.map((item, idx) => {
            const prevItem = analyses[idx + 1];
            const delta = prevItem ? item.matchScore - prevItem.matchScore : null;
            return (
              <Link to={`/results/${item._id}`} key={item._id} className="glass-panel" style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 15px 40px -10px rgba(0,0,0,0.5)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}>
                <div className="flex justify-between items-center mb-4">
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{item.jobTitle}</h3>
                  <div className="flex items-center gap-2">
                    {delta !== null && (
                      <span className={`comparison-delta ${delta > 0 ? 'positive' : delta < 0 ? 'negative' : 'neutral'}`} style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem' }}>
                        {delta > 0 ? '+' : ''}{delta}%
                      </span>
                    )}
                    <div style={{
                      background: item.matchScore >= 70 ? 'rgba(46,213,115,0.15)' : item.matchScore >= 50 ? 'rgba(255,165,2,0.15)' : 'rgba(255,71,87,0.15)',
                      color: item.matchScore >= 70 ? 'var(--success)' : item.matchScore >= 50 ? 'var(--warning)' : 'var(--error)',
                      padding: '0.4rem 0.9rem', borderRadius: '20px', fontWeight: 700, fontSize: '0.95rem'
                    }}>
                      {item.matchScore}%
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                  <FileText size={14} /> {item.resumeId?.originalFileName || 'Resume'}
                  {item.grammarTone?.tone && (
                    <span className={`tone-badge ${item.grammarTone.tone}`} style={{ marginLeft: 'auto', fontSize: '0.75rem', padding: '0.2rem 0.6rem' }}>
                      {item.grammarTone.tone}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
                {item.skillGap?.missing?.length > 0 && (
                  <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {item.skillGap.missing.slice(0, 3).map(kw => (
                      <span key={kw} className="skill-chip missing">{kw}</span>
                    ))}
                    {item.skillGap.missing.length > 3 && <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', padding: '0.3rem' }}>+{item.skillGap.missing.length - 3}</span>}
                  </div>
                )}
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
