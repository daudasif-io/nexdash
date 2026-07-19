# 🧠 NexDash — SaaS Analytics Dashboard

**A multi-tenant SaaS analytics dashboard with role-based access control, JWT authentication, and real-time data visualization**

[![Live Demo](https://img.shields.io/badge/▲-LIVE%20DEMO-black?style=for-the-badge)](https://nexdash-six.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://postgresql.org)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://prisma.io)

---

## Overview

A production-ready SaaS dashboard built from scratch — not a template, not a tutorial clone. Features a complete authentication system with access and refresh tokens, role-based route protection, an analytics dashboard with live charts, user management, profile settings, and a subscription billing UI. Built to prove full-stack SaaS capability from database design to deployed product.

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework and routing |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Recharts | Data visualization |
| Lucide React | Icon system |

### Backend
| Technology | Purpose |
|---|---|
| Next.js API Routes | REST API |
| Prisma ORM | Database queries |
| PostgreSQL (Neon) | Cloud database |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT auth tokens |

### Deployment
| Service | Purpose |
|---|---|
| Vercel | Frontend and API hosting |
| Neon | Serverless PostgreSQL |

## Features

### Authentication
- User registration and login with JWT
- Access tokens (15 min expiry) + refresh tokens (7 day expiry)
- Refresh tokens stored in database and invalidated on logout
- Generic error messages — no email enumeration vulnerability

### Role-Based Access Control
- Two roles: Admin and Member
- Admins can view all users and toggle roles
- Members see Access Denied on restricted pages
- Role stamped onto every request via middleware headers

### Dashboard
- 4 stats cards — Revenue, Active Users, Orders, Growth Rate
- Revenue overview area chart (12 months)
- User growth bar chart (12 months)
- Fully responsive layout

### Settings
- Update name and email with duplicate email check
- Change password with current password verification
- bcrypt re-hashing on every password update

### Billing
- Three subscription tiers — Free, Pro, Enterprise
- Feature comparison with availability indicators
- Stripe integration placeholder ready

## API Routes

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Sign in |
| POST | `/api/auth/logout` | Required | Sign out |
| POST | `/api/auth/refresh` | Required | Refresh token |
| GET | `/api/users/me` | Required | Current user |
| PATCH | `/api/users/update-profile` | Required | Update profile |
| PATCH | `/api/users/update-password` | Required | Change password |
| GET | `/api/users` | Admin | All users |
| PATCH | `/api/users/[id]` | Admin | Update role |

## Getting Started

1. Clone the repository
```bash
   git clone https://github.com/daudasif-io/nexdash.git
   cd nexdash
```

2. Install dependencies
```bash
   npm install
```

3. Set up environment variables
```env
   DATABASE_URL="postgresql://user:password@localhost:5432/nexdash"
   JWT_SECRET="your-access-secret"
   JWT_REFRESH_SECRET="your-refresh-secret"
```

4. Run migrations
```bash
   npx prisma migrate dev
   npx prisma generate
```

5. Start dev server
```bash
   npm run dev
```

## Security Checklist
- ✅ Passwords hashed with bcrypt (12 rounds)
- ✅ JWT tokens expire (15min access / 7d refresh)
- ✅ Refresh tokens invalidated on logout
- ✅ Route protection via Next.js middleware
- ✅ Environment variables never in version control
- ✅ Generic auth error messages (no enumeration)
- ✅ Input validation on all API routes

## License
MIT