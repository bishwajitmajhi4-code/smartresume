import React from 'react';

/**
 * SVG Radar/Spider chart for skill category visualization.
 * Displays 6 axes: Technical Match, Keyword Density, Structure, Readability, Grammar, Tone.
 */
export default function SkillRadar({ data }) {
  if (!data) return null;

  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 100;
  const levels = 4;

  // Normalize all values to 0-100
  const axes = [
    { label: 'Match', value: data.matchScore || 0 },
    { label: 'Keywords', value: data.keywordDensity?.density || 0 },
    { label: 'Structure', value: data.formatting?.structureScore || 0 },
    { label: 'Readability', value: data.formatting?.readabilityScore || 0 },
    { label: 'Grammar', value: data.grammarTone?.score || 70 },
    { label: 'Skills', value: data.skillGap ? Math.round((data.skillGap.matched?.length / Math.max(data.skillGap.matched?.length + data.skillGap.missing?.length, 1)) * 100) : 50 }
  ];

  const n = axes.length;
  const angleStep = (Math.PI * 2) / n;

  const getPoint = (index, value) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle)
    };
  };

  // Grid rings
  const gridRings = [];
  for (let l = 1; l <= levels; l++) {
    const r = (l / levels) * maxR;
    const points = [];
    for (let i = 0; i < n; i++) {
      const angle = angleStep * i - Math.PI / 2;
      points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
    }
    gridRings.push(points.join(' '));
  }

  // Grid spokes
  const spokes = axes.map((_, i) => {
    const end = getPoint(i, 100);
    return { x1: cx, y1: cy, x2: end.x, y2: end.y };
  });

  // Data polygon
  const dataPoints = axes.map((a, i) => {
    const p = getPoint(i, a.value);
    return `${p.x},${p.y}`;
  }).join(' ');

  // Labels
  const labels = axes.map((a, i) => {
    const p = getPoint(i, 120);
    return { ...p, label: a.label, value: a.value };
  });

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
        {/* Grid rings */}
        {gridRings.map((ring, i) => (
          <polygon key={i} points={ring} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}

        {/* Spokes */}
        {spokes.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}

        {/* Data area */}
        <polygon
          points={dataPoints}
          fill="rgba(0,242,254,0.12)"
          stroke="rgba(0,242,254,0.6)"
          strokeWidth="2"
        />

        {/* Data points */}
        {axes.map((a, i) => {
          const p = getPoint(i, a.value);
          return <circle key={i} cx={p.x} cy={p.y} r="4" fill="#00f2fe" />;
        })}

        {/* Labels */}
        {labels.map((l, i) => (
          <text
            key={i}
            x={l.x}
            y={l.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--text-secondary)"
            fontSize="11"
            fontFamily="Outfit"
            fontWeight="600"
          >
            {l.label}
          </text>
        ))}
      </svg>
    </div>
  );
}
