
function EventCard({ event, onBookSeat }) {
  const isFullyBooked = event.seats === 0

  return (
    <div className={`event-card ${isFullyBooked ? 'fully-booked' : ''}`}>
      <div className="event-card-header">
        <h3 className="event-title">{event.title}</h3>
        <span className={`seats-badge ${event.seats <= 1 && !isFullyBooked ? 'low' : ''}`}>
          {isFullyBooked ? '0 seats' : `${event.seats} seats left`}
        </span>
      </div>

      <div className="event-details">
        <p className="event-info">📅 {event.date}</p>
        <p className="event-info">📍 {event.location}</p>
      </div>

      <div className="event-card-footer">
        
        {isFullyBooked ? (
          <span className="fully-booked-label">Fully Booked</span>
        ) : (
          <button
            className="book-btn"
            onClick={() => onBookSeat(event.id)}
          >
            Book Seat
          </button>
        )}
      </div>
    </div>
  )
}

export default EventCard