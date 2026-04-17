import React from 'react';
import { Users, TrendingUp, Award } from 'lucide-react';

/**
 * Industry benchmark comparison bar showing where the user's score stands
 * relative to average and top scores for the role.
 */
export default function BenchmarkBar({ userScore, benchmark }) {
  if (!benchmark) return null;

  const { avgScore, topScore, applicants } = benchmark;

  const getPositionLabel = () => {
    if (userScore >= topScore) return { text: 'Top 1%', color: 'var(--success)' };
    if (userScore >= avgScore + 15) return { text: 'Top 10%', color: 'var(--success)' };
    if (userScore >= avgScore) return { text: 'Above Average', color: 'var(--accent-cyan)' };
    if (userScore >= avgScore - 10) return { text: 'Average', color: 'var(--warning)' };
    return { text: 'Below Average', color: 'var(--error)' };
  };

  const position = getPositionLabel();

  return (
    <div className="glass-panel" style={{ marginBottom: '1.5rem' }}>
      <div className="flex justify-between items-center mb-4">
        <h3 style={{ fontSize: '1.05rem', margin: 0 }}>🏆 Industry Benchmark</h3>
        <span style={{ color: position.color, fontWeight: 700, fontSize: '0.9rem' }}>
          {position.text}
        </span>
      </div>

      {/* Progress Bar */}
      <div style={{ position: 'relative', height: '32px', background: 'rgba(0,0,0,0.3)', borderRadius: '16px', overflow: 'hidden', marginBottom: '1rem' }}>
        {/* Average marker */}
        <div style={{
          position: 'absolute', left: `${avgScore}%`, top: 0, bottom: 0, width: '2px',
          background: 'var(--warning)', zIndex: 2
        }}>
          <span style={{ position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.7rem', color: 'var(--warning)', whiteSpace: 'nowrap' }}>
            Avg {avgScore}%
          </span>
        </div>

        {/* Top marker */}
        <div style={{
          position: 'absolute', left: `${topScore}%`, top: 0, bottom: 0, width: '2px',
          background: 'var(--success)', zIndex: 2
        }}>
          <span style={{ position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.7rem', color: 'var(--success)', whiteSpace: 'nowrap' }}>
            Top {topScore}%
          </span>
        </div>

        {/* User score bar */}
        <div style={{
          width: `${userScore}%`, height: '100%', borderRadius: '16px',
          background: `linear-gradient(90deg, rgba(0,242,254,0.6) 0%, ${position.color} 100%)`,
          transition: 'width 1.5s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '0.75rem'
        }}>
          <span style={{ fontWeight: 800, fontSize: '0.85rem', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
            You: {userScore}%
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex justify-between" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        <span className="flex items-center gap-2"><Users size={14} /> ~{applicants} applicants</span>
        <span className="flex items-center gap-2"><TrendingUp size={14} /> Avg: {avgScore}%</span>
        <span className="flex items-center gap-2"><Award size={14} /> Top: {topScore}%</span>
      </div>
    </div>
  );
}
