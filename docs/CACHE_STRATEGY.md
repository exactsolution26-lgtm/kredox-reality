# Cache Strategy

## Project: Kredox Reality
## Last Updated: January 20, 2025

---

## CACHE STRATEGY OVERVIEW

### ISR (Incremental Static Regeneration)

ISR is enabled for public routes to improve performance while keeping content fresh.

### Admin Routes

Admin routes are **excluded from caching** - always client-side rendered for real-time data.

---

## CACHED ROUTES (ISR Enabled)

### Homepage (`/`)
- **Revalidate:** 60 seconds (1 minute)
- **Strategy:** ISR
- **Reason:** Property listings may change, but not frequently
- **Cache:** Static with background regeneration

### Property Detail Pages (`/property/[id]`)
- **Revalidate:** 300 seconds (5 minutes)
- **Strategy:** ISR
- **Reason:** Property details may update (status, price)
- **Cache:** Dynamic route with ISR regeneration

### Privacy Page (`/privacy`)
- **Revalidate:** 86400 seconds (24 hours)
- **Strategy:** ISR
- **Reason:** Legal content changes infrequently
- **Cache:** Static with daily regeneration

### Terms Page (`/terms`)
- **Revalidate:** 86400 seconds (24 hours)
- **Strategy:** ISR
- **Reason:** Legal content changes infrequently
- **Cache:** Static with daily regeneration

### Sitemap (`/sitemap.xml`)
- **Revalidate:** 3600 seconds (1 hour)
- **Strategy:** ISR
- **Reason:** Property list may change, but not frequently
- **Cache:** Static with hourly regeneration

---

## NON-CACHED ROUTES (Client-Side Only)

### Admin Routes
- `/admin` - Client-side only
- `/admin/leads` - Client-side only
- `/admin/analytics` - Client-side only
- `/admin/errors` - Client-side only
- `/admin/integrity` - Client-side only

**Reason:** Real-time data, user-specific content, no caching needed

### Dynamic Routes
- `/property/[id]` - ISR enabled (see above)
- `/_not-found` - Static
- `/error` - Client-side only

---

## CACHE CONFIGURATION

### Revalidation Intervals

| Route | Revalidate | Strategy | Notes |
|-------|------------|----------|-------|
| `/` | 60s | ISR | Homepage - frequent updates |
| `/property/[id]` | 300s | ISR | Property details - moderate updates |
| `/privacy` | 86400s | ISR | Legal - infrequent updates |
| `/terms` | 86400s | ISR | Legal - infrequent updates |
| `/sitemap.xml` | 3600s | ISR | SEO - hourly updates |
| `/admin/*` | N/A | CSR | No caching - real-time data |

### Cache Headers

Security headers are applied to all routes (see `next.config.ts`):
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-XSS-Protection: 1; mode=block`

---

## PERFORMANCE IMPACT

### With ISR
- **First Load:** Fast (static generation)
- **Subsequent Loads:** Very fast (cached)
- **Background Updates:** Automatic regeneration
- **User Experience:** Instant page loads

### Without ISR
- **Every Load:** Server-side rendering
- **Response Time:** Slower
- **Server Load:** Higher

**Expected Improvement:** 5-10x faster page loads

---

## CACHE INVALIDATION

### Automatic
- ISR automatically regenerates pages after revalidate interval
- Background regeneration doesn't block requests
- Users always see cached version, new version generated in background

### Manual
- Deploy new version (invalidates all caches)
- Update property data (regenerates on next request)
- Force rebuild (clears all caches)

---

## ADMIN ROUTE EXCLUSION

### Why No Caching?

1. **Real-Time Data**
   - Leads update frequently
   - Property statuses change
   - Analytics need current data

2. **User-Specific**
   - Admin panel shows user-specific data
   - Role-based access control
   - Personal preferences

3. **Security**
   - No caching of sensitive admin data
   - Prevents data leakage
   - Ensures fresh authentication checks

### Implementation

All admin routes use `"use client"` directive:
- Client-side rendering only
- No static generation
- No ISR
- Always fresh data

---

## MONITORING

### Cache Hit Rate
- Monitor cache hit rates
- Track regeneration frequency
- Optimize revalidate intervals

### Performance Metrics
- Page load times
- Time to First Byte (TTFB)
- Cache effectiveness

---

## OPTIMIZATION RECOMMENDATIONS

### Current Strategy
- ✅ ISR enabled for public routes
- ✅ Admin routes excluded from caching
- ✅ Appropriate revalidate intervals

### Future Enhancements
- Consider CDN caching for static assets
- Implement edge caching for global performance
- Add cache warming for critical pages

---

## TROUBLESHOOTING

### Stale Content
- **Issue:** Content not updating
- **Solution:** Reduce revalidate interval or force rebuild

### Slow Admin Panel
- **Issue:** Admin panel slow
- **Solution:** Expected (no caching) - optimize queries instead

### Cache Not Working
- **Issue:** ISR not regenerating
- **Solution:** Check revalidate export, verify build configuration

---

**Status:** ✅ Cache Strategy Implemented
**ISR:** ✅ Enabled for public routes
**Admin Routes:** ✅ Excluded from caching

---

**Last Updated:** January 20, 2025
**Next Review:** Post-launch performance analysis
