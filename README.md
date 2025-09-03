# XION Quest Board (Next.js + Prisma + Postgres)

A minimal, Vercel-ready Quest Board for the XION community. Create quests, accept submissions, approve to award XP, and show a leaderboard.

## Tech
- Next.js (App Router, TypeScript)
- Prisma ORM
- Postgres (Vercel Postgres, Neon or Supabase OK)
- Tailwind CSS
- Simple admin auth via `ADMIN_KEY` header

## Quick Start

1. Create a Postgres DB (Vercel Postgres recommended) and copy the pooled URL into `DATABASE_URL`. If your provider gives a `DIRECT_URL` add that as well.
2. Copy `.env.example` to `.env.local` and fill values locally if you run dev.
3. Install deps and run locally:
   ```bash
   npm i
   npx prisma migrate dev --name init
   npm run dev
   ```
4. Deploy to Vercel:
   - Import the repo on Vercel
   - Add env vars: `DATABASE_URL`, `DIRECT_URL` (optional), `ADMIN_KEY`
   - Set **Build Command** to `npm run build` (this runs `prisma migrate deploy`)
5. Visit `/admin` to create a quest, then `/quests` to submit proof.

## XION Walletless Onboarding (add later)
Use XION Abstraxion to enable social login and gasless tx for on-chain rewards. See:
- Abstraxion web guide
- Build React dapp with account Abstraxion

## Security Notes
- `ADMIN_KEY` is a simple shared secret. For production, use a proper auth system.
- Validate proofs more strictly and consider rate limiting.
