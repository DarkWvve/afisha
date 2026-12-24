import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard.jsx'
import { useEvents } from '../context/EventsContext.jsx'
import { getUpcoming } from '../utils.js'

export default function Home() {
  const { events } = useEvents()
  const upcoming = getUpcoming(events, 3)

  return (
    <>
      <h1>Афиша кампуса</h1>
      <p>
        Мероприятия университета в одном месте: находите интересные события,
        сохраняйте их в избранное и предлагайте свои. Регистрация не нужна.
      </p>
      <h2>Ближайшие мероприятия</h2>
      {upcoming.length ? (
        <div className="grid">
          {upcoming.map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      ) : (
        <p>Предстоящих мероприятий пока нет.</p>
      )}
      <p><Link to="/events" className="button">Вся афиша</Link></p>
    </>
  )
}
