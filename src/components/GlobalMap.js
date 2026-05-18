import React, { useState } from 'react';
import { REGIONS } from '../data';

const PRIORITY_META = {
  high: { label: 'High Priority', cls: 'badge-high', color: '#1D9E75' },
  medium: { label: 'Medium', cls: 'badge-medium', color: '#EF9F27' },
  watch: { label: 'Watch', cls: 'badge-watch', color: '#7F77DD' },
};

function BarCell({ value, type = 'teal' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div className="bar-track">
        <div className={`bar-fill ${type === 'amber' ? 'amber' : ''}`} style={{ width: `${value}%` }} />
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 30 }}>{value}%</span>
    </div>
  );
}

export default function GlobalMap() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? REGIONS : REGIONS.filter(r => r.priority === filter);
  const detail = selected ? REGIONS.find(r => r.name === selected) : null;

  return (
    <div>
      <div className="insight-box">
        <strong>Key insight:</strong> Eastern Europe has the highest BPH incidence globally yet virtually no HoLEP robotics presence. East Asia holds the largest absolute patient burden — China alone leads the world. Latin America is Andromeda's proven beachhead. These three regions represent the clearest near-term expansion path.
      </div>

      {/* visual opportunity map */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>HoLEP adoption gap by region</span>
          <div style={{ display: 'flex', gap: 14 }}>
            {[['#1D9E75', 'High priority'], ['#EF9F27', 'Medium'], ['#7F77DD', 'Watch']].map(([c, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-secondary)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* bubble chart visualization */}
        <div style={{ padding: '1.5rem', overflowX: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12, minWidth: 560 }}>
            {REGIONS.map(r => {
              const meta = PRIORITY_META[r.priority];
              const size = 40 + (r.bphBurden / 100) * 48;
              return (
                <div
                  key={r.name}
                  onClick={() => setSelected(selected === r.name ? null : r.name)}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}
                >
                  <div style={{
                    width: size, height: size,
                    borderRadius: '50%',
                    background: meta.color,
                    opacity: selected === r.name ? 1 : 0.75,
                    border: selected === r.name ? `3px solid ${meta.color}` : '2px solid transparent',
                    outline: selected === r.name ? `3px solid ${meta.color}40` : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                    transform: selected === r.name ? 'scale(1.12)' : 'scale(1)',
                    boxShadow: selected === r.name ? `0 4px 16px ${meta.color}40` : 'none',
                  }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: '#fff', textAlign: 'center', lineHeight: 1.2, padding: '0 4px' }}>
                      {r.bphCases.replace(' men', '')}
                    </span>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.3 }}>
                    {r.name}
                  </span>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-tertiary)', marginTop: '0.75rem' }}>
            Bubble size = relative BPH patient burden · Click a region to expand
          </div>
        </div>

        {/* detail drawer */}
        {detail && (
          <div style={{
            margin: '0 1.25rem 1.25rem',
            background: 'var(--gray-50)',
            border: `1px solid ${PRIORITY_META[detail.priority].color}30`,
            borderRadius: 10,
            padding: '1rem 1.25rem',
            animation: 'fadeUp 0.18s ease'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{detail.name}</span>
                <span className={`badge ${PRIORITY_META[detail.priority].cls}`}>{PRIORITY_META[detail.priority].label}</span>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)', fontSize: 16 }}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: 10 }}>
              {[
                ['BPH Patient Burden', detail.bphCases],
                ['Top Countries', detail.topCountries],
                ['Andromeda Status', detail.andromedaStatus],
              ].map(([lbl, val]) => (
                <div key={lbl}>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)', marginBottom: 2 }}>{lbl}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{val}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{detail.notes}</p>
          </div>
        )}
      </div>

      {/* filter row */}
      <div className="filter-row">
        {[['all', 'All regions'], ['high', 'High priority'], ['medium', 'Medium'], ['watch', 'Watch']].map(([val, lbl]) => (
          <button key={val} className={`filter-btn ${filter === val ? 'active-filter' : ''}`} onClick={() => setFilter(val)}>{lbl}</button>
        ))}
      </div>

      <div className="section-label">Regional breakdown & expansion priority</div>
      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--gray-50)' }}>
              {['Region', 'BPH Burden', 'HoLEP Adoption', 'Andromeda Status', 'Priority'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '0.7rem 1rem', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)', borderBottom: '1px solid var(--border)', fontFamily: 'var(--mono)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr
                key={r.name}
                style={{ cursor: 'pointer', background: selected === r.name ? 'var(--teal-light)' : 'transparent', transition: 'background 0.15s' }}
                onClick={() => setSelected(selected === r.name ? null : r.name)}
              >
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600, borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}>{r.name}</td>
                <td style={{ padding: '0.75rem 1rem', borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}><BarCell value={r.bphBurden} /></td>
                <td style={{ padding: '0.75rem 1rem', borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}><BarCell value={r.holepAdoption} type="amber" /></td>
                <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)', borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}>{r.andromedaStatus}</td>
                <td style={{ padding: '0.75rem 1rem', borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <span className={`badge ${PRIORITY_META[r.priority].cls}`}>{PRIORITY_META[r.priority].label}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
