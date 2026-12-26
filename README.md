# MovieWatchlist Backend API

A RESTful backend service developed as a hands-on practice project to strengthen core backend engineering skills—including relational database modeling, secure authentication, request validation, and interactive API documentation.

Users can register and authenticate via JWT, contribute movies to a shared catalog, and manage personal watchlists with viewing statuses, ratings, and notes.

---

## Features

- **User Authentication & Security:** Secure registration and login using JWT, HTTP cookies (`cookie-parser`), password hashing (`bcrypt` / `argon2`), and security headers (`helmet`).
- **Movie Catalog:** Authenticated users can add movies with details like title, overview, release year, genres, and poster URLs.
- **Personal Watchlist Tracking:** Track movies with customizable statuses (`PLANNED`, `WATCHING`, `COMPLETED`, `DROPPED`), personal ratings, and notes—enforcing one watchlist entry per movie per user.
- **Request Validation:** Strict schema validation on incoming requests using `zod`.
- **Interactive API Docs:** Built-in API documentation powered by Swagger (`swagger-jsdoc` & `swagger-ui-express`).
- **Database Seeding:** Pre-configured seeding script to populate initial movie data.

## Tech Stack

- **Runtime & Framework:** Node.js (ES Modules), Express v5
- **Database & ORM:** PostgreSQL, Prisma ORM (`@prisma/client`, `pg`)
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), `bcrypt` / `argon2`, `cookie-parser`, `helmet`, `cors`
- **Validation & Logging:** `zod`, `morgan`
- **Documentation:** Swagger UI (`swagger-ui-express`, `swagger-jsdoc`)

## Database Schema

The PostgreSQL database is modeled in Prisma with three core tables:

- **`User`:** Stores user credentials (`id`, `name`, `email`, `password`) and links to created movies and watchlist items.
- **`Movie`:** Stores movie metadata (`title`, `overview`, `releaseYear`, `genres`, `posterUrl`) and tracks the `User` who created it.
- **`WatchListItem`:** A join table linking `User` and `Movie` with tracking fields (`status`, `rating`, `notes`). Enforces a unique constraint on `[userID, movieID]`.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database instance

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd MovieWatchlist_Backend_Project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and add your database credentials and server configuration:
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/moviewatchlist?schema=public"
   JWT_SECRET="your_super_secret_jwt_key"
   PORT=5000
   ```

4. **Run database migrations & generate Prisma Client:**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Seed the database (Optional):**
   Populate the database with initial movie data:
   ```bash
   npm run seed:movies
   ```

6. **Start the development server:**
   ```bash
   npm run dev
   ```

## API Documentation

Once the server is running, you can explore and test the API endpoints interactively via Swagger UI at `http://localhost:5000/api-docs` *(update this path if configured differently in `src/server.js`)*.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the server in development mode with `nodemon` |
| `npm run seed:movies` | Runs `prisma/migrations/seed.js` to populate initial movies |
| `npx prisma studio` | Opens Prisma Studio in your browser to inspect database records |
