import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import FeedbackItem from './FeedbackItem'

export default function AdminDashboard() {
  const [feedback, setFeedback] = useState([])

  const fetchFeedback = async () => {
    const { data } = await supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false })

    setFeedback(data || [])
  }

  useEffect(() => {
    fetchFeedback()

    const channel = supabase
      .channel('feedback-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'feedback'
        },
        () => {
          fetchFeedback()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const toggleReview = async (item) => {
    await supabase
      .from('feedback')
      .update({
        is_reviewed: !item.is_reviewed
      })
      .eq('id', item.id)

    fetchFeedback()
  }

  const deleteFeedback = async (id) => {
    await supabase
      .from('feedback')
      .delete()
      .eq('id', id)

    fetchFeedback()
  }

  const logout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div>
      <div className="card">
        <h2>Admin Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {feedback.map((item) => (
        <FeedbackItem
          key={item.id}
          item={item}
          toggleReview={toggleReview}
          deleteFeedback={deleteFeedback}
        />
      ))}
    </div>
  )
}