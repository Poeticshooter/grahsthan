# GrahSthan — Operational Runbook

## 1. Architecture
- **Engine**: FastAPI (Python) on Railway — port 8000
- **Frontend**: Next.js 14 on Vercel — port 3000
- **Payments**: Razorpay (third-party)
- **Analytics**: PostHog (optional, env-gated)
- **Error Tracking**: Sentry (env-gated)
- **Database**: None (stateless architecture)
- **Ephemeris**: Swiss Ephemeris (pyswisseph), built-in ephemeris files

## 2. Monitoring

### Health Check
```
GET /health
```
Expected: `{"status": "ok", "engine": "GrahSthan", "ephemeris_available": true}`
Response 503 → Ephemeris unavailable → restart engine

### Key Metrics
- Engine response time (p95 < 2s for kundli computation)
- Engine error rate (< 1%)
- Frontend page load time (Lighthouse > 80)
- Payment success rate (> 95%)
- Rate limit hits (alert if > 50% of requests are rate-limited)

### Alerts
- Engine down (health check fails 3x in 5 min)
- Error rate > 5%
- Payment verification failures > 5 in 1 hour
- Rate limit threshold crossed

## 3. Incident Response

### Severity Levels
- **P0**: Complete outage — wake founder immediately
- **P1**: Major feature broken — fix within 4 hours
- **P2**: Minor issue — fix within 24 hours
- **P3**: Cosmetic — fix within 1 week

### Common Incidents

#### Engine Crash
1. Check Railway logs: `railway logs`
2. Restart service: `railway restart`
3. If persistent, check Sentry for errors
4. Verify ephemeris files: `python3 -c "import swisseph as swe; print(swe.calc(2459000, 0, swe.FLG_SWIEPH))"`

#### Payment Failures
1. Check Razorpay dashboard for failed transactions
2. Check engine logs for signature verification errors
3. Verify RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are set
4. Test with ₹1 transaction

#### High Error Rate
1. Check Sentry for new error patterns
2. Check deployment history for recent changes
3. Rollback if needed: `railway rollback`

#### Slow Performance
1. Check rate limit hit counts
2. Check if cache is working (all endpoints use lru_cache)
3. Consider increasing rate limit: `RATE_LIMIT=200`

## 4. Backup & Recovery
- **No user data stored** — stateless architecture means no database to back up
- **Payment records**: Stored in Razorpay dashboard (exportable)
- **Analytics**: PostHog manages its own retention
- **Recovery**: Redeploy from git + set env vars (15 min)

## 5. Security Response

### API Key Rotation
1. Generate new key: `openssl rand -hex 32`
2. Add to `API_KEYS` env var (comma-separated, keep old key)
3. Wait for all clients to update
4. Remove old key from env var

### Rate Limit Bypass
1. Check `_rate_store` in logs for aggressive IPs
2. Add IP to blocklist via firewall (Railway/Cloudflare)
3. Consider reducing `RATE_LIMIT` temporarily

## 6. Deployment

### Engine (Railway)
```bash
railway login
railway up
```

### Frontend (Vercel)
```bash
cd frontend
vercel --prod
```

### Environment Variables
See DEPLOY.md for full list.

## 7. Contacts
- **Founder**: founder@grahsthan.com
- **Support**: support@grahsthan.com
- **Razorpay Support**: https://razorpay.com/support
- **Railway Support**: https://docs.railway.app
- **Vercel Support**: https://vercel.com/support
