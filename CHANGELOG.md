# Changelog

Tracks every change made while preparing the M Oswal platform for launch.

## 2026-12-10 — Launch blockers

### Fixed
- **Frontend build:** `Hero.tsx` Framer Motion `ease` typing error (production build was failing).
- **Frontend build (more):** `WhyChooseUs` Threads `color` prop typing, `PillNav` missing `activeHref` prop, `StarBorder` JSX namespace, `diagnose-excel` script typing. `next build` now passes (16 routes).
- **Backend typecheck:** added `.js` extensions to relative imports (NodeNext), fixed `req.params` typing in product and RFQ controllers.
- **Hardcoded `localhost:5000`:** `RFQForm`, `dashboard`, `dashboard/rfqs` now use `API_URL` from `lib/api.ts` (reads `NEXT_PUBLIC_API_URL`).

### Security
- JWT: removed the public fallback secret; server refuses to sign/verify without `JWT_SECRET` (32+ chars).
- `GET /rfq/:id` now checks ownership (owner, STAFF or ADMIN only).
- Added `helmet`, global API rate limit (120/min), stricter login/register limit (20 per 15 min), 100kb JSON body limit, global error handler, `trust proxy`.
- bcrypt cost raised from 10 to 12.
- Added `backend/.env.example`.

## 2026-12-10 — Database setup

- Baseline migration `0_init` (matches the live Neon schema, marked applied) and `1_pricing_reviews_views` (applied).
- New: `Product.price_min/price_max/avg_rating/review_count`, `Review` (1-5 stars, PENDING/APPROVED/REJECTED moderation, one per user per product), `ProductView` (recently viewed), indexes on category/price/rating.
- `prisma/seed.ts`: idempotent roles (ADMIN, STAFF, CUSTOMER) and first admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD` (never hardcoded; promotes an existing account without touching its password).
- Scripts: `npm run build`, `prisma:deploy`, `db:seed`; `postinstall` runs `prisma generate` (needed on Railway).
- Existing data kept (3 test users, 4 test RFQs).

### Still open (next)
- Prisma migrations + seed (roles, first admin), admin area
- Guest RFQ + email notification
- `xlsx` and other dependency vulnerabilities
- SEO (metadata, sitemap, robots, JSON-LD), `next/image`, contact details
