# Deployment Guide

## Pre-Deployment Checklist

1. ✅ Build test passed (`npm run build`)
2. ✅ All TypeScript errors resolved
3. ✅ No linter errors
4. ✅ Console logs removed
5. ✅ Dev-only flags removed
6. ✅ Environment variables configured
7. ✅ Image optimization completed
8. ✅ SEO meta tags added

## Branch/Tag Creation

```bash
# Create release branch
git checkout -b release-v1

# Or create tag
git tag -a v1.0.0 -m "Production release v1.0.0"
git push origin v1.0.0
```

## Environment Variables

### Production (.env.production)
```
NEXT_PUBLIC_API_URL=https://api.yoursite.com
ADMIN_AUTH_TOKEN=production-secret-token
```

### Local (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
ADMIN_AUTH_TOKEN=local-dev-token
```

## Build Commands

```bash
# Production build
npm run build

# Start production server
npm start

# Development
npm run dev
```

## Image Optimization

- All images should be optimized
- Use Next.js Image component where possible
- Signature image: `/images/signature-main.jpg`
- No image > 300KB (except signature)

## Security Checklist

- [ ] Admin routes protected
- [ ] No secrets in frontend code
- [ ] Environment variables separated
- [ ] Input validation on all forms
- [ ] Auth guard implemented

## Performance Checklist

- [ ] Lighthouse score > 90 (performance)
- [ ] No large bundle sizes
- [ ] Images optimized
- [ ] Fonts optimized
- [ ] No unnecessary re-renders

## Post-Deployment

1. Verify all routes work
2. Test admin panel functionality
3. Test enquiry form submissions
4. Check mobile responsiveness
5. Monitor error logs

---

**Version:** 1.0.0
**Status:** Production Ready
