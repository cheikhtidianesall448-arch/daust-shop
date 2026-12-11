# DAUST SHOP — Campus Marketplace

A responsive bilingual campus marketplace for the DAUST community. English is the default language; French is also available.

## Current application features

- Responsive storefront, category browsing, product search and favorites
- Supabase email/password registration and sign-in, with profile and phone-number validation
- Seller applications for student vendors and cafeterias
- Seller dashboard for product creation, editing, image replacement, stock and payment details
- Admin-only seller and product review queues, with in-platform admin messaging
- Basket with quantity controls and seller-grouped checkout
- Server-authoritative order snapshots: product names, prices, totals, seller payment details and stock are verified in Postgres
- Wave and Orange Money / Max it payment instructions, customer payment declaration and seller confirmation
- Separate payment and fulfilment statuses: pending, confirmed, preparing, ready for collection, shipped, completed and cancelled
- Buyer–seller private conversations with realtime messages, incoming read receipts and unread counters
- Verified product reviews and ratings, restricted to paid and completed orders
- Order dispute reporting for buyers and sellers, with an administrator case queue and resolution notes
- Realtime refresh for marketplace products, orders, messages, reviews and disputes
- Supabase Row Level Security and database-enforced ownership/status transitions

## Technology

- React 19 + Vite
- Supabase Auth, Postgres, Storage and Realtime
- @supabase/supabase-js

The frontend uses the project's publishable key. This key is intended for browser use; database access must remain restricted by Row Level Security. Never put a Supabase secret or service-role key in this repository.

## Run locally

1. Install Node.js.
2. Clone this repository.
3. In the project folder, run:

   npm install
   npm run dev

4. Open the local address printed by Vite.

The Supabase connection is configured in src/lib/supabase.js. Optional local overrides can be placed in .env.local using the variable names in .env.example.

## Supabase project

Project ref: rpadbieleciccwkzruyb

Dashboard: https://supabase.com/dashboard/project/rpadbieleciccwkzruyb

Database migrations are stored in supabase/migrations. Apply new migrations to the intended Supabase project before deploying frontend code that depends on their schema.

## Important operational notes

- Mobile-money app handoff opens the relevant app/store destination; it does not automatically verify a transfer. A seller's confirmation records the payment as received. Automatic payment verification requires an official provider integration.
- The current fulfilment flow supports seller confirmation, preparation, collection/shipping and customer completion. It does not include a courier network or automatic delivery pricing.
- Multi-seller checkouts create one independent order per seller. If one seller's order fails, already-created seller orders remain visible and are not silently discarded.
- Realtime subscriptions require the relevant tables to be included in the supabase_realtime publication and authorized by RLS.
- Before production launch, complete a real-device checkout test with separate buyer, seller and administrator accounts. Enable Supabase leaked-password protection and review the database Security/Performance Advisors.

## Build

   npm run build