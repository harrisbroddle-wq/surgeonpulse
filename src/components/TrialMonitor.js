import React, { useState } from 'react';
import { TRIALS } from '../data';

const THREAT_COLORS = { 1: 'var(--teal)', 2: 'var(--amber)', 3: 'var(--red)' };

function ThreatDots({ level }) {
  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      {[1, 2, 3].map(i => (
        <div key={i} style={{
          width: 8, height: 8, borderRadius: '50%',
          background: i <= level ? THREAT_COLORS[level] : 'var(--gray-200)',
          transition: 'background 0.2s',
        }} />
      ))}
    </div>
  );
}

const STATUS_META = {
  recruiting: { label: 'Recruiting', cls: 's-recruiting' },
  active: { label: 'Active', cls: 's-active' },
  watch: { label: 'Watch', cls: 's-watch' },
};

export default function TrialMonitor() {
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = TRIALS.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'andromeda') return t.isAndromeda;
    if (filter === 'competitive') return !t.isAndromeda;
    if (filter === 'high') return t.threatLevel === 3;
    return true;
  });

  return (
    <div>
      <div className="insight-box">
        <strong>Key insight:</strong> Andromeda is the only company running a clinical trial for robotic-assisted HoLEP — but the window won't stay open forever. Vanderbilt's independent robotic HoLEP R&D is the most direct threat and the most urgent outreach opportunity. Intuitive Surgical could pivot into BPH at any moment given their existing urology dominance.
      </div>

      {/* summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: '1.5rem' }}>
        {[
          { label: 'Andromeda trials', value: '1', sub: 'World-first RoLEP™', color: 'var(--teal)', bg: 'var(--teal-light)' },
          { label: 'Active competitor trials', value: `${TRIALS.filter(t => !t.isAndromeda).length}`, sub: 'In robotic urology', color: 'var(--amber)', bg: 'var(--amber-light)' },
          { label: 'High-threat programs', value: '1', sub: 'Vanderbilt — direct overlap', color: 'var(--red)', bg: 'var(--red-light)' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, borderRadius: 'var(--radius)', padding: '1rem 1.1rem' }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: c.color, letterSpacing: '-0.02em', marginBottom: 2 }}>{c.value}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: c.color, marginBottom: 2 }}>{c.label}</div>
            <div style={{ fontSize: 11, color: c.color, opacity: 0.8 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      <div className="filter-row">
        {[
          ['all', 'All trials'],
          ['andromeda', '🟢 Andromeda'],
          ['competitive', '⚠️ Competitive'],
          ['high', '🔴 High threat'],
        ].map(([val, lbl]) => (
          <button key={val} className={`filter-btn ${filter === val ? 'active-filter' : ''}`} onClick={() => setFilter(val)}>{lbl}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(trial => {
          const isOpen = expanded === trial.id;
          const statusMeta = STATUS_META[trial.status] || STATUS_META.active;

          return (
            <div
              key={trial.id}
              className="card"
              style={{
                border: trial.isAndromeda
                  ? '1px solid rgba(29,158,117,0.4)'
                  : trial.threatLevel === 3
                  ? '1px solid rgba(226,75,74,0.25)'
                  : undefined,
              }}
            >
              <div
                style={{ padding: '1rem 1.25rem', cursor: 'pointer' }}
                onClick={() => setExpanded(isOpen ? null : trial.id)}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                      {trial.isAndromeda && (
                        <span style={{ fontSize: 11, fontWeight: 600, background: 'var(--teal)', color: '#fff', padding: '2px 9px', borderRadius: 20 }}>Andromeda</span>
                      )}
                      <span className={`status-pill ${trial.isAndromeda ? 's-andromeda' : statusMeta.cls}`}>{statusMeta.label}</span>
                      {trial.phase && <span style={{ fontSize: 11, color: 'var(--text-tertiary)', fontFamily: 'var(--mono)' }}>{trial.phase}</span>}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 3 }}>{trial.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', fontFamily: 'var(--mono)' }}>{trial.org}</div>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', flexShrink: 0, marginTop: 2, transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</div>
                </div>

                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  <span>📍 {trial.location}</span>
                  <span>🔬 {trial.focus}</span>
                  {trial.nct !== 'Andromeda proprietary' && trial.nct !== 'Academic R&D' && trial.nct !== 'Various' && trial.nct !== 'Multiple NCTs' && (
                    <a
                      href={`https://clinicaltrials.gov/study/${trial.nct}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      style={{ color: 'var(--blue)', textDecoration: 'none', fontFamily: 'var(--mono)' }}
                    >
                      {trial.nct} ↗
                    </a>
                  )}
                </div>

                {!trial.isAndromeda && trial.threatLevel && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)', fontFamily: 'var(--mono)' }}>Threat level</span>
                    <ThreatDots level={trial.threatLevel} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: THREAT_COLORS[trial.threatLevel] }}>
                      {trial.threat}
                    </span>
                  </div>
                )}
              </div>

              {isOpen && (
                <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--border)', background: 'var(--gray-50)', animation: 'fadeUp 0.18s ease' }}>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-tertiary)', marginBottom: 6, fontFamily: 'var(--mono)' }}>
                    {trial.isAndromeda ? 'Strategic position' : 'Competitive intelligence'}
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{trial.insight}</p>
                  {!trial.isAndromeda && trial.nct && trial.nct !== 'Academic R&D' && trial.nct !== 'Various' && trial.nct !== 'Multiple NCTs' && (
                    <div style={{ marginTop: 10 }}>
                      <a
                        href={`https://clinicaltrials.gov/study/${trial.nct}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: 12, fontWeight: 500, color: 'var(--blue)', textDecoration: 'none', padding: '5px 12px', border: '1px solid var(--blue)', borderRadius: 20 }}
                      >
                        View on ClinicalTrials.gov →
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
