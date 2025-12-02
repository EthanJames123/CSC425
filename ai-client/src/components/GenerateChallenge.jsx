import React, { useState } from 'react'
import axios from 'axios'

export default function GenerateChallenge() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [show, setShow] = useState(false)

  async function onGenerate() {
    setLoading(true)
    try {
      const res = await axios.post('/ai/generateChallenge', { difficulty: 'easy' })
      setResult(res.data)
      setShow(true)
    } catch (e) {
      setResult({ error: e.message })
      setShow(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button onClick={onGenerate} disabled={loading}>
        {loading ? 'Generating…' : 'Generate AI Challenge'}
      </button>

      {show && (
        <div className="modal">
          <div className="modal-content">
            <button className="close" onClick={() => setShow(false)}>×</button>
            <h3>AI Result</h3>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{result && (result.result || JSON.stringify(result, null, 2))}</pre>
          </div>
        </div>
      )}
    </div>
  )
}
