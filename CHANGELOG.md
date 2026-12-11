# Changelog

Tracks every change made while preparing the M Oswal platform for launch.

## 2026-12-11 — Shop by price as tags, calmer UI

- **Shop by price returns, without prices:** products are tagged with a range in /admin (product form, filter, and bulk "Set price range"). New column `Product.price_range` (migration `3_price_range_tag`). Prices stay hidden.
- Removed entrance, hover and zoom animations (`components/ui/static-motion.tsx` swaps in for framer-motion on cards and home sections), the intro splash screen and smooth-scroll hijack.
- Icons: added `lucide-react` (consistent line icons). Hero highlights are now four bordered tiles with icons; service cards (Screen Printing, Embroidery, Laser Engraving, Custom Packaging) have icons again.
- Removed the decorative icons and animated badge borders (hero, service cards, category-card arrows). Hero badges are now a plain list; "45+ years" corrected to "since 1989".

## 2026-12-11 — Prices hidden (client request)

- The client quotes prices on request, so prices are hidden everywhere. Nothing was deleted; stored prices stay in the database.
- Backend: `hidePrices` middleware strips `price_*` from public `/products`, `/catalog` and `/me` responses unless `SHOW_PRICES=true`.
- Frontend: flag in `frontend/lib/features.ts` (`NEXT_PUBLIC_SHOW_PRICES`). Off hides card and product prices, Shop by price tab and pages (404), price sorting, price in structured data and sitemap, and the price fields and filters in /admin (admin saves no longer touch stored prices).
- To bring prices back: set `SHOW_PRICES=true` on Render and `NEXT_PUBLIC_SHOW_PRICES=true` on Vercel, then redeploy.

## 2026-12-11 — Mobile pass and image fix

- Fixed product images not showing on product pages and cards (fill images had no size).
- Mobile: home hero no longer overflows the screen; product lists use compact 2-column cards; price tiles in 2 columns; sticky "Request Quote" and Save bar on product pages.

## 2026-12-10 — Public site now reads from the database

### Added
- **Shop by price** (`/products/price`, `/products/price/<range>`): ranges 1-200, 201-500, 501-800, 801-1200, 1201-1500, 1501-2000, 2001-3000, above 3000 (edit in `frontend/lib/price-ranges.ts`). Listed by starting price.
- Price shown on cards and product pages ("Price on request" when unset); sorting (price low/high, rating, name) and a rating filter.
- Star ratings, approved reviews list and a rating form for logged-in customers; Save button; "recently viewed" and "saved products" on the customer dashboard.
- Product pages: per-product title/description, canonical URL, Product JSON-LD (price, rating), photo gallery, specifications.
- Backend `GET /api/v1/catalog` (lean storefront list, cached 60s); public list page size capped at 100.

### Changed
- Home, products, categories, product detail, search, footer and sitemap all read from the API (60s revalidate); edits in /admin appear within about a minute.
- Wrong category in a product URL now returns 404.
- SEO: page content is no longer hidden behind the "Loading..." gates (AuthProvider, PageLoader splash now overlays).

### Removed
- Sanity (`/studio`, `sanity/`, packages), `catalog.json` and its generator, `/api/catalog`, `styled-components`.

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

## 2026-12-10 — Independent tasks (A1, A4, A5, A6, A7)

- **A1 Dependencies:** removed `xlsx` (critical/high vulns) from backend and frontend; catalogue scripts now use `exceljs` via `backend/scripts/lib/xlsx-compat.ts`; removed obsolete `frontend/scripts/diagnose-excel.ts`; `npm audit fix` in backend. Remaining backend advisories are in `exceljs` internals (zip handling, admin-only imports) and the `prisma` CLI toolchain (build time only); fixing them needs major upgrades - revisit.
- **A4 Catalogue audit:** `npx tsx scripts/audit-catalog.ts` writes `backend/reports/catalog-audit.csv` (git-ignored) with issues per product and blank columns for the correct name, category and prices. Finding: 533 of 589 live products have an issue; 174 use a PDF catalogue page scan as the photo.
- **A5 Cloudinary:** `cloudinary.service.ts` (upload, delete, optimised URLs) and `upload.middleware.ts` (multer, JPEG/PNG/WebP, 8 MB). Not mounted on any route yet. Needs `CLOUDINARY_*` in `.env`.
- **A6 Reviews:** `/api/v1/reviews` - public approved list, logged-in submit (edit returns to PENDING), own list/delete, admin/staff moderation with audit log; product `avg_rating` and `review_count` recalculated on every change.
- **A7 Customer extras:** `/api/v1/me/views` (recently viewed, last 30) and `/api/v1/me/favorites`.
- Fixed zod v4 error details (`error.issues`) in auth and product controllers.
- All of the above smoke-tested against the live DB (17 checks pass, test data removed).

## 2026-12-10 — Business details, logo, email, SEO basics

