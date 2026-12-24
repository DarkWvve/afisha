import { Link } from 'react-router-dom'
import { formatDate } from '../utils.js'

export default function EventCard({ event, children }) {
  return (
    <article className="card">
      <span className="tag">{event.category}</span>
      <h3>
        <Link to={`/events/${event.id}`}>{event.title}</Link>
      </h3>
      <p>{formatDate(event.date)}, {event.time}</p>
      <p>{event.place}</p>
      {children}
    </article>
  )
}
