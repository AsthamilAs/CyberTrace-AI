
import { useState } from 'react'
import MetadataAnalyzer from './MetadataAnalyzer'
import EvidenceVault from './EvidenceVault'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const menu = [
    ['Dashboard', '▦'],
    ['Investigations', '◈'],
    ['Evidence Vault', '▤'],
    ['Metadata Analyzer', '⌕'],
    ['Log Analyzer', '⌘'],
    ['Timeline', '◷'],
    ['Reports', '▧']
  ]

  const stats = [
    ['TOTAL INVESTIGATIONS', '24', '↗ 12%'],
    ['EVIDENCE RECORDS', '186', '↗ 08%'],
    ['ANALYSIS COMPLETED', '18', '↗ 16%'],
    ['PENDING REVIEW', '06', '● Active']
  ]

  const investigations = [
    ['CT-001', 'Network Log Review', 'In Progress'],
    ['CT-002', 'Evidence Integrity Audit', 'Completed'],
    ['CT-003', 'System Event Analysis', 'Under Review']
  ]

  return (
    <div className="app">

      <div className="cyber-background">
        <div className="cyber-grid"></div>
        <div className="cyber-glow glow-one"></div>
        <div className="cyber-glow glow-two"></div>
        <div className="cyber-orb"></div>
      </div>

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
          {menu.map(([item, icon]) => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => setActivePage(item)}
            >
              <span className="nav-icon">{icon}</span>
              <span>{item}</span>

              {activePage === item && (
                <span className="nav-indicator" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot"></span>
            SYSTEM OPERATIONAL
          </div>

          <p>CyberTrace AI v1.0.0</p>
          <small>SECURE FORENSIC ENVIRONMENT</small>
        </div>

      </aside>

      <main className="main">

        <header className="topbar">

          <div>
            <small className="breadcrumb">
              WORKSPACE <span>/</span> {activePage.toUpperCase()}
            </small>

            <h1>{activePage}</h1>
          </div>

          <div className="profile">
            <span className="online-label">
              <i></i> System Online
            </span>

            <div className="avatar">A</div>
          </div>

        </header>

        <div className="page-content" key={activePage}>

          {activePage === 'Metadata Analyzer' ? (

            <MetadataAnalyzer />

          ) : activePage === 'Evidence Vault' ? (

            <EvidenceVault />

          ) : activePage === 'Dashboard' ? (

            <>

              <section className="welcome">

                <div>
                  <span className="eyebrow">
                    <span className="eyebrow-line"></span>
                    INTELLIGENCE OVERVIEW
                  </span>

                  <h2>
                    Welcome to <span>CyberTrace AI.</span>
                  </h2>

                  <p>
                    Your digital forensics command center is ready.
                    Monitor, analyze and investigate digital evidence.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setActivePage('Investigations')}
                >
                  <span>+</span> New Investigation
                </button>

              </section>

              <section className="stats">

                {stats.map(([label, value, trend], index) => (
                  <div
                    className="stat-card"
                    key={label}
                    style={{ '--delay': `${index * 100}ms` }}
                  >

                    <div className="stat-top">
                      <small>{label}</small>

                      <span className="stat-symbol">
                        {['◈', '▤', '⌁', '◷'][index]}
                      </span>
                    </div>

                    <h2>{value}</h2>

                    <p>
                      <span>●</span> {trend}
                    </p>

                  </div>
                ))}

              </section>

              <section className="content-grid">

                <div className="panel">

                  <div className="panel-heading">

                    <div>
                      <span className="eyebrow">
                        INVESTIGATION CENTER
                      </span>

                      <h3>Recent Investigations</h3>
                      <p>Latest workspace activity</p>
                    </div>

                    <span className="panel-badge">LIVE DATA</span>

                  </div>

                  <div className="table-header">
                    <span>CASE ID</span>
                    <span>INVESTIGATION</span>
                    <span>STATUS</span>
                  </div>

                  {investigations.map(([id, name, status]) => (
                    <div className="table-row" key={id}>

                      <span className="case-id">{id}</span>

                      <span>{name}</span>

                      <span>
                        <i
                          className={`case-status ${status
                            .toLowerCase()
                            .replaceAll(' ', '-')}`}
                        />

                        {status}
                      </span>

                    </div>
                  ))}

                </div>

                <div className="panel activity-panel">

                  <div className="panel-heading">

                    <div>
                      <span className="eyebrow">MONITORING</span>

                      <h3>System Activity</h3>
                      <p>Platform health and events</p>
                    </div>

                    <span className="activity-live">● LIVE</span>

                  </div>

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

                  <div className="activity-item">
                    <span className="activity-icon">⌁</span>

                    <div>
                      <b>Analysis engine</b>
                      <small>Ready for analysis</small>
                    </div>
                  </div>

                </div>

              </section>

              <section className="command-panel">

                <div>
                  <span className="eyebrow">
                    CYBERTRACE INTELLIGENCE
                  </span>

                  <h3>
                    Digital evidence. <span>Clear intelligence.</span>
                  </h3>

                  <p>
                    One workspace for your digital forensic investigations.
                  </p>
                </div>

                <div className="command-decoration">
                  CT<span>.</span>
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

              <button
                className="primary-button"
                onClick={() => setActivePage('Dashboard')}
              >
                ← Back to Dashboard
              </button>

            </section>

          )}

        </div>

        <footer>
          CYBERTRACE AI © 2026 · DIGITAL FORENSICS PLATFORM
          <span>SECURE ENVIRONMENT · v1.0.0</span>
        </footer>

      </main>

    </div>
  )
}

export default App
