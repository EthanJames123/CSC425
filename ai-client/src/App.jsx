import React from 'react'
import GenerateChallenge from './components/GenerateChallenge'
import SubmissionForm from './components/SubmissionForm'

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h2>AI Practice</h2>
      <GenerateChallenge />
      <hr />
      <SubmissionForm />
    </div>
  )
}
