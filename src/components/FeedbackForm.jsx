import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function FeedbackForm() {
  const [message, setMessage] = useState('')
  const [category, setCategory] = useState('General')
  const [success, setSuccess] = useState('')

  const submitFeedback = async (e) => {
    e.preventDefault()

    const { error } = await supabase.from('feedback').insert([
      {
        message,
        category
      }
    ])

    if (!error) {
      setSuccess('Feedback submitted successfully!')
      setMessage('')
    }
  }

  return (
    <div className="card">
      <h2>Anonymous Feedback</h2>

      <form onSubmit={submitFeedback}>
        <textarea
          placeholder="Enter feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>General</option>
          <option>Bug Report</option>
          <option>Suggestion</option>
        </select>

        <button type="submit">Submit Feedback</button>
      </form>

      {success && <p>{success}</p>}
    </div>
  )
}