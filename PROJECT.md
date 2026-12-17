# Interior Moodboard

Full-stack web app for building interior-design moodboards from real products (furniture, lighting, decor, textiles). A user creates a project per room, adds products by hand (name, price, image URL, store link), places them on a free-form canvas, and sees the total budget.

## Core user flow

Register / log in -> My Projects -> create project (name + room type) -> open project -> add products -> click a product to place it on the canvas -> drag, resize, change layer -> see budget -> come back later and the board is restored.

## Tech stack

**Client** (`client/`): React 19 + Vite, react-router-dom, axios, react-rnd (drag/resize), html2canvas (export canvas to PNG), plain CSS (no Sass, no UI framework), ESLint + Prettier.

**Server** (`server/`): Node.js, Express, PostgreSQL, Prisma **6.19 (pinned on purpose, do not upgrade to 7.x)**, JWT (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`, `nodemon`, axios (for the remove.bg call).

## Project structure

```
client/src/
  pages/        HomePage, SignupPage, LoginPage, MyProjectsPage, TrashPage, InspirationPage, ProjectBoardPage
  components/   Header, AppHeader, Footer, Sidebar, RoomCard, NewProjectModal, RenameModal, ConfirmDeleteModal, AddNewProductModal, AddInspirationModal, ImageViewerModal, ItemModal, buttons/
  context/      AuthContext.jsx   (user, token, login, logout; persisted in localStorage)
  services/     authService, projectService, productService, moodboardService, inspirationService  (axios calls)
  layouts/      MainLayout
  styles/       one CSS file per page/component

server/
  prisma/       schema.prisma, migrations/
  src/
    config/       prisma.js (single PrismaClient)
    routes/       authRoutes, projectRoutes, productRoutes, productItemRoutes, moodboardRoutes, moodboardItemRoutes, inspirationRoutes
    controllers/  authController, projectController, productController, moodboardController, inspirationController
    services/     authService, projectService (also purgeExpiredTrash)
    repositories/ userRepository, projectRepository, productRepository, moodboardRepository, inspirationRepository
    middleware/   authMiddleware.js (requireAuth)
    utils/        errors.js, removeBackground.js
    app.js, server.js (also runs the daily Trash cleanup)
```

## Backend architecture

Layers: `route -> controller -> service -> repository -> Prisma`.
Not every feature has a service: simple reads and ownership-checked CRUD (products, moodboard items, `getAll`/`getOne` projects) go `controller -> repository` directly. Services exist where there is real validation/business logic (auth, project creation).

## Database (Prisma models)

- **User**: id, name, email (unique), password_hash, created_at
- **Project**: id, user_id, name, room_type (required string, e.g. `livingRoom`), created_at, updated_at, deleted_at (nullable; `null` = active, a date = in Trash, soft delete)
- **Product**: id, project_id, name, brand, category, price (Decimal 10,2), img_url, img_no_bg (nullable, base64 data URL), quantity (Int, default 1), link, created_at
- **MoodboardItem**: id, project_id, product_id, x_position (Float), y_position (Float), width, height, z_index (Int)
- **InspirationImage**: id, user_id (belongs to the user, not a project; `onDelete: Cascade`), src (http(s) URL or base64 data URL), created_at

Deleting a Product cascades to its MoodboardItems (`onDelete: Cascade`). Project relations have **no** cascade, so permanently deleting a project removes its MoodboardItems, then Products, then the Project in one transaction (`deleteProjectForever`). A product can appear on the canvas several times (several MoodboardItems with the same product_id).

## API

All routes except auth require `Authorization: Bearer <token>`.

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | returns `{ user, token }` |
| GET / POST | `/api/projects` | list own projects (with per-project `totalBudget` and `itemsCount`, computed on the fly) / create |
| GET | `/api/projects/trash` | own projects in Trash (same shape as the list, with `totalBudget` / `itemsCount`); registered above `/:id` |
| GET | `/api/projects/:id` | one project (404 if it is in Trash) |
| PUT | `/api/projects/:id` | rename, body `{ name }` (trimmed, non-empty; 400 otherwise) |
| DELETE | `/api/projects/:id` | soft delete: sets `deleted_at`, returns 204 (project moves to Trash) |
| PATCH | `/api/projects/:id/restore` | sets `deleted_at = null`, 204 (404 if the project is not in Trash) |
| DELETE | `/api/projects/:id/permanent` | hard delete from the DB, 204 (only for projects already in Trash, else 404) |
| GET / POST | `/api/projects/:id/products` | list / create product (background removal runs on create) |
| PUT / DELETE | `/api/products/:productId` | update / delete product |
| GET / POST | `/api/projects/:id/moodboard` | list canvas items / add a product to canvas (default position and size) |
| PUT / DELETE | `/api/moodboard/:itemId` | update position, size, z_index / remove from canvas |
| GET / POST | `/api/inspiration` | own inspiration images, oldest first / add one, body `{ src }` (http(s) URL or `data:image/(png\|jpeg\|webp\|gif);base64,...`; 400 otherwise) |
| DELETE | `/api/inspiration/:imageId` | delete own image (404 / 403 ownership check) |

Frontend routes: `/home`, `/signup`, `/login`, `/myprojects`, `/trash`, `/inspiration`, `/projects/:id`.

`express.json` body limit is 25mb (needed for base64 uploads; base64 adds ~33%, so files up to ~18MB).

## Conventions (follow these when writing code)

- Server uses ES modules; **relative imports must include the `.js` extension**.
- DB fields are `snake_case`. Project creation sends `roomType` (camelCase) and the server maps it to `room_type`; product and moodboard payloads use the DB field names (`img_url`, `x_position`, ...).
- Errors are always JSON `{ error: "message" }`. Custom classes live in `server/src/utils/errors.js` (`ValidationError` 400, `AuthenticationError` 401, `NotFoundError` 404, `ConflictError` 409, etc.). Controllers catch with `error.statusCode || 500`.
- **Every controller that touches a project, product or moodboard item must verify ownership**: load the resource, resolve its project, and check `project.user_id === req.userId` (404 if missing, 403 if not the owner). Never trust `project_id` from the request body; take it from the URL or from the loaded resource.
- Form values arrive as strings: convert `price` and `quantity` with `Number(...)` on the server before Prisma.
- Login errors must not reveal whether the email exists (same message for unknown email and wrong password).
- Never store derived values (e.g. budget) in the DB; compute them.
- Prisma Client is created once in `server/src/config/prisma.js`; import it from there.
- Frontend services take `token` as an explicit argument; pages read it from `useAuth()`.
- Use `className`, never repeated `id`s inside `.map()`. Modals are "dumb": they collect form data and call a callback prop; the page does the API call and state update.

## Feature notes

- **Auth:** JWT valid for 3h, stored with the user in `localStorage` via `AuthContext`. On a 401 from the projects list the page logs out and redirects to `/login`.
- **Rename / Delete project:** the `•••` menu on a RoomCard opens `RenameModal` (Save / Cancel) or `ConfirmDeleteModal` (Delete / Cancel). `MyProjectsPage` holds `projectToRename` / `projectToDelete` state and does the API calls (`renameProject`, `deleteProject` in `projectService.js`). Delete is a soft delete: the project gets `deleted_at` and disappears from My Projects (`findProjectsByUserId` filters `deleted_at: null`). After rename the page updates only `name` in state, because the server response lacks `itemsCount`/`totalBudget`.
- **Trash:** `TrashPage` (`/trash`, linked from the sidebar) reuses the My Projects header, sidebar and `RoomCard` grid, and loads `getTrashedProjects`. `RoomCard` shows a Restore / Delete menu when it gets the `onRestore` prop (Rename / Delete otherwise). Restore calls `restoreProject` and removes the card from state; Delete opens `ConfirmDeleteModal` (custom `text` prop) and calls `deleteProjectPermanently`. While loading nothing is shown; an empty Trash shows the "Trash is empty" state (`styles/trashPage.css`). Projects older than 30 days in Trash are removed automatically: `purgeExpiredTrash()` runs on server start and then every 24h (`setInterval` in `server.js`, retention constant `TRASH_RETENTION_DAYS`). The timer lives in the process, so nothing is purged while the server is off (it catches up on next start).
- **Inspiration:** `InspirationPage` (`/inspiration`) is a personal per-user image gallery, independent of projects. Layout is a Pinterest-style masonry: same column width, natural image height. Columns are built in JS (not CSS `column-count`) so items read left to right: `[...images, null]` is dealt round-robin into N columns (`getColumnCount(window.innerWidth)`: 5 at >=1800px, 4 by default, 3 <=1100, 2 <=800, 1 <=480; updated on resize). `null` is the dashed "+" tile, always last; it opens `AddInspirationModal` (tabs "By link" / "Upload"; an uploaded file is converted to a base64 data URL with `FileReader` and sent as `src`). Click on an image opens `ImageViewerModal` (full size; closes on backdrop, Esc or ×). The × button on hover opens `ConfirmDeleteModal`, then `deleteInspirationImage`. Images are stored as text in the DB (same trade-off as `img_no_bg`); later they could move to disk/S3 with only a URL in the DB. Errors are only logged to the console for now.
- **Canvas:** `react-rnd` inside a `position: relative` container. Position is saved on drag stop; size on resize stop. Images inside `<Rnd>` need `draggable={false}`, otherwise native browser drag conflicts with react-rnd. z_index cannot go below 0.
- **Quantity shown in the sidebars = number of MoodboardItems of that product on the canvas** (computed on the client), not the stored `Product.quantity` field.
- **Budget:** sum of product prices over all MoodboardItems (a product placed twice counts twice). Shown per project on the My Projects cards (computed on the backend in the projects list).
- **Background removal:** on product creation the server calls remove.bg with `img_url` and stores the result in `img_no_bg`. It is fault-tolerant: if the call fails the product is still created with `img_no_bg = null`, and the UI uses `img_no_bg || img_url`. The free tier is limited (about 50 previews/month).
- **Category filter:** the left sidebar filters products by category (case-insensitive match against `product.category`).
- **Save button** in the board header exports the canvas to a PNG with html2canvas. Images from external domains may fail because of CORS; `img_no_bg` (base64) works.

## Deployment

- **DB:** Neon (PostgreSQL, Frankfurt). `server/neon.ts` and `.neon` come from `neon init`; `server/.env` `DATABASE_URL` points to Neon, so local dev uses the same DB as production.
- **Server:** Render Web Service (Frankfurt, free plan), Root Directory `server`. Build: `npm install && npx prisma generate && npx prisma migrate deploy`. Start: `npm start`. URL: `https://interior-moodboard.onrender.com`. Free plan sleeps after 15 min idle (first request ~50s).
- **Client:** Vercel (Vite), Root Directory `client`. `client/vercel.json` rewrites all routes to `index.html` (SPA). URL: `https://interior-moodboard.vercel.app`.
- **Env vars:**
  - Render: `DATABASE_URL`, `JWT_SECRET`, `REMOVE_BG_API_KEY`, `CLIENT_URL` (origin only: no path, no trailing slash; CORS allows only this origin, open if unset).
  - Vercel: `VITE_API_URL` (server origin, no `/api`). It is inlined at build time, so changing it needs a redeploy. Local value lives in `client/.env.local`.
- Pushing to `main` redeploys both automatically. Schema changes: commit the migration; Render applies it via `migrate deploy`.

## Running the project

Requirements: Node.js, PostgreSQL (create a database first, e.g. `interior_moodboard`).

`server/.env` (do not commit; never put real values in this file):
```
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/interior_moodboard?schema=public
JWT_SECRET=<long random string>
REMOVE_BG_API_KEY=<remove.bg API key>
PORT=3000
```

Commands:
```
cd server
npm install
npx prisma migrate dev
npx prisma generate
npm run dev        # http://localhost:3000

cd client
npm install
npm run dev        # http://localhost:5173
```

## How to work with the author

- The author is a student and writes the code herself. Default to review and explanation, not full solutions. Give full code only for genuinely complex parts.
- Explain the "why" briefly, with a concrete analogy when it helps. Step-by-step explanation first, then code.
- Keep code chunks small; do not dump large files.
- Reply in Russian unless asked otherwise. Code and comments stay in English.
- Environment: Windows, PowerShell, VS Code, pgAdmin, Postman.
