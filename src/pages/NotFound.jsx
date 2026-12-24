import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <h1>Ошибка 404</h1>
      <p>Такой страницы не существует.</p>
      <Link to="/">На главную</Link>
    </>
  )
}
