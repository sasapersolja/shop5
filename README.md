# Professional Website + Shop (Stripe Checkout)

Modern Next.js 14 + Tailwind site with a small shop and Stripe Checkout redirect.

## Quick start
```bash
npm install
cp .env.local.example .env.local
# paste your STRIPE_SECRET_KEY into .env.local
npm run dev
```

Update the `PRODUCTS` array in `app/page.tsx` with your real `stripePriceId`s.

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Add `STRIPE_SECRET_KEY` in Vercel Project → Settings → Environment Variables.
4. Deploy.

## License
MIT
