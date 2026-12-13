
import { useState } from 'react'
import MetadataAnalyzer from './MetadataAnalyzer'
import EvidenceVault from './EvidenceVault'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const menu = [
    'Dashboard',
    'Investigations',
    'Evidence Vault',
    'Metadata Analyzer',
    'Log Analyzer',
    'Timeline',
    'Reports'
  ]

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CyberTrace<span> AI</span></h2>
            <small>FORENSIC INTELLIGENCE</small>
          </div>
        </div>

        <div className="menu-label">WORKSPACE</div>

        <nav>
          {menu.map((item) => (
            <a
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={() => setActivePage(item)}
            >
              {item === 'Dashboard' && '▦ '}
              {item === 'Investigations' && '◈ '}
              {item === 'Evidence Vault' && '▤ '}
              {item === 'Metadata Analyzer' && '⌕ '}
              {item === 'Log Analyzer' && '⌕ '}
              {item === 'Timeline' && '◷ '}
              {item === 'Reports' && '▧ '}
              {item}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="status-dot"></div>
          SYSTEM OPERATIONAL
          <p>CyberTrace AI v1.0.0</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <small>WORKSPACE / {activePage.toUpperCase()}</small>
            <h1>{activePage}</h1>
          </div>

          <div className="profile">
            <span>● System Online</span>
            <div className="avatar">A</div>
          </div>
        </header>

        {activePage === 'Metadata Analyzer' ? (
          <MetadataAnalyzer />
        ) : activePage === 'Evidence Vault' ? (
          <EvidenceVault />
        ) : activePage === 'Dashboard' ? (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">
                  INTELLIGENCE OVERVIEW
                </span>
                <h2>Welcome to CyberTrace AI.</h2>
                <p>
                  Your digital forensics workspace is ready.
                </p>
              </div>

              <button
                onClick={() => setActivePage('Investigations')}
              >
                + New Investigation
              </button>
            </section>

            <section className="stats">
              {[
                ['TOTAL INVESTIGATIONS', '24'],
                ['EVIDENCE RECORDS', '186'],
                ['ANALYSIS COMPLETED', '18'],
                ['PENDING REVIEW', '06']
              ].map(([label, value]) => (
                <div className="stat-card" key={label}>
                  <small>{label}</small>
                  <h2>{value}</h2>
                  <p>Sample dashboard data</p>
                </div>
              ))}
            </section>

            <section className="content-grid">
              <div className="panel">
                <h3>Recent Investigations</h3>
                <p>Latest workspace activity</p>

                {[
                  ['CT-001', 'Network Log Review', 'In Progress'],
                  ['CT-002', 'Evidence Integrity Audit', 'Completed'],
                  ['CT-003', 'System Event Analysis', 'Under Review']
                ].map(([id, name, status]) => (
                  <div className="table-row" key={id}>
                    <span>{id}</span>
                    <span>{name}</span>
                    <span>{status}</span>
                  </div>
                ))}
              </div>

              <div className="panel">
                <h3>System Activity</h3>
                <p>Workspace status</p>

                <div className="activity-item">
                  <span className="activity-icon">✓</span>
                  <div>
                    <b>System initialized</b>
                    <small>Workspace ready</small>
                  </div>
                </div>

                <div className="activity-item">
                  <span className="activity-icon">◈</span>
                  <div>
                    <b>Evidence vault</b>
                    <small>Awaiting records</small>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="page-placeholder">
            <div className="placeholder-icon">◈</div>
            <span className="eyebrow">
              CYBERTRACE WORKSPACE
            </span>
            <h2>{activePage}</h2>
            <p>
              The {activePage} module is not implemented yet.
              It will be developed in the next stages.
            </p>

            <button onClick={() => setActivePage('Dashboard')}>
              ← Back to Dashboard
            </button>
          </section>
        )}

        <footer>
          CYBERTRACE AI © 2026 · DIGITAL FORENSICS PLATFORM
        </footer>
      </main>
    </div>
  )
}

export default App
