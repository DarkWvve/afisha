const toDate = (event) => new Date(`${event.date}T${event.time}`)

export const sortByDate = (events) =>
  [...events].sort((a, b) => toDate(a) - toDate(b))

// Ближайшие — только те, что ещё не начались
export const getUpcoming = (events, count) =>
  sortByDate(events.filter((e) => toDate(e) >= new Date())).slice(0, count)

export const formatDate = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
