# Database Index Review

## Project: Kredox Reality
## Review Date: January 20, 2025
## Current Storage: In-Memory (Future: Database Migration)

---

## INDEX REQUIREMENTS

### Required Indexes

The following indexes are **required** for optimal performance when migrating to a database:

#### 1. Property Indexes

| Index | Fields | Type | Purpose | Priority |
|-------|--------|------|---------|----------|
| `idx_property_id` | `id` | PRIMARY KEY | Unique property identification | ✅ Critical |
| `idx_property_status` | `status` | INDEX | Filter by status (Available, Sold, etc.) | ✅ High |
| `idx_property_signature` | `isSignature` | INDEX | Find signature property | ✅ High |
| `idx_property_featured` | `isFeatured` | INDEX | Find featured properties | ✅ High |
| `idx_property_status_changed` | `statusChangedAt` | INDEX | Auto-archive queries (90 days) | ✅ Medium |
| `idx_property_zone` | `zone` | INDEX | Filter by zone | ✅ Medium |
| `idx_property_category` | `category` | INDEX | Filter by category | ✅ Medium |

**Composite Indexes:**
- `idx_property_status_featured` | `(status, isFeatured)` | Filter available + featured | ✅ High
- `idx_property_status_signature` | `(status, isSignature)` | Filter available + signature | ✅ High

#### 2. Lead Indexes

| Index | Fields | Type | Purpose | Priority |
|-------|--------|------|---------|----------|
| `idx_lead_id` | `id` | PRIMARY KEY | Unique lead identification | ✅ Critical |
| `idx_lead_property_id` | `propertyId` | INDEX | Find leads by property | ✅ High |
| `idx_lead_status` | `leadStatus` | INDEX | Filter by status (New, In Progress, Closed) | ✅ High |
| `idx_lead_created_at` | `createdAt` | INDEX | Sort by creation date | ✅ Medium |
| `idx_lead_follow_up` | `followUpAt` | INDEX | Find leads needing follow-up | ✅ Medium |
| `idx_lead_mobile` | `mobile` | INDEX | Find leads by mobile (duplicate check) | ✅ Medium |

**Composite Indexes:**
- `idx_lead_property_status` | `(propertyId, leadStatus)` | Filter by property + status | ✅ High
- `idx_lead_status_created` | `(leadStatus, createdAt)` | Sort by status + date | ✅ Medium

#### 3. Status Audit Log Indexes

| Index | Fields | Type | Purpose | Priority |
|-------|--------|------|---------|----------|
| `idx_audit_property_id` | `propertyId` | INDEX | Find audit entries by property | ✅ High |
| `idx_audit_timestamp` | `timestamp` | INDEX | Sort by time | ✅ Medium |

---

## INDEX IMPLEMENTATION

### SQL Examples (PostgreSQL)

```sql
-- Property Indexes
CREATE INDEX idx_property_id ON properties(id);
CREATE INDEX idx_property_status ON properties(status);
CREATE INDEX idx_property_signature ON properties(isSignature) WHERE isSignature = true;
CREATE INDEX idx_property_featured ON properties(isFeatured) WHERE isFeatured = true;
CREATE INDEX idx_property_status_changed ON properties(statusChangedAt);
CREATE INDEX idx_property_zone ON properties(zone);
CREATE INDEX idx_property_category ON properties(category);

-- Composite Indexes
CREATE INDEX idx_property_status_featured ON properties(status, isFeatured);
CREATE INDEX idx_property_status_signature ON properties(status, isSignature);

-- Lead Indexes
CREATE INDEX idx_lead_id ON leads(id);
CREATE INDEX idx_lead_property_id ON leads(propertyId);
CREATE INDEX idx_lead_status ON leads(leadStatus);
CREATE INDEX idx_lead_created_at ON leads(createdAt);
CREATE INDEX idx_lead_follow_up ON leads(followUpAt);
CREATE INDEX idx_lead_mobile ON leads(mobile);

-- Composite Indexes
CREATE INDEX idx_lead_property_status ON leads(propertyId, leadStatus);
CREATE INDEX idx_lead_status_created ON leads(leadStatus, createdAt);
```

### MongoDB Examples

