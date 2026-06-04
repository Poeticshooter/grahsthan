# GrahSthan — Post-Launch Plan

## 30-Day Plan (Launch + 30 days)

### User Acquisition
- [ ] Product Hunt launch
- [ ] Hacker News Show HN post
- [ ] Reddit: r/astrology, r/vedicastrology, r/SideProject, r/startups
- [ ] Twitter/X thread: "I built a Vedic astrology API in 2 weeks"
- [ ] Indie Hackers build-in-public thread
- [ ] Quora: Answer 10 astrology questions linking to tool
- [ ] LinkedIn post about the technical journey

### Features
- [ ] Add daily horoscope endpoint + page
- [ ] Add Rasi chart visual (North Indian style)
- [ ] Add API documentation page (Swagger is already available at /docs)
- [ ] Add share links for charts (WhatsApp, Twitter, email)

### Technical Debt
- [ ] Set up Sentry error monitoring
- [ ] Set up PostHog analytics
- [ ] Fix any Lighthouse issues (< 90)
- [ ] Test on real mobile devices
- [ ] Add E2E tests (Playwright)

### Revenue
- [ ] Goal: 5 paid conversions
- [ ] Goal: ₹500 revenue
- [ ] Monitor payment funnel conversion rate

### Retention
- [ ] Goal: 500 free chart views
- [ ] Goal: 100 returning visitors (weekly)

---

## 60-Day Plan (Day 31-60)

### User Acquisition
- [ ] Guest blog post on astrology sites
- [ ] YouTube video: "How to Read Your Vedic Birth Chart"
- [ ] Pinterest: Create astrology infographics
- [ ] Instagram: Daily astrology content
- [ ] SEO: Target "free kundli", "birth chart calculator", "nakshatra finder"
- [ ] Submit to more directories

### Features
- [ ] User accounts (email + OTP or Google OAuth)
- [ ] Saved charts (requires database — PostgreSQL)
- [ ] Historical chart comparison (see how planets moved)
- [ ] Graha Shanti (planet pacification) recommendations
- [ ] Gemstone recommendation based on weak planets
- [ ] Monthly/yearly horoscope reports

### Technical Debt
- [ ] Add PostgreSQL database
- [ ] Implement user auth (JWT or session-based)
- [ ] Add email service (SendGrid / Mailgun) for receipts + newsletters
- [ ] Rate limit by user tier (free vs paid)
- [ ] Cache computed charts in DB (avoid recomputation)
- [ ] API versioning (/v1/compute/kundli)

### Revenue
- [ ] Goal: 20 paid conversions
- [ ] Goal: ₹3,000 revenue
- [ ] Test pricing: ₹49 basic / ₹149 pro / ₹499 premium
- [ ] Add subscription model (₹99/month for unlimited)

### Retention
- [ ] Weekly email: "Your weekly horoscope"
- [ ] Push notifications for auspicious days
- [ ] Goal: 300 weekly active users

---

## 90-Day Plan (Day 61-90)

### User Acquisition
- [ ] Paid ads: Google Ads (astrology keywords)
- [ ] Paid ads: Instagram/Facebook (Indian diaspora targeting)
- [ ] Partnership with astrology YouTubers
- [ ] Affiliate program for astrologers
- [ ] Press: pitch to tech blogs (YourStory, Inc42, etc.)

### Features
- [ ] Partner API for astrologers (white-label)
- [ ] Batch chart computation API
- [ ] WebSocket-based real-time chart updates
- [ ] Transit analysis (current planet positions vs birth chart)
- [ ] Prashna (horary astrology) — answer questions based on current time
- [ ] Mobile app (React Native or Flutter)

### Technical Debt
- [ ] Load testing (1000 concurrent users)
- [ ] CDN for static assets
- [ ] Multi-region deployment
- [ ] Database sharding (if needed)
- [ ] Full test coverage (> 80%)

### Revenue
- [ ] Goal: 100 paid conversions
- [ ] Goal: ₹30,000 MRR
- [ ] Launch API-as-a-Service for developers
- [ ] Enterprise tier for astrologers (500+ charts/month)

### Retention
- [ ] Community: Discord/Telegram group for astrology enthusiasts
- [ ] User-generated content: share charts, discuss
- [ ] Goal: 1,000 monthly active users
- [ ] NPS survey: target score > 40

---

## Growth Targets Summary

| Metric | 30-Day | 60-Day | 90-Day |
|--------|--------|--------|--------|
| Free charts | 500 | 2,000 | 10,000 |
| Paid conversions | 5 | 20 | 100 |
| Revenue | ₹500 | ₹3,000 | ₹30,000 |
| MAU | 300 | 1,000 | 5,000 |
| API requests/mo | 1,000 | 5,000 | 50,000 |
| Page speed (Lighthouse) | > 85 | > 90 | > 95 |
