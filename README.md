# New_project — FullStack Intern Coding Challenge

This repository contains a minimal scaffold for the FullStack intern coding challenge.

Backend stack:
- NestJS (minimal scaffold)
- Prisma ORM
- MySQL (docker-compose)

Quick start (Windows / PowerShell):

1. Start MySQL with Docker Compose:

```powershell
docker-compose up -d
```

2. Install dependencies:

```powershell
npm install
```

3. Generate Prisma client and run migrations (first time):

```powershell
npm run prisma:generate
npm run prisma:migrate
```

4. Start the backend in dev mode:

```powershell
npm run dev
```

Next steps:
- Implement auth (JWT) and role-based guards
- Create REST APIs for users, stores, ratings
- Build React frontend in a separate `frontend/` folder
