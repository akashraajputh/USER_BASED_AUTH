# Frontend (Vite + React)

Quick start (inside `frontend`):

```powershell
cd frontend
npm install
npm run dev
```

This is a minimal scaffold with pages:
- `/` — Stores list
- `/signup` — Registration form with client-side validation
- `/login` — Login (placeholder)
- `/stores/:id` — Store details and rating submit

The frontend currently calls backend endpoints under `/api/*`. When the backend is running and routes implemented, the frontend will integrate with them.
