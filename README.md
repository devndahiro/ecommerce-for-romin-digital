Romin Digital Marketplace Monorepo (Phase 1)

This monorepo contains:
- apps/api: NestJS + Prisma + PostgreSQL API server
- apps/web: Next.js + Tailwind CSS customer & seller/admin UI (MVP)

Prerequisites
- Node.js 18+
- PostgreSQL database
- Env variables set (see apps/api/.env.sample and apps/web/.env.local.sample)

Quick start
1. Install dependencies at the root using npm workspaces:

   npm ci

2. Prepare API environment:
   - Copy apps/api/.env.sample to apps/api/.env and set DATABASE_URL and JWT_SECRET.

3. Prisma migrations and generation:

   npm --prefix apps/api run prisma:generate
   npm --prefix apps/api run prisma:migrate

4. (Optional) Seed an admin user:

   npm --prefix apps/api run db:seed

5. Run the API in dev mode:

   npm --prefix apps/api run start:dev

6. Run the Web app:
   - Copy apps/web/.env.local.sample to apps/web/.env.local and set NEXT_PUBLIC_API_BASE_URL (e.g. http://localhost:3001)

   npm --prefix apps/web run dev

Build & Test
- Build API and Web:

  npm run build:api && npm run build:web

- Run API unit tests:

  npm run test:api

What’s implemented in Phase 1
- Authentication (register/login/me) with JWT and bcrypt
- RBAC (CUSTOMER, SELLER, ADMIN) with guards
- Seller application flow (apply, view status) and admin approvals
- Products CRUD with approval gates (PENDING->APPROVED by admin)
- Orders foundation (create, list, detail) with PENDING payment status
- Payments module stub (future Stripe integration points)
- Reviews (create, list per product)

Notes
- Payments are placeholders. No funds movement happens yet.
- Approval gates enforced on API and basic role-gated views in Web.
- Data model is designed for extensibility.
