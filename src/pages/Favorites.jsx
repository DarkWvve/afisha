import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard.jsx'
import { useEvents } from '../context/EventsContext.jsx'
import { sortByDate } from '../utils.js'

export default function Favorites() {
  const { events, favorites, toggleFavorite } = useEvents()
  const saved = sortByDate(events.filter((e) => favorites.includes(e.id)))

  return (
    <>
      <h1>Избранное</h1>
      {saved.length ? (
        <div className="grid">
          {saved.map((e) => (
            <EventCard key={e.id} event={e}>
              <button onClick={() => toggleFavorite(e.id)}>Удалить</button>
            </EventCard>
          ))}
        </div>
      ) : (
        <>
          <p>Здесь пока пусто. Выберите мероприятие, которое вам интересно.</p>
          <Link to="/events" className="button">Перейти к афише</Link>
        </>
      )}
    </>
  )
}
