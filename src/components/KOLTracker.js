import React, { useState } from 'react';
import { KOLS } from '../data';

const STATUS_META = {
  partner: { label: 'Partner ✓', cls: 'badge-partner' },
  urgent: { label: 'Urgent target', cls: 'badge-urgent' },
  target: { label: 'Target', cls: 'badge-target' },
};

const AVATAR_COLORS = [
  ['#E1F5EE', '#085041'],
  ['#EEEDFE', '#3C3489'],
  ['#E6F1FB', '#042C53'],
  ['#FAEEDA', '#633806'],
  ['#FCEBEB', '#791F1F'],
  ['#E1F5EE', '#04342C'],
];

function ScoreRing({ score }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const filled = (score / 100) * circ;
  return (
    <div style={{ position: 'relative', width: 48, height: 48, flexShrink: 0 }}>
      <svg width="48" height="48" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--gray-100)" strokeWidth="3" />
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--teal)" strokeWidth="3"
          strokeDasharray={`${filled} ${circ - filled}`} strokeLinecap="round" />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'var(--teal)' }}>
        {score}
      </div>
    </div>
  );
}

export default function KOLTracker() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const filtered = KOLS.filter(k => {
    if (filter === 'all') return true;
    if (filter === 'us') return k.region === 'us';
    if (filter === 'intl') return k.region === 'intl';
    if (filter === 'robotics') return k.isRobotics;
    if (filter === 'partners') return k.status === 'partner';
    return true;
  });

  return (
    <div>
      <div className="insight-box">
        <strong>Key insight:</strong> Fewer than 10 surgeons in the US qualify as "super experts" in HoLEP. Each one trains dozens of other urologists — making them force multipliers for adoption. Dr. Nicole Miller at Vanderbilt is independently building robotic HoLEP technology, making her Andromeda's highest-urgency outreach target.
      </div>

      <div className="filter-row">
        {[
          ['all', 'All surgeons'],
          ['us', '🇺🇸 United States'],
          ['intl', '🌍 International'],
          ['robotics', '🤖 Robotics interest'],
          ['partners', '✓ Current partners'],
        ].map(([val, lbl]) => (
          <button key={val} className={`filter-btn ${filter === val ? 'active-filter' : ''}`} onClick={() => setFilter(val)}>{lbl}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((kol, i) => {
          const [bg, fg] = AVATAR_COLORS[i % AVATAR_COLORS.length];
          const isOpen = expanded === kol.id;
          const statusMeta = STATUS_META[kol.status];

          return (
            <div
              key={kol.id}
              className="card"
              style={{ border: kol.status === 'partner' ? '1px solid rgba(29,158,117,0.35)' : kol.status === 'urgent' ? '1px solid rgba(226,75,74,0.25)' : undefined }}
            >
              <div
                style={{ padding: '1rem 1.25rem', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 14 }}
                onClick={() => setExpanded(isOpen ? null : kol.id)}
              >
                {/* avatar */}
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: bg, color: fg, fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {kol.initials}
                </div>

                {/* info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 3 }}>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>{kol.name}</span>
                    <span className={`badge ${statusMeta.cls}`}>{statusMeta.label}</span>
                    {kol.isRobotics && <span style={{ fontSize: 11, background: 'var(--purple-light)', color: 'var(--purple-dark)', padding: '2px 8px', borderRadius: 20, fontWeight: 500 }}>Robotics interest</span>}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 8 }}>
                    {kol.institution} · {kol.flag} {kol.country}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {kol.tags.map(tag => (
                      <span key={tag} style={{ fontSize: 11, padding: '2px 9px', borderRadius: 20, background: 'var(--gray-100)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>{tag}</span>
                    ))}
                  </div>
                </div>

                {/* score ring */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, flexShrink: 0 }}>
                  <ScoreRing score={kol.score} />
                  <span style={{ fontSize: 10, color: 'var(--text-tertiary)', fontFamily: 'var(--mono)' }}>fit score</span>
                </div>

                {/* chevron */}
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 4, transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}>▾</div>
              </div>

              {/* stat row */}
              <div style={{ display: 'flex', gap: 0, borderTop: '1px solid var(--border)' }}>
                {[
                  ['Volume', kol.volume],
                  ['Publications', kol.publications],
                  ['Openness', kol.openness],
                ].map(([lbl, val], idx, arr) => (
                  <div key={lbl} style={{ flex: 1, padding: '0.6rem 1rem', borderRight: idx < arr.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)', marginBottom: 2, fontFamily: 'var(--mono)' }}>{lbl}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{val}</div>
                  </div>
                ))}
              </div>

              {/* expanded detail */}
              {isOpen && (
                <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--border)', background: 'var(--gray-50)', animation: 'fadeUp 0.18s ease' }}>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-tertiary)', marginBottom: 6, fontFamily: 'var(--mono)' }}>Why Andromeda should contact this surgeon</div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{kol.why}</p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                    <a
                      href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(kol.name)}+HoLEP`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 12, fontWeight: 500, color: 'var(--teal)', textDecoration: 'none', padding: '5px 12px', border: '1px solid var(--teal)', borderRadius: 20, transition: 'all 0.15s' }}
                    >
                      View PubMed publications →
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-tertiary)', fontSize: 14 }}>
          No surgeons match this filter.
        </div>
      )}
    </div>
  );
}
