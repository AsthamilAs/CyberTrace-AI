import { useEffect, useState } from 'react'
import MetadataAnalyzer from './MetadataAnalyzer'
import EvidenceVault from './EvidenceVault'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const [investigations, setInvestigations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cybertrace_investigations')) || []
    } catch {
      return []
    }
  })

  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  const initialForm = () => ({
    title: '',
    description: '',
    investigator: '',
    date: new Date().toISOString().split('T')[0],
    priority: 'Medium',
    status: 'Open'
  })

  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    localStorage.setItem(
      'cybertrace_investigations',
      JSON.stringify(investigations)
    )
  }, [investigations])

  const menu = [
    'Dashboard',
    'Investigations',
    'Evidence Vault',
    'Metadata Analyzer',
    'Log Analyzer',
    'Timeline',
    'Reports'
  ]

  const createInvestigation = (e) => {
    e.preventDefault()

    const nextNumber = investigations.reduce((max, item) => {
      const number = Number(item.id.replace('CT-', '')) || 0
      return Math.max(max, number)
    }, 0) + 1

    const newInvestigation = {
      id: `CT-${String(nextNumber).padStart(3, '0')}`,
      ...form,
      createdAt: new Date().toISOString()
    }

    setInvestigations(prev => [newInvestigation, ...prev])
    setForm(initialForm())
    setShowForm(false)
  }

  const deleteInvestigation = (id) => {
    if (window.confirm(`Delete investigation ${id}?`)) {
      setInvestigations(prev => prev.filter(item => item.id !== id))
    }
  }

  const filteredInvestigations = investigations.filter(item =>
    `${item.id} ${item.title} ${item.investigator}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const openNewInvestigation = () => {
    setActivePage('Investigations')
    setShowForm(true)
  }

  const stats = [
    ['TOTAL INVESTIGATIONS', investigations.length],
    ['EVIDENCE RECORDS', '186'],
    ['ANALYSIS COMPLETED',
      investigations.filter(i => i.status === 'Completed').length],
    ['PENDING REVIEW',
      investigations.filter(i => i.status !== 'Completed').length]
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
          {menu.map(item => (
            <a
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={() => {
                setActivePage(item)
                setShowForm(false)
              }}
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
        ) : activePage === 'Investigations' ? (
          <section className="investigation-page">
            <div className="investigation-heading">
              <div>
                <span className="eyebrow">CASE MANAGEMENT</span>
                <h2>Investigation Center</h2>
                <p>Create and manage your forensic investigation cases.</p>
              </div>

              <button
                className="investigation-primary"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? '✕ Cancel' : '+ Add Investigation'}
              </button>
            </div>

            {showForm && (
              <form
                className="investigation-form"
                onSubmit={createInvestigation}
              >
                <h3>New Investigation</h3>
                <p>Enter the details to create a new case.</p>

                <label>Investigation Title *</label>
                <input
                  required
                  value={form.title}
                  placeholder="e.g. Network Security Analysis"
                  onChange={e => setForm({...form, title: e.target.value})}
                />

                <label>Case Description</label>
                <textarea
                  value={form.description}
                  placeholder="Describe the investigation..."
                  onChange={e => setForm({...form, description: e.target.value})}
                />

                <label>Investigator Name *</label>
                <input
                  required
                  value={form.investigator}
                  placeholder="Enter investigator name"
                  onChange={e => setForm({...form, investigator: e.target.value})}
                />

                <div className="investigation-form-grid">
                  <div>
                    <label>Investigation Date</label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={e => setForm({...form, date: e.target.value})}
                    />
                  </div>

                  <div>
                    <label>Priority</label>
                    <select
                      value={form.priority}
                      onChange={e => setForm({...form, priority: e.target.value})}
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>

                  <div>
                    <label>Status</label>
                    <select
                      value={form.status}
                      onChange={e => setForm({...form, status: e.target.value})}
                    >
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>

                <div className="investigation-form-actions">
                  <button
                    type="button"
                    className="investigation-secondary"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="investigation-primary">
                    + Create Investigation
                  </button>
                </div>
              </form>
            )}

            <div className="investigation-summary">
              <div className="stat-card">
                <small>TOTAL CASES</small>
                <h2>{investigations.length}</h2>
              </div>
              <div className="stat-card">
                <small>OPEN CASES</small>
                <h2>{investigations.filter(i => i.status === 'Open').length}</h2>
              </div>
              <div className="stat-card">
                <small>IN PROGRESS</small>
                <h2>{investigations.filter(i => i.status === 'In Progress').length}</h2>
              </div>
              <div className="stat-card">
                <small>COMPLETED</small>
                <h2>{investigations.filter(i => i.status === 'Completed').length}</h2>
              </div>
            </div>

            <div className="panel investigation-list">
              <div className="panel-heading">
                <div>
                  <h3>All Investigations</h3>
                  <p>Manage your investigation records</p>
                </div>
                <span>{investigations.length} CASES</span>
              </div>

              <input
                className="investigation-search"
                placeholder="Search by Case ID, title or investigator..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              {filteredInvestigations.length === 0 ? (
                <div className="investigation-empty">
                  <div className="placeholder-icon">◈</div>
                  <h3>No investigations found</h3>
                  <p>
                    {investigations.length === 0
                      ? 'Start by creating your first investigation.'
                      : 'Try a different search term.'}
                  </p>

                  {investigations.length === 0 && (
                    <button
                      className="investigation-primary"
                      onClick={() => setShowForm(true)}
                    >
                      + Create First Investigation
                    </button>
                  )}
                </div>
              ) : (
                <div className="investigation-table-wrap">
                  <table className="investigation-table">
                    <thead>
                      <tr>
                        <th>CASE ID</th>
                        <th>TITLE</th>
                        <th>INVESTIGATOR</th>
                        <th>PRIORITY</th>
                        <th>STATUS</th>
                        <th>DATE</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredInvestigations.map(item => (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td>{item.title}</td>
                          <td>{item.investigator}</td>
                          <td>
                            <span className={`priority-${item.priority.toLowerCase()}`}>
                              {item.priority}
                            </span>
                          </td>
                          <td>{item.status}</td>
                          <td>{item.date}</td>
                          <td>
                            <button
                              className="delete-case-button"
                              onClick={() => deleteInvestigation(item.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        ) : activePage === 'Dashboard' ? (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">INTELLIGENCE OVERVIEW</span>
                <h2>Welcome to CyberTrace AI.</h2>
                <p>Your digital forensics workspace is ready.</p>
              </div>

              <button onClick={openNewInvestigation}>
                + New Investigation
              </button>
            </section>

            <section className="stats">
              {stats.map(([label, value]) => (
                <div className="stat-card" key={label}>
                  <small>{label}</small>
                  <h2>{value}</h2>
                  <p>Live workspace data</p>
                </div>
              ))}
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Investigations</h3>
                    <p>Latest workspace activity</p>
                  </div>
                </div>

                {investigations.length === 0 ? (
                  <p>No investigations created yet.</p>
                ) : (
                  investigations.slice(0, 5).map(item => (
                    <div className="table-row" key={item.id}>
                      <span>{item.id}</span>
                      <span>{item.title}</span>
                      <span>{item.status}</span>
                    </div>
                  ))
                )}

                <button
                  className="investigation-secondary"
                  onClick={() => setActivePage('Investigations')}
                >
                  View All Investigations →
                </button>
              </div>

              <div className="panel activity">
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
                    <small>Ready for records</small>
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
          </>
        ) : (
          <section className="page-placeholder">
            <div className="placeholder-icon">◈</div>
            <span className="eyebrow">CYBERTRACE WORKSPACE</span>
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