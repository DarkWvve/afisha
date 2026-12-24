import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Events from './pages/Events.jsx'
import EventPage from './pages/EventPage.jsx'
import Favorites from './pages/Favorites.jsx'
import AddEvent from './pages/AddEvent.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventPage />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/add" element={<AddEvent />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
