
import { useState } from 'react'
import exifr from 'exifr'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} Bytes`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function displayValue(value) {
  if (value === undefined || value === null || value === '') {
    return 'Not available'
  }

  if (value instanceof Date) {
    return value.toLocaleString()
  }

  if (typeof value === 'object') {
    return JSON.stringify(value)
  }

  return String(value)
}

export default function MetadataAnalyzer() {
  const [file, setFile] = useState(null)
  const [metadata, setMetadata] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleFileChange(event) {
    const selectedFile = event.target.files[0]

    if (!selectedFile) return

    setFile(selectedFile)
    setMetadata(null)
    setError('')
    setLoading(true)

    const extension = selectedFile.name
      .split('.')
      .pop()
      .toLowerCase()

    const details = {
      'FILE INFORMATION': {
        'File Name': selectedFile.name,
        'File Type': selectedFile.type || 'Unknown',
        'File Size': formatSize(selectedFile.size),
        'Extension': extension.toUpperCase(),
        'Last Modified': new Date(
          selectedFile.lastModified
        ).toLocaleString()
      }
    }

    try {
      if (
        ['jpg', 'jpeg', 'png', 'tiff', 'webp', 'heic'].includes(extension)
      ) {
        const exifData = await exifr.parse(selectedFile, true)

        details['IMAGE METADATA'] = {
          'Camera Make': displayValue(exifData?.Make),
          'Camera Model': displayValue(exifData?.Model),
          'Date Taken': displayValue(
            exifData?.DateTimeOriginal || exifData?.CreateDate
          ),
          'Image Width': displayValue(
            exifData?.ExifImageWidth || exifData?.ImageWidth
          ),
          'Image Height': displayValue(
            exifData?.ExifImageHeight || exifData?.ImageHeight
          ),
          'Orientation': displayValue(exifData?.Orientation),
          'GPS Latitude': displayValue(exifData?.latitude),
          'GPS Longitude': displayValue(exifData?.longitude)
        }
      } else if (extension === 'pdf') {
        const buffer = await selectedFile.arrayBuffer()

        const pdf = await pdfjsLib.getDocument({
          data: new Uint8Array(buffer)
        }).promise

        const info = await pdf.getMetadata()
        const pdfInfo = info.info || {}

        details['PDF METADATA'] = {
          'Title': displayValue(pdfInfo.Title),
          'Author': displayValue(pdfInfo.Author),
          'Creator': displayValue(pdfInfo.Creator),
          'Producer': displayValue(pdfInfo.Producer),
          'Creation Date': displayValue(pdfInfo.CreationDate),
          'Modification Date': displayValue(pdfInfo.ModDate),
          'PDF Pages': displayValue(pdf.numPages),
          'PDF Version': displayValue(pdfInfo.PDFFormatVersion)
        }

        await pdf.destroy()
      } else {
        details['ANALYSIS'] = {
          'Result': 'Basic file metadata only',
          'Note': 'Advanced metadata extraction is not supported for this file type yet.'
        }
      }

      setMetadata(details)

    } catch (err) {
      console.error('Metadata extraction error:', err)

      setError(
        'Could not extract advanced metadata. Check the file format or browser console.'
      )

      setMetadata(details)

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="metadata-page">

      <div className="metadata-header">
        <div>
          <h1>Metadata Analyzer</h1>
          <p>Advanced digital evidence metadata extraction.</p>
        </div>
      </div>

      <div className="metadata-upload">

        <div className="metadata-icon">⌕</div>

        <h2>Analyze Evidence File</h2>

        <p>Select an image or PDF to inspect its metadata.</p>

        <label className="metadata-button">
          Select Evidence

          <input
            type="file"
            accept=".jpg,.jpeg,.png,.tiff,.webp,.heic,.pdf"
            hidden
            onChange={handleFileChange}
          />
        </label>

        {file && (
          <p className="selected-file">{file.name}</p>
        )}

        {loading && (
          <p>Extracting metadata...</p>
        )}

        {error && (
          <p className="metadata-error">{error}</p>
        )}

      </div>

      {metadata && (
        <div className="metadata-results">

          <h2>Extracted Metadata</h2>

          {Object.entries(metadata).map(([section, fields]) => (
            <div key={section}>

              <h3 className="metadata-section-title">
                {section}
              </h3>

              <div className="metadata-grid">

                {Object.entries(fields).map(([label, value]) => (
                  <div className="metadata-item" key={label}>

                    <span>{label.toUpperCase()}</span>

                    <strong>{displayValue(value)}</strong>

                  </div>
                ))}

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  )
}
