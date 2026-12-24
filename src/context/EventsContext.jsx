import { createContext, useContext, useEffect, useState } from 'react'
import baseEvents from '../data/events.json'

const EventsContext = createContext(null)

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

// Состояние, которое сохраняется в localStorage
function useStoredList(key) {
  const [list, setList] = useState(() => load(key))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(list))
    } catch {
      // хранилище недоступно: данные живут до перезагрузки
    }
  }, [key, list])

  return [list, setList]
}

export function EventsProvider({ children }) {
  const [userEvents, setUserEvents] = useStoredList('userEvents')
  const [favorites, setFavorites] = useStoredList('favorites')
  const events = [...baseEvents, ...userEvents]

  const addEvent = (data) => {
    const id = Math.max(0, ...events.map((e) => e.id)) + 1
    setUserEvents((prev) => [...prev, { ...data, id, program: [] }])
    return id
  }

  const toggleFavorite = (id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )

  return (
    <EventsContext.Provider value={{ events, favorites, addEvent, toggleFavorite }}>
      {children}
    </EventsContext.Provider>
  )
}

export const useEvents = () => useContext(EventsContext)
