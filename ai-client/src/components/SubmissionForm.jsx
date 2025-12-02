import React, { useState } from 'react'
import axios from 'axios'

export default function SubmissionForm() {
  const [content, setContent] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fileName, setFileName] = useState(null)

  async function handleFileChange(e) {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    setFileName(file.name)
    try {
      const text = await file.text()
      setContent(text)
    } catch (err) {
      console.error('Failed to read file', err)
    }
  }

  async function submit() {
    setLoading(true)
    try {
      const payload = { content, filename: fileName }
      const res = await axios.post('/ai/submitForFeedback', payload)
      setResult(res.data)
    } catch (e) {
      setResult({ error: e.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h4>Submit for AI Feedback</h4>
      <div style={{ marginBottom: 8 }}>
        <label>
          Upload file (optional):{' '}
          <input type="file" accept=".js,.py,.txt,.java,.cpp" onChange={handleFileChange} />
        </label>
      </div>
      <textarea rows={10} cols={80} value={content} onChange={e => setContent(e.target.value)} placeholder="Paste code or text here (file content will populate this field)" />
      <br />
      <button onClick={submit} disabled={loading || !content}>
        {loading ? 'Submitting…' : 'Submit for Feedback'}
      </button>
      {result && (
        <div style={{ marginTop: 12 }}>
          <h5>Feedback</h5>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{result.feedback || JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
