
import { useState, useEffect } from 'react'

const RECORDS_KEY = 'cybertrace_evidence_records'
const AUDIT_KEY = 'cybertrace_audit_history'

async function generateHash(file) {
  const buffer = await file.arrayBuffer()
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer)

  return Array.from(new Uint8Array(hashBuffer))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} Bytes`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function loadStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]')
  } catch {
    return []
  }
}

function EvidenceVault() {
  const [records, setRecords] = useState(loadStorage(RECORDS_KEY))
  const [auditLogs, setAuditLogs] = useState(loadStorage(AUDIT_KEY))
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Store records and audit history
  useEffect(() => {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
  }, [records])

  useEffect(() => {
    localStorage.setItem(AUDIT_KEY, JSON.stringify(auditLogs))
  }, [auditLogs])

  function addAuditEvent(action, record, details) {
    const event = {
      id: crypto.randomUUID(),
      action,
      fileName: record.name,
      hash: record.hash,
      details,
      date: new Date().toLocaleString(),
      timestamp: new Date().toISOString(),
      actor: 'Local User'
    }

    setAuditLogs(previous => [event, ...previous])
  }

  // Upload evidence
  async function handleUpload(event) {
    const files = Array.from(event.target.files || [])
    if (!files.length) return

    setLoading(true)
    setMessage('')

    try {
      const newRecords = []
      const newEvents = []

      for (const file of files) {
        const hash = await generateHash(file)

        const existingRecord = [...records, ...newRecords].find(
          record => record.hash === hash
        )

        const record = {
          id: crypto.randomUUID(),
          name: file.name,
          size: formatSize(file.size),
          type: file.type || 'Unknown',
          hash,
          date: new Date().toLocaleString(),
          status: 'Verified',
          duplicateOf: existingRecord?.name || null
        }

        newRecords.push(record)

        newEvents.push({
          id: crypto.randomUUID(),
          action: existingRecord
            ? 'Duplicate Detected'
            : 'Evidence Uploaded',
          fileName: file.name,
          hash,
          details: existingRecord
            ? `Matching hash found in ${existingRecord.name}`
            : 'Evidence uploaded and SHA-256 fingerprint generated.',
          date: new Date().toLocaleString(),
          timestamp: new Date().toISOString(),
          actor: 'Local User'
        })
      }

      const duplicateCount = newRecords.filter(
        record => record.duplicateOf
      ).length

      setRecords(previous => [...newRecords, ...previous])
      setAuditLogs(previous => [...newEvents.reverse(), ...previous])

      setMessage(
        `${newRecords.length} file(s) added. ${duplicateCount} duplicate(s) detected.`
      )

    } catch (error) {
      console.error(error)
      setMessage('Unable to process files. Please try again.')
    } finally {
      setLoading(false)
      event.target.value = ''
    }
  }

  // Verify evidence by re-uploading the file
  async function verifyFile(record, file) {
    setMessage('')

    try {
      const currentHash = await generateHash(file)
      const isValid = currentHash === record.hash
      const newStatus = isValid ? 'Verified' : 'Mismatch'

      setRecords(previous =>
        previous.map(item =>
          item.id === record.id
            ? { ...item, status: newStatus }
            : item
        )
      )

      addAuditEvent(
        isValid ? 'Integrity Verified' : 'Hash Mismatch',
        record,
        isValid
          ? 'Uploaded file hash matches the recorded SHA-256 fingerprint.'
          : 'Uploaded file hash does not match the recorded fingerprint.'
      )

      setMessage(
        isValid
          ? `${record.name}: Integrity check passed.`
          : `${record.name}: Hash mismatch detected.`
      )

    } catch (error) {
      console.error(error)
      setMessage('Verification failed.')
    }
  }

  return (
    <section className="vault">

      <div className="vault-intro">
        <div>
          <span className="eyebrow">DIGITAL EVIDENCE MANAGEMENT</span>
          <h2>Evidence Vault</h2>
          <p>Manage evidence records and verify file integrity.</p>
        </div>

        <label className="upload-button">
          + Upload Evidence
          <input
            type="file"
            multiple
            hidden
            onChange={handleUpload}
            disabled={loading}
          />
        </label>
      </div>

      <div className="vault-stats">

        <div className="stat-card">
          <small>TOTAL RECORDS</small>
          <h2>{records.length}</h2>
        </div>

        <div className="stat-card">
          <small>VERIFIED</small>
          <h2>
            {records.filter(r => r.status === 'Verified').length}
          </h2>
        </div>

        <div className="stat-card">
          <small>DUPLICATE FILES</small>
          <h2>
            {records.filter(r => r.duplicateOf).length}
          </h2>
        </div>

        <div className="stat-card">
          <small>AUDIT EVENTS</small>
          <h2>{auditLogs.length}</h2>
        </div>

      </div>

      {message && (
        <div className="vault-message">{message}</div>
      )}

      {loading && (
        <div className="vault-message">Processing evidence...</div>
      )}

      {/* Evidence Records */}

      <div className="panel evidence-panel">

        <div className="panel-heading">
          <div>
            <h3>Evidence Records</h3>
            <p>Uploaded evidence and integrity details</p>
          </div>
          <span>{records.length} RECORDS</span>
        </div>

        {records.length === 0 ? (

          <div className="empty-vault">
            <div>◈</div>
            <h3>No evidence records yet</h3>
            <p>Upload a file to generate its SHA-256 fingerprint.</p>
          </div>

        ) : (

          <div className="evidence-list">

            {records.map(record => (

              <div className="evidence-item" key={record.id}>

                <div className="file-icon">▤</div>

                <div className="evidence-info">
                  <h4>{record.name}</h4>

                  <small>
                    {record.size} · {record.type}
                  </small>

                  <div className="hash-value">
                    SHA-256: {record.hash}
                  </div>

                  <small>Added: {record.date}</small>

                  {record.duplicateOf && (
                    <small className="duplicate-info">
                      Duplicate of: {record.duplicateOf}
                    </small>
                  )}
                </div>

                <div className="evidence-actions">

                  <span className={
                    record.status === 'Verified'
                      ? 'tag completed'
                      : 'tag review'
                  }>
                    {record.status}
                  </span>

                  {record.duplicateOf && (
                    <span className="tag duplicate">
                      Duplicate
                    </span>
                  )}

                  <label className="verify-button">
                    Verify File
                    <input
                      type="file"
                      hidden
                      onChange={event => {
                        const file = event.target.files?.[0]
                        if (file) verifyFile(record, file)
                        event.target.value = ''
                      }}
                    />
                  </label>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

      {/* Chain of Custody */}

      <div className="panel audit-panel">

        <div className="panel-heading">
          <div>
            <h3>Chain of Custody</h3>
            <p>Evidence activity and verification history</p>
          </div>

          <span>{auditLogs.length} EVENTS</span>
        </div>

        {auditLogs.length === 0 ? (

          <div className="empty-vault">
            <div>◷</div>
            <h3>No audit events yet</h3>
            <p>Evidence activities will appear here.</p>
          </div>

        ) : (

          <div className="audit-list">

            {auditLogs.map(log => (

              <div className="audit-item" key={log.id}>

                <div className="audit-marker">●</div>

                <div className="audit-content">

                  <div className="audit-heading">
                    <strong>{log.action}</strong>
                    <small>{log.date}</small>
                  </div>

                  <h4>{log.fileName}</h4>
                  <p>{log.details}</p>

                  <div className="audit-hash">
                    SHA-256: {log.hash}
                  </div>

                  <small>Actor: {log.actor}</small>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <div className="vault-note">
        <b>INTEGRITY NOTICE</b>
        <p>
          SHA-256 fingerprints help detect file changes.
          Audit history records upload and verification events.
          This browser-based prototype is not tamper-proof or
          a court-ready chain-of-custody system.
        </p>
      </div>

    </section>
  )
}

export default EvidenceVault
