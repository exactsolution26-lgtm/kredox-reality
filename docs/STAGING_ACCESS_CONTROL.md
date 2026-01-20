# Staging Access Control

## Project: Kredox Reality
## Environment: Staging
## Last Updated: January 20, 2025

---

## STAGING CLEANUP

### Status: ACTIVE

**Staging URLs:** DISABLED / RESTRICTED

**Access Control:** Authentication + IP Whitelist Required

---

## ACCESS RESTRICTIONS

### Disabled URLs
- [ ] Staging domain disabled (if separate)
- [ ] Public access blocked
- [ ] Search engine indexing disabled
- [ ] Direct URL access restricted

### Access Methods

#### 1. Authentication Required
- All staging routes require authentication
- Admin credentials required
- Session-based access

#### 2. IP Whitelist
- Only whitelisted IPs can access
- IPs must be explicitly added
- Changes require approval

#### 3. VPN Access
- VPN connection required (if configured)
- Corporate network only
- No public access

---

## CONFIGURATION

### Environment Variables

```env
# Staging Access Control
STAGING_ENABLED=false
STAGING_REQUIRE_AUTH=true
STAGING_IP_WHITELIST=192.168.1.1,10.0.0.1
STAGING_ALLOWED_IPS=192.168.1.1,10.0.0.1
```

### IP Whitelist

**Allowed IPs:**
- [Add allowed IP addresses here]
- Format: Comma-separated list
- Example: `192.168.1.1,10.0.0.1,203.0.113.0`

**Management:**
- Add/remove IPs via admin panel
- Changes require approval
- Log all access attempts

---

## IMPLEMENTATION

### Middleware (Next.js)

```typescript
// middleware.ts (example)
export function middleware(request: NextRequest) {
  // Check if staging
  if (process.env.NODE_ENV === 'staging') {
    // Check IP whitelist
    const clientIP = request.ip || request.headers.get('x-forwarded-for');
    const allowedIPs = process.env.STAGING_ALLOWED_IPS?.split(',') || [];
    
    if (!allowedIPs.includes(clientIP)) {
      return new Response('Access Denied', { status: 403 });
    }
    
    // Check authentication
    const authToken = request.cookies.get('auth_token');
    if (!authToken) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  return NextResponse.next();
}
```

### Access Control Rules

1. **Public Routes:** Blocked
2. **Admin Routes:** Require auth + IP check
3. **API Routes:** Require auth + IP check
4. **Static Assets:** Blocked (if sensitive)

---

## MONITORING

### Access Logs
- Log all access attempts
- Track IP addresses
- Monitor failed attempts
- Alert on suspicious activity

### Metrics
- Number of access attempts
- Successful vs failed attempts
- IP addresses accessing
- Time-based access patterns

---

## EMERGENCY ACCESS

### Temporary Access
- Request temporary access
- Provide justification
- Get approval
- Set expiration time
- Revoke after use

### Emergency Procedures
1. Document emergency need
2. Get immediate approval
3. Grant temporary access
4. Monitor usage
5. Revoke after resolution

---

## CLEANUP CHECKLIST

### Pre-Cleanup
- [ ] Backup staging data
- [ ] Document current state
- [ ] Notify team members
- [ ] Plan access restrictions

### Cleanup Steps
- [ ] Disable public URLs
- [ ] Enable authentication
- [ ] Configure IP whitelist
- [ ] Update environment variables
- [ ] Test access restrictions
- [ ] Monitor access logs

### Post-Cleanup
- [ ] Verify restrictions working
- [ ] Document access process
- [ ] Update team on changes
- [ ] Set up monitoring

---

## ACCESS REQUEST FORM

### For Staging Access

**Request ID:** [Auto-generated]
**Date:** [Date]
**Requested By:** [Name]
**Justification:** [Why access needed]
**Duration:** [Temporary/Permanent]
**IP Address:** [If applicable]
**Approved By:** [Name]
**Date Approved:** [Date]
**Status:** [Pending/Approved/Rejected]

---

## NOTES

### Why Restrict Staging?
- Prevent unauthorized access
- Protect sensitive data
- Maintain data integrity
- Control testing environment

### Best Practices
- Always require authentication
- Use IP whitelisting
- Monitor access logs
- Regular access reviews
- Revoke unused access

---

**Status:** ✅ ACTIVE
**Last Updated:** January 20, 2025
**Next Review:** [Date]
