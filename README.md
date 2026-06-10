# Todos Dashboard

A small task management dashboard built with React, TypeScript, and Redux Toolkit. Fetches real data from a public REST API, supports filtering, pagination, and preserves filter state across page navigation.

---

## Tech Stack

| Tool                 | Purpose                                |
| -------------------- | -------------------------------------- |
| React 19             | UI                                     |
| TypeScript           | Type safety                            |
| React Router 7       | Routing with Data Router API (loaders) |
| Redux Toolkit        | Filter/pagination state                |
| Axios                | HTTP requests                          |
| Vite                 | Build tool                             |
| clsx                 | Conditional CSS class names            |
| react-loader-spinner | Loading spinner                        |

---

## Features

- **Todos list** — table with title, status badge, user name, and Details button
- **Filters** — search by title, filter by status (all / completed / active)
- **Reset filters** — single button clears all filter state
- **Pagination** — 10 todos per page, preserved when navigating back
- **Todo detail page** — shows full info for a single todo
- **Back button** — returns to the list without resetting filters or page
- **Loading state** — spinner shown during route transitions
- **Empty state** — message shown when no todos match filters
- **Error handling** — dedicated error page for API errors, 404s, and network failures

---

## Project Structure

```
src/
├── api/
│   ├── axios.ts          # Axios instance with baseURL
│   ├── todos.ts          # getAllTodos(), getTodoById()
│   └── users.ts          # getUsers()
├── components/
│   ├── Container/        # Page layout wrapper
│   ├── EmptyState/       # "No todos found" message
│   ├── Loader/           # Loading spinner
│   ├── Pagination/       # Prev/Next controls
│   ├── StatusBadge/      # Completed / Active badge
│   ├── TodosFilters/     # Search input + status select + reset button
│   └── TodosTable/       # Todos table with Details button
├── features/
│   └── todos/
│       └── todosSlice.ts # Redux slice: search, status, page
├── pages/
│   ├── ErrorPage/        # Handles API/network/404 errors
│   ├── TodoDetailPage/   # /todos/:id
│   └── TodosPage/        # /todos
├── routes/
│   └── router.tsx        # createBrowserRouter with loaders
├── store/
│   └── store.ts          # Redux store + typed hooks
└── types/
    ├── filters.ts        # StatusFilter type
    ├── todo.ts           # Todo interface
    └── user.ts           # User interface
```

---

## API

Data is fetched from [JSONPlaceholder](https://jsonplaceholder.typicode.com):

| Endpoint         | Used for               |
| ---------------- | ---------------------- |
| `GET /todos`     | Full list of 200 todos |
| `GET /todos/:id` | Single todo detail     |
| `GET /users`     | User names for display |

On the `/todos` route, todos and users are fetched **in parallel** using `Promise.all` inside the route loader — data is ready before the component renders.

---

## State Management

Redux Toolkit manages UI state only — filter values and current page:

```
store.todos = {
  search: string   // current search query
  status: string   // "all" | "completed" | "active"
  page: number     // current pagination page
}
```

Server data (todos, users) lives in the route loader and is accessed via `useLoaderData()`. Filtered and paginated results are derived with `useMemo` — no extra API calls on filter change.

---

## Getting Started

**Requirements:** Node.js 18+, pnpm

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

App runs at `http://localhost:5173`. The root `/` redirects automatically to `/todos`.

---

## Error Handling

A single `errorElement` on the root route catches all errors bubbling up from child routes:

| Scenario                            | Error shown          |
| ----------------------------------- | -------------------- |
| `/todos/99999` — todo doesn't exist | 404 — Not Found      |
| `/unknown-url` — no matching route  | 404 — Not Found      |
| No internet connection              | No connection        |
| API returns 5xx                     | Something went wrong |
