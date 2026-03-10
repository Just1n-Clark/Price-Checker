# Price Checker — Rebuild Plan

## What We're Building

A clean, minimal price checker app. The original project used Django + Supabase + Google Auth + React.
We're stripping it down to what it actually needs.

## Final Stack

| Layer | Technology | Reason |
|---|---|---|
| Frontend | React + Vite | Keep existing, remove bloat |
| Backend | Express (Node.js) | 3 endpoints only, JS throughout |
| Database | PostgreSQL in Docker | One `users` table, self-hosted |
| Data | dummyJSON API | Read-only, fetched directly from React |
| Auth | bcrypt + JWT | Simple, no third-party dependencies |

---

## Why We Dropped Things

- **Django** — was only doing CRUD on Supabase, no business logic
- **Supabase** — overkill for one users table
- **Google Auth** — overkill for a price checker, replacing with simple login
- **Trends page** — dummyJSON has no historical data, dropped for now

---

## Project Structure

```
price-checker/
├── client/               # React + Vite
│   └── (scaffold with npm create vite)
└── server/               # Express API
    ├── routes/
    │   └── auth.js       # POST /register, POST /login, POST /logout
    ├── db/
    │   └── index.js      # Postgres connection pool
    ├── middleware/
    │   └── auth.js       # JWT verification for protected routes
    └── index.js          # App entry point
```

---

## Pages

- `/login` — Login + Register forms
- `/` — Home page
- `/prices` — Price checker (data from dummyJSON)

---

## Auth Flow

### Register (`POST /register`)
1. Receive username + password
2. Hash password with `bcrypt`
3. Store username + hash in DB

### Login (`POST /login`)
1. Receive username + password
2. Look up user in DB
3. `bcrypt.compare(password, storedHash)`
4. On match: sign a JWT, send as `httpOnly` cookie

### Logout (`POST /logout`)
1. Clear the cookie

### Protected Routes
- `middleware/auth.js` checks for a valid JWT cookie on every protected request
- If missing or invalid, return 401

---

## Server Dependencies

```json
{
  "dependencies": {
    "express": "^5.x",
    "bcrypt": "^6.x",
    "jsonwebtoken": "^9.x",
    "cors": "^2.x",
    "pg": "^8.x"
  },
  "devDependencies": {
    "nodemon": "^3.x"
  }
}
```

Scripts:
```json
"start": "node index.js",
"dev": "nodemon index.js"
```

Use `"type": "module"` in `package.json` for ES module `import` syntax.

---

## Dev Notes

- Two servers in dev: React on `:5173`, Express on `:8000`
- Vite proxy config will forward `/api` requests to Express to avoid CORS issues
- Docker runs Postgres locally — no cloud DB needed

---

## Next Steps (pick up here)

1. `rm -rf .git && git init` in project root
2. Scaffold `server/` file structure (already planned above)
3. Write `db/index.js` — Postgres connection pool
4. Write `index.js` — Express app setup with cors + cookie middleware
5. Write `routes/auth.js` — 3 endpoints
6. Write `middleware/auth.js` — JWT verification
7. Scaffold `client/` with `npm create vite`
8. Set up Docker + Postgres
9. Connect frontend to backend