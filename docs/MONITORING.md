# Monitoring & Error Tracking

## Uptime & Error Monitoring

### Lightweight Monitoring Service
- **Location:** `app/utils/monitoring.ts`
- **No UI widgets** - silent background monitoring
- **Tracks:**
  - Server errors
  - Route failures
  - Performance metrics

### Integration Points

#### Error Tracking
- Integrated in `app/error.tsx`
- Tracks all application errors
- Logs route and context

#### Custom Tracking
```typescript
import { monitoring } from '@/utils/monitoring';

// Track custom errors
monitoring.trackError(error, { context }, route);

// Track route failures
monitoring.trackRouteFailure('/property/123', 404);

// Track performance
monitoring.trackPerformance('pageLoad', 1234, '/property/123');
```

## Production Integration

### Recommended Services
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Datadog** - Full-stack monitoring
- **New Relic** - APM

### Setup Steps
1. Install monitoring SDK
2. Configure in `app/utils/monitoring.ts`
3. Set up alerts
4. Configure dashboards

## Log Retention

- **In-memory:** Last 100 events
- **Production:** Send to external service
- **Retention:** Per service policy

---

**Status:** Monitoring infrastructure ready
**Next:** Integrate production monitoring service
