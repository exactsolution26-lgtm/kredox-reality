# Performance Budget

## Bundle Size Limits

### JavaScript Bundles
- **Max per bundle:** 250KB (gzipped)
- **Total JS per page:** 500KB (gzipped)
- **Action:** Build fails if exceeded

### Image Payload
- **Max images per page:** 500KB total
- **Signature image:** Can exceed (premium quality acceptable)
- **Other images:** Max 300KB each

### Total Page Weight
- **Max total size:** 1MB per page
- **Initial load:** < 3 seconds
- **Time to Interactive:** < 5 seconds

## Enforcement

### Build-time Checks
```bash
# Add to CI/CD pipeline
npm run build

# Check bundle sizes
npm run analyze  # (requires @next/bundle-analyzer)
```

### Manual Checks
1. Run `npm run build`
2. Check `.next` folder sizes
3. Use Chrome DevTools Network tab
4. Verify Lighthouse scores

## Current Status

- [ ] Baseline measurements taken
- [ ] Budget limits set
- [ ] CI/CD integration configured
- [ ] Monitoring active

---

**Goal:** Maintain fast load times for HNI clients
**Priority:** High
