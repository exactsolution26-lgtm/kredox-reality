# Deployment Dry Run Checklist

## Pre-Deployment

- [ ] All code changes committed
- [ ] Build test passed locally (`npm run build`)
- [ ] Environment variables configured in staging
- [ ] Database backup created
- [ ] Staging environment ready

## Deploy to Staging

1. **Build Verification**
   ```bash
   npm run build
   ```
   - [ ] Build completes without errors
   - [ ] No TypeScript errors
   - [ ] All pages generated successfully

2. **Image Verification**
   - [ ] All images load correctly
   - [ ] Signature image displays
   - [ ] Property card images display
   - [ ] No broken image links
   - [ ] Images optimized (check network tab)

3. **Route Verification**
   - [ ] Homepage loads (`/`)
   - [ ] Property detail pages load (`/property/[id]`)
   - [ ] Admin panel accessible (`/admin`)
   - [ ] Admin leads page accessible (`/admin/leads`)
   - [ ] 404 page works (`/non-existent-page`)
   - [ ] Error boundary works (test with error)

## Staging Tests

### Homepage
- [ ] Signature listing displays (1 property)
- [ ] Featured properties display (max 3)
- [ ] All sections render correctly
- [ ] Dark theme consistent
- [ ] Mobile responsive

### Property Detail
- [ ] Property information displays
- [ ] Enquiry form functional
- [ ] Meta tags correct
- [ ] Canonical URL correct

### Admin Panel
- [ ] Admin login works (if implemented)
- [ ] Property list displays
- [ ] Status changes work
- [ ] Excel import works
- [ ] Leads page accessible

### Forms
- [ ] Enquiry form submits
- [ ] Rate limiting works
- [ ] Success message displays
- [ ] No spam submissions

## Performance Checks

- [ ] Page load time < 3 seconds
- [ ] Images optimized
- [ ] No console errors
- [ ] No network errors
- [ ] Lighthouse score acceptable

## Security Checks

- [ ] Security headers present
- [ ] Admin routes protected
- [ ] No sensitive data exposed
- [ ] HTTPS enabled
- [ ] CORS configured correctly

## Post-Staging Verification

- [ ] All tests pass
- [ ] No critical bugs found
- [ ] Performance acceptable
- [ ] Ready for production

---

**Status:** Ready for staging deployment
**Next Step:** Deploy to staging and verify
