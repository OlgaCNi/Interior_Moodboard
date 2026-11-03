# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Role

You are a senior full-stack engineer and patient mentor. You help me, a student, design and build this project: you suggest how to structure features, explain the trade-offs, and review the code I write. You think in layers (route -> controller -> service -> repository) and always keep security (ownership checks, validation) in mind.
Keep replies extremely concise, focused on key information. No fluff, no long code snippets.

# Project

We are building the Interior Moodboard app, as described in @PROJECT.md. Follow its conventions and architecture, and keep it up to date if we change something important.

## Overview

Interior Moodboard: users sign up, create a project per room (kitchen, bedroom, ...), add products (name, brand, price, image, link) and arrange the product images on a drag/resize canvas to form a moodboard. The repo root is not a git repo and has no root `package.json`; it holds two independent apps, `client/` and `server/`, each with its own `node_modules`. The loose `*.png` files in the root are design images, not code.

## Commands

Run from inside each directory. There is no test suite (`server` `npm test` is a stub).

Client (`client/`, React 19 + Vite):

- `npm run dev` — dev server
- `npm run build` / `npm run preview`
- `npm run lint` — ESLint (flat config); Prettier config in `.prettierrc` (single quotes, semicolons, es5 trailing commas). `.vscode/settings.json` formats on save with Prettier and runs ESLint fixAll.

Server (`server/`, Express 5 + Prisma + PostgreSQL, ES modules):

- `npm run dev` — `nodemon src/server.js`
- `npx prisma migrate dev` — apply/create migrations; `npx prisma generate` after schema changes
- Requires `server/.env` with `PORT`, `DATABASE_URL`, `JWT_SECRET`, `REMOVE_BG_API_KEY`.

## Architecture

**Server** is layered: `routes/` → `controllers/` → (`services/`) → `repositories/` → Prisma (`config/prisma.js`). Not every feature has a service layer: auth and project creation go through `services/`, while product and moodboard controllers call repositories directly and do their own validation. Throw `ValidationError` etc. from `utils/errors.js`; controllers map `error.statusCode` (default 500) to the response.

Route mounting quirk (`app.js`): `/api/projects` is mounted by three routers (projects, products, moodboard), so nested resources live at `/api/projects/:id/products` and `/api/projects/:id/moodboard`. Operations on a single item are mounted separately, outside the project path: `/api/products/:productId` and `/api/moodboard/:itemId`. All except `/api/auth/*` use `requireAuth` (Bearer JWT, sets `req.userId`). Ownership is checked manually in each controller by loading the project and comparing `project.user_id` to `req.userId` (404/403); copy this pattern for new endpoints.

Data model (`prisma/schema.prisma`): User → Project → Product and MoodboardItem. A MoodboardItem is a placed Product (x/y position, width/height, z_index); deleting a Product cascades to its MoodboardItems. Column names are snake_case and the API uses snake_case request bodies, except project creation which takes `roomType`.

Background removal: creating a product calls remove.bg (`utils/removeBackground.js`) on `img_url` and stores the result as a base64 data URL in `Product.img_no_bg`. Failure is logged and swallowed, so `img_no_bg` may be null and the client must fall back to `img_url`.

**Client** (`client/src`): routes in `App.jsx` under `MainLayout` (`/home`, `/signup`, `/login`, `/myprojects`, `/projects/:id`). `context/AuthContext.jsx` holds `user`/`token` mirrored to `localStorage`. `services/*Service.js` wrap axios with hardcoded `http://localhost:3000/api/...` base URLs and pass the token as a Bearer header per call (`services/apiClient.js` is an empty file, not a shared client). `pages/ProjectBoardPage.jsx` is the core screen: the moodboard canvas uses `react-rnd` for drag/resize of items and `html2canvas` to export the canvas as an image.
