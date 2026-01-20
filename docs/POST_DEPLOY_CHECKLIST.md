# Post-Deployment Smoke Test Checklist

## Immediate Post-Deploy Tests (Within 5 minutes)

### 1. Homepage Load
- [ ] Navigate to production URL
- [ ] Page loads within 3 seconds
- [ ] All sections visible
- [ ] No console errors
- [ ] Dark theme displays correctly
- [ ] Mobile view works

### 2. Property Open
- [ ] Click "View Details" on signature property
- [ ] Property detail page loads
- [ ] All property information displays
- [ ] Enquiry form visible
- [ ] Meta tags correct (check page source)
- [ ] Canonical URL correct

### 3. Enquiry Submit
- [ ] Fill enquiry form
- [ ] Submit form
- [ ] Success message appears
- [ ] Form resets after delay
- [ ] Lead created in admin panel
- [ ] Rate limiting works (test multiple rapid submissions)

### 4. Admin Login
- [ ] Navigate to `/admin`
- [ ] Admin panel loads
- [ ] Property list displays
- [ ] Status changes work
- [ ] Leads page accessible
- [ ] CSV export works

## Extended Tests (Within 1 hour)

### SEO Verification
- [ ] Sitemap accessible (`/sitemap.xml`)
- [ ] Robots.txt accessible (`/robots.txt`)
- [ ] Canonical URLs present
- [ ] Meta tags correct on all pages

### Security Verification
- [ ] Security headers present (check response headers)
- [ ] Admin routes protected
- [ ] No sensitive data in page source
- [ ] HTTPS enabled

### Performance Verification
- [ ] Lighthouse score > 90 (performance)
- [ ] Images optimized
- [ ] No large bundle sizes
- [ ] Fast page loads

## Monitoring (First 24 hours)

- [ ] Error logs monitored
- [ ] No critical errors
- [ ] Form submissions working
- [ ] Admin panel functional
- [ ] No performance issues

## Rollback Plan

If critical issues found:
1. Revert to previous version
2. Check error logs
3. Fix issues in staging
4. Re-deploy after verification

---

**Status:** Ready for post-deploy testing
**Time Required:** 15-30 minutes
**Critical:** Complete within 1 hour of deployment
