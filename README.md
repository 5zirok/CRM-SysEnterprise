# POS-CRM Starter (SSR + File DB)

Моно-репозиторий для офлайн-торговли (POS) на базе:
- **Frontend:** Next.js (SSR, HTML5, Tailwind)
- **Backend:** NestJS (Fastify), файловая БД (JSONL + индексы)
- **Auth:** сессии (JWT cookie), роли (RBAC)
- **Dev:** Docker Compose
- **Хранилище:** ./data/ (локально), с журналом событий

## Быстрый старт (локально)
```bash
# 1) Установите Node.js 20+ и pnpm (или npm/yarn)
corepack enable
pnpm i
pnpm -r build
pnpm dev  # поднимет backend и frontend
```

## Docker
```bash
docker compose up --build
```

## Структура
```
apps/
  backend/    NestJS API + файловая БД
  frontend/   Next.js SSR UI (POS)
packages/
  filedb/     Лёгкая файловая БД (JSONL + индексы)
data/         Данные (создаётся при старте)
```

## .env
Скопируйте `.env.example` в `.env` и при необходимости измените.