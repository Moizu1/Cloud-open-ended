export default function FeedbackItem({ item, toggleReview, deleteFeedback }) {
  return (
    <div className="card">
      <h3>{item.category}</h3>

      <p>{item.message}</p>

      <p className={`feedback-status ${item.is_reviewed ? 'reviewed' : 'pending'}`}>
        {item.is_reviewed ? 'Reviewed ✅' : 'Pending ⏳'}
      </p>

      <p>
        Submitted:
        {' '}
        {new Date(item.created_at).toLocaleString()}
      </p>

      <div style={{ marginTop: '20px' }}>
        <button onClick={() => toggleReview(item)}>
          Toggle Review
        </button>

        <button
          onClick={() => deleteFeedback(item.id)}
          style={{
            marginLeft: '10px',
            background: '#ff4d4d',
            color: 'white'
          }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}