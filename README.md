# NexDash

A multi-tenant SaaS analytics dashboard built with Next.js 15, PostgreSQL, Prisma ORM, and JWT authentication. Features role-based access control, real-time data visualization, and a fully responsive dark UI.

## Live Demo

[nexdash.vercel.app](https://nexdash.vercel.app)

## Screenshots

> Dashboard with stats cards and revenue charts

> Login page with glassmorphism card

## Features

- JWT authentication with access tokens (15min) and refresh tokens (7 days)
- Role-based access control — Admin and Member roles
- Admin dashboard with analytics and data visualization
- User management table with live role toggling (Admin only)
- Profile settings — update name and email
- Password management — change password with bcrypt verification
- Subscription plan display with three tiers (Free, Pro, Enterprise)
- Protected routes via Next.js middleware
- Fully responsive dark UI

## Tech Stack

**Frontend**
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Recharts

**Backend**
- Next.js API Routes
- Prisma ORM
- PostgreSQL (Neon)
- bcryptjs
- jsonwebtoken

**Deployment**
- Vercel (frontend + API)
- Neon (PostgreSQL database)

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL (local) or Neon account

### Installation

1. Clone the repository
```bash
   git clone https://github.com/daudasif-io/nexdash.git
   cd nexdash
```

2. Install dependencies
```bash
   npm install
```

3. Set up environment variables — create a `.env` file in the root:
```env
   DATABASE_URL="postgresql://user:password@localhost:5432/nexdash"
   JWT_SECRET="your-access-token-secret"
   JWT_REFRESH_SECRET="your-refresh-token-secret"
```

4. Run database migrations
```bash
   npx prisma migrate dev
   npx prisma generate
```

5. Start the development server
```bash
   npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure
## API Routes

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Create new account | Public |
| POST | `/api/auth/login` | Sign in | Public |
| POST | `/api/auth/logout` | Sign out | Required |
| POST | `/api/auth/refresh` | Refresh access token | Required |
| GET | `/api/users/me` | Get current user | Required |
| PATCH | `/api/users/update-profile` | Update name and email | Required |
| PATCH | `/api/users/update-password` | Change password | Required |
| GET | `/api/users` | Get all users | Admin only |
| PATCH | `/api/users/[id]` | Update user role | Admin only |

## Security

- Passwords hashed with bcrypt (12 rounds)
- JWT access tokens expire in 15 minutes
- JWT refresh tokens expire in 7 days
- Refresh tokens stored in database and invalidated on logout
- Route protection via Next.js middleware
- Generic error messages on auth failures (no email enumeration)
- Environment variables never committed to version control

## License

MIT