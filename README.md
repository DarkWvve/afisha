# Афиша кампуса

Одностраничное приложение на React: поиск мероприятий, добавление событий и избранное без регистрации.

## Запуск

Нужен Node.js 20.19+ или 22.12+.

    npm install
    npm run dev

Затем откройте адрес из терминала (обычно http://localhost:5173).
Сборка: `npm run build`.

## Структура

- `src/data/events.json` — 9 событий трёх категорий
- `src/context/EventsContext.jsx` — события, избранное, localStorage
- `src/components` — Layout (меню) и карточка события
- `src/pages` — страницы по маршрутам `/`, `/events`, `/events/:id`, `/favorites`, `/add`, 404

В localStorage хранятся `favorites` (идентификаторы) и `userEvents` (добавленные события).
