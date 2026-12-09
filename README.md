# Nyiram — Mini Project 2 (Back End)

Nyiram is a plant-care management application extended from Week 1. The Week 2 version uses an Express.js REST API, MySQL and Prisma ORM. The existing HTML/CSS/Vanilla JavaScript interface now reads and writes persistent database records through `fetch()`.

## Features

- Dashboard statistics: total plants, plants due for watering, and unique species.
- List and search plants by name/species.
- Create, read, update, and delete plants through the REST API.
- Mark a plant as watered (updates `lastWatered`).
- Category management API and Category–Plant 1:N relation.
- Seed data: 5 categories and 22 plants.
- JSON validation, HTTP status codes, and global error handling.
- Loading, success, and error states in the frontend.

## Tech stack

- Frontend: HTML, CSS, Vanilla JavaScript, Fetch API
- Backend: Node.js, Express.js 5
- Database: MySQL (XAMPP)
- ORM: Prisma 6
- API testing: Postman collection (`postman_collection.json`)

## Requirements

- Node.js 20.19+ (Node.js 24 is supported by this project setup)
- XAMPP with MySQL enabled
- npm

## Setup on Windows + XAMPP

1. Start **MySQL** from XAMPP Control Panel. Apache is not required; Express serves the frontend.
2. Open phpMyAdmin at `http://localhost/phpmyadmin` and create a database named `nyiram_db` (collation `utf8mb4_unicode_ci` is recommended).
3. In the project root, install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env`. The default XAMPP setup commonly uses MySQL user `root` with an empty password:

   ```env
   DATABASE_URL="mysql://root:@localhost:3306/nyiram_db"
   PORT=3000
   CLIENT_ORIGIN="http://127.0.0.1:5500"
   ```

   If your MySQL root account has a password, put it after `root:` and URL-encode special characters. Do not commit `.env`.

5. Generate Prisma Client:

   ```bash
   npx prisma generate
   ```

6. Apply the included migration:

   ```bash
   npx prisma migrate deploy
   ```

   For schema development instead, use `npm run prisma:migrate -- --name init` only if you have not applied the included migration.

7. Insert dummy data (safe to run more than once; existing sample plants are updated):

   ```bash
   npm run prisma:seed
   ```

8. Start the app:

   ```bash
   npm run dev
   ```

9. Open `http://localhost:3000`. Express serves the frontend and API from the same origin.

## Useful commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server with Nodemon |
| `npm start` | Start server normally |
| `npx prisma generate` | Generate Prisma Client |
| `npx prisma migrate deploy` | Apply committed migrations |
| `npm run prisma:seed` | Seed categories and plants |
| `npm run db:studio` | Open Prisma Studio |

## REST API

Base URL: `http://localhost:3000/api`

### Plants

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | `/plants` | List plants; supports `?search=` and `?categoryId=`; includes category | 200 |
| GET | `/plants/:id` | Get one plant and its category | 200 |
| POST | `/plants` | Create plant | 201 |
| PUT | `/plants/:id` | Replace/update plant fields (send complete required fields) | 200 |
| PATCH | `/plants/:id` | Partially update plant | 200 |
| DELETE | `/plants/:id` | Delete plant | 204 |

POST example:

```json
{
  "name": "Monstera",
  "species": "Monstera deliciosa",
  "dateAcquired": "2026-12-01",
  "waterEvery": 5,
  "light": "Indirect Sunlight",
  "notes": "Keep near a bright window.",
  "categoryId": 1
}
```

### Categories

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | `/categories` | List categories with plant counts | 200 |
| GET | `/categories/:id` | Get category with its plants | 200 |
| POST | `/categories` | Create category | 201 |
| PUT/PATCH | `/categories/:id` | Update category | 200 |
| DELETE | `/categories/:id` | Delete category (blocked while plants reference it) | 204 |

### Response format

Successful requests return `{ "success": true, "message": "...", "data": ... }`. Errors return `{ "success": false, "message": "..." }`, optionally with `details`. A successful DELETE returns an empty 204 response.

Common status codes: 200, 201, 204, 400, 404, and 500.

## Database relation

- `Category` has many `Plant` records.
- `Plant` belongs to one `Category` through `categoryId`.
- Deleting a category that still has plants is restricted to prevent orphan records.

## Postman testing

Import `postman_collection.json` into Postman. It includes positive and negative test requests for health, category CRUD, plant CRUD, validation errors, invalid IDs, missing records, and search. Requests use `{{baseUrl}}`; the collection variable defaults to `http://localhost:3000/api`.

## Project structure

```text
Nyiram/
├── prisma/
│   ├── migrations/
│   │   ├── migration_lock.toml
│   │   └── 20261209000000_init/migration.sql
│   ├── schema.prisma
│   └── seed.js
├── public/
│   ├── css/style.css
│   ├── js/
│   │   ├── api.js
│   │   ├── app.js
│   │   ├── helpers.js
│   │   └── render.js
│   └── index.html
├── src/
│   ├── config/app.config.js
│   ├── controllers/categoryController.js
│   ├── controllers/plantController.js
│   ├── middlewares/asyncHandler.js
│   ├── middlewares/errorHandler.js
│   ├── middlewares/validator.js
│   ├── routes/categoryRoutes.js
│   ├── routes/index.js
│   ├── routes/plantRoutes.js
│   └── utils/prismaClient.js, response.js
├── .env.example
├── .gitignore
├── app.js
├── server.js
├── package.json
├── package-lock.json (generated by npm install)
└── postman_collection.json
```

## Notes

- `node_modules/`, `.env`, and `package-lock.json` are not included in this ZIP. Run `npm install`; npm will generate `package-lock.json` for the exact dependency resolution on your machine.
- The `CLIENT_ORIGIN` variable is available for a separate frontend origin. When using the bundled frontend at `http://localhost:3000`, the browser uses the same origin and no separate Live Server is needed.
- The starter Week 1 in-memory array and simulated async storage have been replaced by database-backed API calls.
"# TPM_BE_MiniProject2_Angel_Rica" 
