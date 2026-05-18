import React, { useState } from 'react';
import GlobalMap from './components/GlobalMap';
import KOLTracker from './components/KOLTracker';
import TrialMonitor from './components/TrialMonitor';
import { STATS } from './data';
import './App.css';

const TABS = [
  { id: 'map', label: 'Global Map', icon: '🌍' },
  { id: 'kol', label: 'KOL Tracker', icon: '👤' },
  { id: 'trials', label: 'Trial Monitor', icon: '🧪' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('map');

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark">
              <span className="brand-pulse" />
              SP
            </div>
            <div className="brand-text">
              <div className="brand-name">SurgeonPulse</div>
              <div className="brand-sub">Clinical Intelligence Platform · Built for Andromeda Surgical</div>
            </div>
          </div>
          <div className="header-badge">
            <span className="live-dot" />
            Live Intelligence
          </div>
        </div>
      </header>

      <main className="main">
        <section className="stats-section">
          {STATS.map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-source">{s.source}</div>
            </div>
          ))}
        </section>

        <div className="tabs-bar">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="panel-wrap">
          {activeTab === 'map' && <GlobalMap />}
          {activeTab === 'kol' && <KOLTracker />}
          {activeTab === 'trials' && <TrialMonitor />}
        </div>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <strong>SurgeonPulse</strong> — A clinical intelligence tool built for Andromeda Surgical
          </div>
          <div className="footer-sources">
            Data sourced from: GBD Study 2021 (BMC Urology), Journal of Endourology, Scientific Reports (2025),
            ClinicalTrials.gov, BJUI Compass, Vanderbilt Urology, Northwestern Feinberg School of Medicine,
            University of Miami Health, AUA 2025
          </div>
        </div>
      </footer>
    </div>
  );
}
