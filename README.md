# Full-Stack Monorepo

A modern full-stack monorepo with Node.js/Express backend and React frontend.

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Zustand** - Global state management

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Prisma** - ORM and database toolkit
- **SQLite** - Database
- **Pino** - JSON logging

## Project Structure

```
.
├── server/           # Express backend
│   ├── src/
│   │   ├── index.ts  # Server entry point
│   │   ├── app.ts    # Express app configuration
│   │   ├── logger.ts # Logging setup
│   │   ├── db/       # Database configuration
│   │   └── routes/   # API routes
│   └── prisma/       # Database schema and migrations
├── client/           # React frontend
│   ├── src/
│   │   ├── main.tsx       # React entry point
│   │   ├── App.tsx        # Main app component
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   └── store/         # Zustand stores
│   └── index.html    # HTML entry point
└── package.json      # Root workspace configuration
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

This will install dependencies for both the server and client workspaces.

### Development

Run both the server and client in development mode:

```bash
npm run dev
```

This will start:
- **Server**: http://localhost:3000
- **Client**: http://localhost:5173

### Building

Build both workspaces for production:

```bash
npm run build
```

### Testing

Run tests in all workspaces:

```bash
npm run test
```

### Linting

Lint all workspaces:

```bash
npm run lint
```

Fix linting issues:

```bash
npm run lint:fix
```

### Formatting

Format code:

```bash
npm run format
```

Check formatting:

```bash
npm run format:check
```

## Database

### Setting up the database

The database is initialized automatically. To create the initial database structure:

```bash
cd server
npx prisma migrate deploy
```

### Seeding the database

To populate the database with initial data:

```bash
cd server
npm run db:seed
```

### Creating migrations

To create a new migration:

```bash
cd server
npm run db:migrate:dev -- --name migration_name
```

## API Endpoints

### Health Check
- **GET** `/api/health` - Returns the API health status

Example response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "lastCheck": "2024-01-01T00:00:00.000Z"
}
```

## Scripts

### Root level
- `npm run dev` - Run both server and client in development mode
- `npm run build` - Build both workspaces
- `npm run test` - Run tests in all workspaces
- `npm run lint` - Lint all workspaces
- `npm run format` - Format code in all workspaces

### Server workspace
- `cd server && npm run dev` - Start server in development mode
- `cd server && npm run build` - Build server
- `cd server && npm start` - Start production server
- `cd server && npm run lint` - Lint server code
- `cd server && npm run db:migrate:dev` - Create a new migration
- `cd server && npm run db:seed` - Seed the database

### Client workspace
- `cd client && npm run dev` - Start client in development mode
- `cd client && npm run build` - Build client for production
- `cd client && npm run preview` - Preview production build
- `cd client && npm run lint` - Lint client code

## Environment Variables

### Server (.env)
```
NODE_ENV=development
PORT=3000
CLIENT_URL=http://localhost:5173
DATABASE_URL=file:./app.db
LOG_LEVEL=debug
```

### Client (.env)
```
VITE_API_URL=http://localhost:3000
```

## Development Workflow

1. **Install dependencies**: `npm install`
2. **Start development servers**: `npm run dev`
3. **Make changes** to server and/or client
4. **Format code**: `npm run format`
5. **Lint code**: `npm run lint`
6. **Build for production**: `npm run build`

## License

MIT
