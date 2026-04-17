import React, { useRef, useEffect } from 'react';

export default function ScoreChart({ analyses }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || analyses.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    // High-DPI canvas
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const pad = { top: 30, right: 20, bottom: 40, left: 50 };
    const chartW = W - pad.left - pad.right;
    const chartH = H - pad.top - pad.bottom;

    // Data (newest last)
    const data = [...analyses].reverse().slice(-10);
    const scores = data.map(d => d.matchScore);
    const labels = data.map(d => new Date(d.createdAt).toLocaleDateString('en', { month: 'short', day: 'numeric' }));

    const maxScore = 100;
    const xStep = data.length > 1 ? chartW / (data.length - 1) : chartW;

    // Clear
    ctx.clearRect(0, 0, W, H);

    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();

      // Y-axis labels
      ctx.fillStyle = 'rgba(148,163,184,0.8)';
      ctx.font = '11px Outfit';
      ctx.textAlign = 'right';
      ctx.fillText(`${100 - i * 25}%`, pad.left - 8, y + 4);
    }

    // X-axis labels
    ctx.textAlign = 'center';
    labels.forEach((label, i) => {
      const x = pad.left + (data.length > 1 ? i * xStep : chartW / 2);
      ctx.fillStyle = 'rgba(148,163,184,0.7)';
      ctx.font = '11px Outfit';
      ctx.fillText(label, x, H - 10);
    });

    if (data.length < 2) {
      // Single point
      const x = pad.left + chartW / 2;
      const y = pad.top + chartH * (1 - scores[0] / maxScore);
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#00f2fe';
      ctx.fill();
      return;
    }

    // Gradient fill under the line
    const gradient = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
    gradient.addColorStop(0, 'rgba(0,242,254,0.25)');
    gradient.addColorStop(1, 'rgba(0,242,254,0.0)');

    // Area fill
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top + chartH);
    scores.forEach((score, i) => {
      const x = pad.left + i * xStep;
      const y = pad.top + chartH * (1 - score / maxScore);
      if (i === 0) ctx.lineTo(x, y);
      else {
        const prevX = pad.left + (i - 1) * xStep;
        const cpX = (prevX + x) / 2;
        const prevY = pad.top + chartH * (1 - scores[i - 1] / maxScore);
        ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
      }
    });
    ctx.lineTo(pad.left + (data.length - 1) * xStep, pad.top + chartH);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    scores.forEach((score, i) => {
      const x = pad.left + i * xStep;
      const y = pad.top + chartH * (1 - score / maxScore);
      if (i === 0) ctx.moveTo(x, y);
      else {
        const prevX = pad.left + (i - 1) * xStep;
        const cpX = (prevX + x) / 2;
        const prevY = pad.top + chartH * (1 - scores[i - 1] / maxScore);
        ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
      }
    });
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dots
    scores.forEach((score, i) => {
      const x = pad.left + i * xStep;
      const y = pad.top + chartH * (1 - score / maxScore);

      // Glow
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,242,254,0.15)';
      ctx.fill();

      // Dot
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#00f2fe';
      ctx.fill();
      ctx.strokeStyle = '#080b12';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

  }, [analyses]);

  if (analyses.length === 0) return null;

  return (
    <div className="glass-panel" style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>📈 Score History</h3>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '220px', display: 'block' }}
      />
    </div>
  );
}
