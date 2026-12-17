import React from 'react';

export default function ProgressBar({ value = 0, label, tone = 'ink', showLabel = false }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className={`progress-wrap progress-wrap--${tone}`}>
      {(label || showLabel) && (
        <div className="progress-meta">
          <span>{label}</span>
          {showLabel && <span className="mono">{safe}%</span>}
        </div>
      )}
      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safe}
        aria-label={label || 'Progreso'}
      >
        <span className="progress__fill" style={{ width: `${safe}%` }} />
      </div>
    </div>
  );
}
