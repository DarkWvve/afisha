import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header className="header">
        <span className="logo">Афиша кампуса</span>
        <nav>
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/events">Афиша</NavLink>
          <NavLink to="/favorites">Избранное</NavLink>
          <NavLink to="/add">Предложить мероприятие</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
