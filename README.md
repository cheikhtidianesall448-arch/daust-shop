# DAUST SHOP — Campus Marketplace

A bilingual marketplace for the DAUST community. English is the default language; French is also available.

## First-release features

- Responsive storefront with category browsing and product search
- Supabase email/password registration and sign-in
- Automatic profile creation on signup
- Favorites for signed-in users
- Seller applications (student seller or cafeteria)
- Seller product submission for review
- Local basket interface (checkout is not connected yet)
- Row Level Security remains enabled on the Supabase tables

## Technology

- React + Vite
- Supabase Auth and Postgres
- @supabase/supabase-js

The frontend uses the DAUST SHOP project's publishable key. This key is designed for browser use; database access is restricted by Row Level Security. Never put a Supabase secret/service-role key in this repository.

## Run locally

1. Install Node.js LTS.
2. Clone this repository.
3. In the project folder, run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local address printed by Vite (usually http://localhost:5173).

The DAUST SHOP Supabase connection is configured in src/lib/supabase.js. Optional local overrides can be placed in .env.local using the variable names in .env.example.

## Supabase project

Project ref: rpadbieleciccwkzruyb

Dashboard: https://supabase.com/dashboard/project/rpadbieleciccwkzruyb

## Current limitations

- Checkout, order records, payment collection, product image uploads, and admin approval screens are not part of this first release yet.
- Vendor applications and products remain pending until approved by an administrator.
- The repository is private. A public GitHub Pages URL is not available on GitHub Free for a private repository; hosting must be selected before publishing.

## Build

```bash
npm run build
```
