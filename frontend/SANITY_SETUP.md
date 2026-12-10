# Client-managed product catalogue

Sanity is the catalogue source of truth. It is separate from the Express and Prisma backend, so client product edits cannot change authentication, RFQs, or database records.

## One-time setup

1. Install the dependencies from this folder:

   ```powershell
   npm install --legacy-peer-deps
   ```

2. Sign in to Sanity and create (or connect) a project with a **public** `production` dataset. Sanity's CLI can create one:

   ```powershell
   npx sanity login
   npx sanity projects create "M Oswal Catalogue" --dataset production --dataset-visibility public
   ```

3. Create `frontend/.env.local` with the returned project ID:

   ```dotenv
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

4. Generate the safe migration file and import it:

   ```powershell
   npm run sanity:export
   npx sanity datasets import sanity-import.ndjson production --replace
   ```

5. Start the site and visit `/studio`. Invite the client to the Sanity project with editor access. They sign in with their own Sanity account; no application or database credentials are shared.

## Publishing rule

Every legacy product imports as **Needs review** and is hidden. For a product to reach the website, the editor must:

1. Enter the real product name.
2. Select or create the correct category.
3. Upload/select the correct primary image.
4. Set review status to **Approved**.
5. Turn on **Publish on website** and publish the document.

Edits appear on the website within roughly one minute. New products can be created directly in Studio; hiding or deleting a product in Studio removes it from the public catalogue without touching the backend.

## Migration behaviour

The application keeps using `lib/catalog.json` until Sanity contains at least one approved, visible product. This protects the public site while the current filename-derived catalogue is cleaned. Once reviewed Sanity products are published, the site shows only those verified records.
