# Environment Sanity Check

## Production Environment (.env.production)

### Required Variables

#### Database (if applicable)
```
DATABASE_URL=postgresql://user:password@host:5432/database
```
- [ ] Database URL configured
- [ ] Connection tested
- [ ] SSL enabled (if applicable)
- [ ] Backup configured

#### Authentication Secrets
```
ADMIN_AUTH_TOKEN=production-secret-token
JWT_SECRET=strong-random-secret
SESSION_SECRET=strong-random-secret
```
- [ ] All secrets are strong and unique
- [ ] No default/placeholder values
- [ ] Secrets are randomly generated
- [ ] Different from development secrets

#### API Configuration
```
NEXT_PUBLIC_API_URL=https://api.yoursite.com
```
- [ ] API URL points to production
- [ ] No localhost URLs
- [ ] SSL/TLS enabled

### Verification Checklist

#### Before Deployment
- [ ] All required variables set
- [ ] No dev keys present
- [ ] No placeholder values
- [ ] All secrets are strong (minimum 32 characters)
- [ ] Database connection tested
- [ ] API endpoints tested

#### Security Checks
- [ ] No secrets with NEXT_PUBLIC_ prefix (frontend exposed)
- [ ] Secrets stored in deployment platform, not in code
- [ ] .env.production not committed to git
- [ ] .gitignore includes .env.production
- [ ] Access to environment variables restricted

#### Post-Deployment
- [ ] Application connects to production database
- [ ] Authentication works correctly
- [ ] API calls use production endpoints
- [ ] No development features enabled
- [ ] Error logging configured
- [ ] Monitoring configured

## Development Environment (.env.local)

### Differences from Production
- Different database URL (local/dev database)
- Different auth secrets
- API URL points to localhost or dev server
- Debug features may be enabled

### Security
- Never use production secrets in development
- Never commit .env.local to git
- Rotate development secrets periodically

---

**Last Verified:** Before deployment
**Next Review:** Quarterly
