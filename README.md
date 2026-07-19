# NexDash

A multi-tenant SaaS analytics dashboard built with Next.js 15, PostgreSQL, Prisma, and JWT authentication.

## Features

- JWT authentication with access and refresh tokens
- Role-based access control (Admin and Member)
- Analytics dashboard with Recharts data visualization
- User management with role toggling (Admin only)
- Profile and password settings
- Subscription plan display
- Fully responsive dark UI

## Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** JWT + bcrypt
- **Charts:** Recharts

## Getting Started

1. Clone the repo
2. Install dependencies: `npm install`
3. Set up `.env` with your database URL and JWT secrets
4. Run migrations: `npx prisma migrate dev`
5. Start dev server: `npm run dev`