- **Business details** in `frontend/lib/business.ts` (single source). Clickable `tel:`, `mailto:`, Google Maps and WhatsApp links in footer and new `/contact` page with enquiry form.
- **Logo:** full logo in navbar and footer, MOM mark as site icon (`app/icon.png`); old default favicon removed.
- **Email:** `mail.service.ts` (SMTP via nodemailer). New quote requests email the owner and send the customer an acknowledgement; contact form saves to DB and emails the owner. Mail failures never fail the customer's request. Needs `SMTP_*`, `MAIL_FROM`, `NOTIFY_EMAIL` in `backend/.env` (see `.env.example`).
- **Contact API:** `POST /api/v1/contact` (validated, rate-limited, stored in `ContactSubmission`).
- **Cloudinary bulk upload:** `scripts/upload-images-to-cloudinary.ts` (dry run by default, `--apply` to upload, resumable, writes `reports/cloudinary-map.json`).
- **SEO foundation:** `metadataBase`, title template, Open Graph, LocalBusiness JSON-LD, `robots.txt` (search and AI crawlers allowed), `sitemap.xml` (all categories and products), `llms.txt`.
- **Fix:** global `a { color: inherit }` was unlayered and overrode every Tailwind link colour; moved into `@layer base`. Removed duplicated site name from page titles.

## 2026-12-10 — Resend email and AI-crawler blocking

- **Email now uses Resend** (`RESEND_API_KEY`, `MAIL_FROM`, `NOTIFY_EMAIL`); SMTP/nodemailer removed. Customer acknowledgement emails are sent only once `MAIL_FROM` is on a verified domain (Resend's test sender can only mail the account owner).
- **AI crawlers blocked** (list in `frontend/lib/ai-bots.ts`: OpenAI, Anthropic, Perplexity, Google-Extended, Meta, Amazon, ByteDance, Common Crawl and others): disallowed in `robots.txt` and enforced with a 403 in `frontend/proxy.ts`. Googlebot and Bingbot remain allowed. Removed `/llms.txt`.

## 2026-12-10 — Admin product APIs (roadmap step 2)

- **Migration `2_admin_catalogue_fields`** (applied): `Product.price_unit`, `specifications` (key/value list), `group_name`; `ProductImage.public_id` (Cloudinary id); `Category.image_url/sort_order/active`; index on (active, updated_at).
- **`/api/v1/admin/*` (ADMIN only):**
  - Products: list with IndiaMART-style tabs and counts (active, inactive, no price, no image), search, category and missing-field filters, sorting; get, create (auto unique slug), partial update, archive, restore, permanent delete (archived only, also removes Cloudinary images), bulk activate/deactivate/set category.
  - Images: upload up to 10 (JPEG/PNG/WebP, 8 MB) to Cloudinary, reorder, set primary, edit alt text, delete (promotes next primary).
  - Categories: list with product counts, create, update, delete (blocked while it has products).
  - Every write is recorded in `AuditLog`.
- **Public API:** `GET /products` gains `minPrice`, `maxPrice`, `minRating` and sorts `price_asc`, `price_desc`, `rating`; `GET /categories` lists active categories with counts. Old unprotected-schema product POST/DELETE routes removed (replaced by admin API).
- Upload errors now return 400; mail service no longer crashes the server when `RESEND_API_KEY` is not a valid key.
- Smoke-tested against Neon and Cloudinary (26 checks pass, test data and test images removed).

## 2026-12-10 — Catalogue imported into Neon (roadmap step 1)

- All 589 images uploaded to Cloudinary (0 failures).
- `scripts/import-catalog.ts` (dry run by default, `--apply` to write, re-runnable): imported **14 categories, 4 brands, 586 products, 586 images** (Cloudinary URLs). Prices are empty; fix names/categories in the admin.
- Not imported: 365 catalogue rows flagged for review (duplicates, bad names or categories). 3 READY products with the same name were merged (two exact duplicates; one "Premium Corporate Gift" existed in both Travel and Awards & Trophies - add the second back in the admin if needed).
- Verified through the public API (`/categories`, `/products`).

## 2026-12-10 — Admin screens (roadmap step 3)

- **`/admin` (ADMIN login required; hidden from search engines; public header/footer hidden there):**
  - Dashboard: new quotes, reviews to approve, products without price/image, counts, with links straight to the filtered lists.
  - Products: Active/Inactive tabs, search, category filter, sort (recent, name, price), "No price / No image / No description" quick filters, bulk move to category and activate/deactivate, pagination.
  - Product editor: basics, price range and unit, MOQ, details, specifications, tags, customisation options, flags, archive/restore/permanent delete; photo manager (upload by click or drag-drop, reorder, set main photo, alt text, delete) backed by Cloudinary.
  - Categories: add, edit, show/hide, order, delete (blocked while products exist).
  - Reviews: approve or reject, with Waiting/Approved/Rejected tabs.
  - Quotes & Enquiries: list, search, status filter, detail with status updates, notes and history; website contact enquiries.
- **Backend:** `GET /admin/stats`, `GET /admin/rfqs`, `GET /admin/rfqs/:id`, `PATCH /admin/rfqs/:id/status` (writes status history and audit log), `GET /admin/enquiries`.
- `apiFetch` now supports file uploads and empty (204) responses; `res.cloudinary.com` allowed in `next/image`.

### Still open (next)
- Prisma migrations + seed (roles, first admin), admin area
- Guest RFQ + email notification
- `xlsx` and other dependency vulnerabilities
- SEO (metadata, sitemap, robots, JSON-LD), `next/image`, contact details
