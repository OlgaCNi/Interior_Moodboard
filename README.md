# Interior Moodboard

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma_6-2D3748?logo=prisma&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)

A full-stack interior design application that allows users to create interactive moodboards using real furniture, lighting, decor, and other interior products.

**Live demo:** https://interior-moodboard.vercel.app (the free server sleeps when idle, so the first request can take about a minute).

## Key Features

- **Authentication:** user registration and login with JWT-based authentication.
- **Room-based project management:** create, rename, delete, and restore room-based projects, with automatic Trash cleanup after 30 days.
- **Product catalog:** add products (name, brand, category, price, image, store link) and filter them by category.
- **Automatic background removal:** product images are processed via the remove.bg API.
- **Interactive canvas:** drag, resize, and reorder layers of products on a free-form board.
- **Persistent canvas state:** item positions, dimensions, and layer order are saved in the database.
- **Budget tracking:** real-time budget calculation based on products placed on the moodboard.
- **PNG export:** save the finished moodboard as an image.
- **Inspiration gallery:** a personal masonry gallery, with images added by link or upload.

## Technical Highlights

- **Layered backend architecture:** separation of routes, controllers, services, and repositories, with business logic isolated in the service layer where applicable.
- **Resource-level authorization:** ownership validation for project, product, and moodboard endpoints to prevent unauthorized access to other users' resources. Project ownership is verified server-side rather than relying on client-provided identifiers.
- **Derived data:** budget and item counts are calculated dynamically rather than stored separately, reducing the risk of data inconsistency.
- **Soft delete with retention:** Trash uses a `deleted_at` column; a scheduled job purges projects older than 30 days, and permanent deletion runs in a single transaction.
- **Fault-tolerant third-party integration:** if remove.bg fails, the product is still created and the UI falls back to the original image.
- **Consistent error handling:** custom error classes (`ValidationError`, `NotFoundError`, ...) mapped to JSON `{ error }` responses with proper status codes.
- **Authentication and password protection:** bcryptjs password hashing, JWT tokens with a 3-hour expiration, and generic login error messages to prevent user enumeration.
- **Client architecture:** persistent authentication context, protected routes, a dedicated Axios service layer, and presentational modal components with API logic handled at the page level.

## Tech stack

| Part               | Stack                                                                      |
| ------------------ | -------------------------------------------------------------------------- |
| Client (`client/`) | React 19, Vite, react-router-dom, axios, react-rnd, html2canvas, plain CSS |
| Server (`server/`) | Node.js, Express 5, PostgreSQL, Prisma 6.19, JWT, bcryptjs                 |

> Prisma is pinned to version 6.19 for compatibility with the current project configuration.

## Getting started

Requirements: Node.js, PostgreSQL (create a database first, e.g. `interior_moodboard`).

### 1. Server

Create `server/.env`:

```
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/interior_moodboard?schema=public
JWT_SECRET=<long random string>
REMOVE_BG_API_KEY=<remove.bg API key>
PORT=3000
```

Then:

```
cd server
npm install
npx prisma migrate dev
npx prisma generate
npm run dev
```

Runs on http://localhost:3000.

### 2. Client

Create `client/.env.local`:

```
VITE_API_URL=http://localhost:3000
```

Then:

```
cd client
npm install
npm run dev
```

Runs on http://localhost:5173.

## Deployment

Neon (PostgreSQL), Render (server) and Vercel (client). Server env vars: `DATABASE_URL`, `JWT_SECRET`, `REMOVE_BG_API_KEY`, `CLIENT_URL` (client origin for CORS). Client env var: `VITE_API_URL` (server origin). Details in [PROJECT.md](PROJECT.md).

## Project structure

```
client/src/   pages, components, context (auth), services (axios), layouts, styles
server/
  prisma/     schema.prisma, migrations
  src/        routes -> controllers -> services -> repositories -> Prisma
```

See [PROJECT.md](PROJECT.md) for the full architecture, data model, API reference, and conventions.

## Notes

- Background removal is subject to the limits of the remove.bg API plan. If the call fails, the original image is used.
- Exporting the canvas may fail for images from external domains (CORS); images with a removed background (base64) export fine.
- Never commit `server/.env`.
