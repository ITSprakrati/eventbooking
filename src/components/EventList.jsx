import EventCard from "./EventCard";

function EventList({ events, onBookSeat }) {
  return (
    <section className="event-list-section">
      <h2 className="section-title">Upcoming Events</h2>

      <div className="event-grid">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onBookSeat={onBookSeat}
          />
        ))}
      </div>
    </section>
  );
}

export default EventList;
