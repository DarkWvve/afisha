import { useState } from 'react'
import EventCard from '../components/EventCard.jsx'
import { useEvents } from '../context/EventsContext.jsx'
import { sortByDate } from '../utils.js'

export default function Events() {
  const { events } = useEvents()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  const categories = [...new Set(events.map((e) => e.category))]
  const found = sortByDate(events).filter(
    (e) =>
      e.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!category || e.category === category),
  )

  const reset = () => {
    setQuery('')
    setCategory('')
  }

  return (
    <>
      <h1>Афиша</h1>
      <div className="filters">
        <input
          type="search"
          placeholder="Поиск по названию"
          aria-label="Поиск по названию"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Категория"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Все категории</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {found.length ? (
        <div className="grid">
          {found.map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      ) : (
        <>
          <p>Ничего не найдено.</p>
          <button onClick={reset}>Сбросить фильтры</button>
        </>
      )}
    </>
  )
}
