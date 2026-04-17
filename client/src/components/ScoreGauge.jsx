import React from 'react';

export default function ScoreGauge({ score, label = 'ATS Score', size = 180 }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 75) return 'var(--success)';
    if (score >= 50) return 'var(--warning)';
    return 'var(--error)';
  };

  return (
    <div className="score-gauge" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle className="gauge-bg" cx={size/2} cy={size/2} r={radius}
          fill="none" strokeWidth="10" />
        <circle className="gauge-fill" cx={size/2} cy={size/2} r={radius}
          fill="none" strokeWidth="10" stroke={getColor()}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset} />
      </svg>
      <div className="score-text">
        <div className="score-value" style={{ color: getColor() }}>{score}%</div>
        <div className="score-label">{label}</div>
      </div>
    </div>
  );
}
