# GrahSthan Deployment Guide

## Option 1: Railway (Recommended for Engine)

```bash
# Deploy engine as a Railway service
railway login
railway init
railway up
```

Set environment variables in Railway dashboard:
```
ALLOWED_ORIGINS=https://grahsthan.com,https://www.grahsthan.com
RAZORPAY_KEY_ID=<your_live_key>
RAZORPAY_KEY_SECRET=<your_live_secret>
RATE_LIMIT=100
RATE_WINDOW=60
```

## Option 2: Vercel (Frontend)

```bash
# Deploy frontend to Vercel
cd frontend
npx vercel --prod
```

Set environment variables in Vercel dashboard:
```
NEXT_PUBLIC_API_URL=https://<engine-url>.railway.app
NEXT_PUBLIC_POSTHOG_KEY=<your_posthog_key>  # optional
```

## Option 3: Docker Compose (Single VPS)

```bash
docker-compose up -d
```

Set environment variables in `docker-compose.yml` or `.env` file.

## Post-Deployment

1. Set up custom domain + SSL
2. Submit sitemap to Google Search Console
3. Verify robots.txt is accessible
4. Test payment flow end-to-end (₹1 test)
5. Set up Sentry error monitoring
6. Set up PostHog analytics
7. Run Lighthouse audit
