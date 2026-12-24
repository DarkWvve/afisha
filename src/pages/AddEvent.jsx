import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEvents } from '../context/EventsContext.jsx'

const emptyForm = {
  title: '',
  date: '',
  time: '',
  place: '',
  category: '',
  description: '',
}

const fields = [
  { name: 'title', label: 'Название' },
  { name: 'date', label: 'Дата', type: 'date' },
  { name: 'time', label: 'Время', type: 'time' },
  { name: 'place', label: 'Место проведения' },
]

export default function AddEvent() {
  const { events, addEvent } = useEvents()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const categories = [...new Set(events.map((e) => e.category))]

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()]),
    )
    const found = {}
    Object.keys(data).forEach((key) => {
      if (!data[key]) found[key] = 'Заполните это поле'
    })
    setErrors(found)
    if (Object.keys(found).length) return

    const id = addEvent(data)
    navigate(`/events/${id}`)
  }

  const error = (name) =>
    errors[name] && <span className="error">{errors[name]}</span>

  return (
    <>
      <h1>Предложить мероприятие</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {fields.map(({ name, label, type = 'text' }) => (
          <label key={name}>
            {label}
            <input type={type} name={name} value={form[name]} onChange={handleChange} />
            {error(name)}
          </label>
        ))}
        <label>
          Категория
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Выберите категорию</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          {error('category')}
        </label>
        <label>
          Описание
          <textarea name="description" rows="4" value={form.description} onChange={handleChange} />
          {error('description')}
        </label>
        <button type="submit">Добавить мероприятие</button>
      </form>
    </>
  )
}
