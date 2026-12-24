import { Link, useParams } from 'react-router-dom'
import { useEvents } from '../context/EventsContext.jsx'
import { formatDate } from '../utils.js'

export default function EventPage() {
  const { id } = useParams()
  const { events, favorites, toggleFavorite } = useEvents()
  const event = events.find((e) => String(e.id) === id)

  if (!event) {
    return (
      <>
        <h1>Мероприятие не найдено</h1>
        <p><Link to="/events">Вернуться к афише</Link></p>
      </>
    )
  }

  const isFavorite = favorites.includes(event.id)

  return (
    <article>
      <span className="tag">{event.category}</span>
      <h1>{event.title}</h1>
      <p>{formatDate(event.date)}, {event.time} · {event.place}</p>
      <p className="description">{event.description}</p>
      <h2>Программа</h2>
      {event.program?.length ? (
        <ol>
          {event.program.map((item) => <li key={item}>{item}</li>)}
        </ol>
      ) : (
        <p>Программа пока не опубликована.</p>
      )}
      <button onClick={() => toggleFavorite(event.id)}>
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
      <p><Link to="/events">← К афише</Link></p>
    </article>
  )
}