```javascript
// Property Indexes
db.properties.createIndex({ id: 1 }, { unique: true });
db.properties.createIndex({ status: 1 });
db.properties.createIndex({ isSignature: 1 }, { partialFilterExpression: { isSignature: true } });
db.properties.createIndex({ isFeatured: 1 }, { partialFilterExpression: { isFeatured: true } });
db.properties.createIndex({ statusChangedAt: 1 });
db.properties.createIndex({ zone: 1 });
db.properties.createIndex({ category: 1 });

// Composite Indexes
db.properties.createIndex({ status: 1, isFeatured: 1 });
db.properties.createIndex({ status: 1, isSignature: 1 });

// Lead Indexes
db.leads.createIndex({ id: 1 }, { unique: true });
db.leads.createIndex({ propertyId: 1 });
db.leads.createIndex({ leadStatus: 1 });
db.leads.createIndex({ createdAt: 1 });
db.leads.createIndex({ followUpAt: 1 });
db.leads.createIndex({ mobile: 1 });

// Composite Indexes
db.leads.createIndex({ propertyId: 1, leadStatus: 1 });
db.leads.createIndex({ leadStatus: 1, createdAt: -1 });
```

---

## QUERY PATTERNS

### Common Queries Requiring Indexes

#### Property Queries

1. **Find Available Properties**
   ```sql
   SELECT * FROM properties WHERE status = 'Available';
   -- Requires: idx_property_status
   ```

2. **Find Signature Property**
   ```sql
   SELECT * FROM properties WHERE isSignature = true AND status = 'Available';
   -- Requires: idx_property_status_signature
   ```

3. **Find Featured Properties**
   ```sql
   SELECT * FROM properties WHERE isFeatured = true AND status = 'Available' LIMIT 3;
   -- Requires: idx_property_status_featured
   ```

4. **Auto-Archive Check (90 days)**
   ```sql
   SELECT * FROM properties 
   WHERE status IN ('Sold', 'Rented') 
   AND statusChangedAt < NOW() - INTERVAL '90 days';
   -- Requires: idx_property_status_changed
   ```

#### Lead Queries

1. **Find Leads by Property**
   ```sql
   SELECT * FROM leads WHERE propertyId = ?;
   -- Requires: idx_lead_property_id
   ```

2. **Find Leads by Status**
   ```sql
   SELECT * FROM leads WHERE leadStatus = ? ORDER BY createdAt DESC;
   -- Requires: idx_lead_status_created
   ```

3. **Find Leads Needing Follow-up**
   ```sql
   SELECT * FROM leads WHERE followUpAt <= NOW() AND leadStatus != 'Closed';
   -- Requires: idx_lead_follow_up
   ```

4. **Duplicate Check**
   ```sql
   SELECT * FROM leads WHERE mobile = ?;
   -- Requires: idx_lead_mobile
   ```

---

## PERFORMANCE IMPACT

### Without Indexes
- Property queries: **Slow** (full table scan)
- Lead queries: **Slow** (full table scan)
- Status filtering: **Slow** (full table scan)
- Auto-archive: **Very Slow** (date comparison on all rows)

### With Indexes
- Property queries: **Fast** (index scan)
- Lead queries: **Fast** (index scan)
- Status filtering: **Fast** (index scan)
- Auto-archive: **Fast** (indexed date comparison)

**Expected Improvement:** 10-100x faster queries

---

## MIGRATION CHECKLIST

### Pre-Migration
- [ ] Review index requirements
- [ ] Plan index creation order
- [ ] Estimate index size
- [ ] Test index performance

### Migration
- [ ] Create primary key indexes first
- [ ] Create high-priority indexes
- [ ] Create medium-priority indexes
- [ ] Create composite indexes
- [ ] Verify index usage

### Post-Migration
- [ ] Monitor query performance
- [ ] Check index usage statistics
- [ ] Optimize unused indexes
- [ ] Update index strategy if needed

---

## CURRENT STATUS

### Storage: In-Memory Arrays
- **Properties:** `app/data/properties.ts`
- **Leads:** `app/data/leads.ts`

### Index Strategy: N/A (In-Memory)
- No indexes needed for in-memory storage
- Arrays provide O(1) access by ID
- Filter operations are O(n) but acceptable for small datasets

### Future Migration
- When migrating to database, implement all required indexes
- Use this document as reference
- No schema changes needed - indexes only

---

## NOTES

### Index Maintenance
- Indexes require storage space
- Write operations may be slightly slower (index updates)
- Regular index maintenance recommended
- Monitor index bloat

### Index Selection
- Create indexes based on query patterns
- Don't over-index (slows writes)
- Use composite indexes for multi-column queries
- Use partial indexes for filtered queries

---

**Status:** ✅ Index Strategy Documented
**Current:** In-Memory (No indexes needed)
**Future:** Database migration will require these indexes
**Schema Changes:** ❌ None required (indexes only)

---

**Last Updated:** January 20, 2025
**Next Review:** Before database migration
