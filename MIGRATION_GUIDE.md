# Database Migration: MongoDB to PostgreSQL with Prisma

This project has been migrated from MongoDB/Mongoose to PostgreSQL with Prisma ORM.

## Prerequisites

- PostgreSQL installed and running
- Node.js and npm installed

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Database Connection

Create a `.env` file in the `server` directory:

```bash
cp .env.example .env
```

Update the `DATABASE_URL` in `.env` with your PostgreSQL credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/fitness_tracker?schema=public"
```

### 3. Generate Prisma Client

```bash
npm run prisma:generate
```

### 4. Run Database Migrations

This will create the database tables:

```bash
npm run prisma:migrate
```

When prompted, give your migration a name (e.g., "init").

### 5. Start the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run watch
```

## Database Schema

### User Model
- `id` (Int, Primary Key)
- `username` (String, Unique)
- `password` (String, Hashed)
- `email` (String, Unique)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)
- Relations: One-to-Many with Cardio and Resistance

### Cardio Model
- `id` (Int, Primary Key)
- `type` (String, Default: "cardio")
- `name` (String)
- `distance` (Float)
- `duration` (Int)
- `date` (DateTime)
- `userId` (Int, Foreign Key)
- Relations: Many-to-One with User

### Resistance Model
- `id` (Int, Primary Key)
- `type` (String, Default: "resistance")
- `name` (String)
- `weight` (Float)
- `sets` (Int)
- `reps` (Int)
- `date` (DateTime)
- `userId` (Int, Foreign Key)
- Relations: Many-to-One with User

## Key Changes from MongoDB

1. **IDs**: Changed from MongoDB ObjectId (`_id`) to PostgreSQL auto-incrementing integers (`id`)
2. **Relations**: Direct foreign key relationships instead of MongoDB references
3. **Queries**: Prisma Client API instead of Mongoose methods
4. **Timestamps**: Automatic `createdAt` and `updatedAt` tracking
5. **Password Hashing**: Now handled explicitly in controllers (previously in Mongoose pre-save hook)

## Useful Prisma Commands

- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Create and apply migrations
- `npm run prisma:studio` - Open Prisma Studio (GUI for database)
- `npx prisma migrate reset` - Reset database and apply all migrations

## API Endpoints

All existing API endpoints remain the same, but now use PostgreSQL instead of MongoDB.

### User Routes
- `POST /api/users` - Create user (signup)
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/username/:username` - Get user by username

### Cardio Routes
- `POST /api/exercise/cardio` - Create cardio exercise
- `GET /api/exercise/cardio/:id` - Get cardio by ID
- `DELETE /api/exercise/cardio/:id` - Delete cardio

### Resistance Routes
- `POST /api/exercise/resistance` - Create resistance exercise
- `GET /api/exercise/resistance/:id` - Get resistance by ID
- `DELETE /api/exercise/resistance/:id` - Delete resistance

## Troubleshooting

If you encounter connection issues:
1. Verify PostgreSQL is running
2. Check database credentials in `.env`
3. Ensure the database exists (Prisma won't create it automatically)
4. Check PostgreSQL logs for errors

To create the database manually:
```bash
psql -U postgres
CREATE DATABASE fitness_tracker;
\q
```
