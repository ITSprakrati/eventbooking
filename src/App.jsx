import { useState } from 'react'
import Navbar from './components/Navbar'
import EventList from "./components/EventList";
import BookingSummary from './components/BookingSummary'
const initialEvents = [
  {
    id: 1,
    title: 'React Dev Conference',
    date: 'March 15, 2025',
    location: 'New York, NY',
    seats: 3,
  },
  {
    id: 2,
    title: 'UI/UX Design Summit',
    date: 'April 2, 2025',
    location: 'San Francisco, CA',
    seats: 5,
  },
  {
    id: 3,
    title: 'Open Source Hackathon',
    date: 'April 20, 2025',
    location: 'Austin, TX',
    seats: 2,
  },
  {
    id: 4,
    title: 'Cloud & DevOps Expo',
    date: 'May 10, 2025',
    location: 'Seattle, WA',
    seats: 4,
  },
  {
    id: 5,
    title: 'AI & Machine Learning Bootcamp',
    date: 'June 5, 2025',
    location: 'Boston, MA',
    seats: 1,
  },
]

function App() {
  const [events, setEvents] = useState(initialEvents)
  const [bookedEvents, setBookedEvents] = useState([])
  const handleBookSeat = (eventId) => {
    const selectedEvent = events.find((e) => e.id === eventId)
    if (!selectedEvent || selectedEvent.seats === 0) return
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId ? { ...e, seats: e.seats - 1 } : e
      )
    )
    setBookedEvents((prev) => [...prev, selectedEvent])
  }
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <EventList events={events} onBookSeat={handleBookSeat} />
        <BookingSummary bookedEvents={bookedEvents} />
      </main>
    </div>
  )
}
export default App