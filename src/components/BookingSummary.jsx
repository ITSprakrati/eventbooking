
function BookingSummary({ bookedEvents }) {
  return (
    <aside className="booking-summary">
      <h2 className="section-title">My Bookings</h2>
      {bookedEvents.length === 0 ? (
        <p className="empty-message">No bookings yet. Go grab a seat!</p>
      ) : (
        <ul className="booking-list">
          {bookedEvents.map((event, index) => (
            <li key={index} className="booking-item">
              <span className="booking-event-name">{event.title}</span>
              <span className="booking-event-date">{event.date}</span>
            </li>
          ))}
        </ul>
      )}
      {bookedEvents.length > 0 && (
        <p className="booking-total">
          Total booked: <strong>{bookedEvents.length}</strong>
        </p>
      )}
    </aside>
  )
}
export default BookingSummary