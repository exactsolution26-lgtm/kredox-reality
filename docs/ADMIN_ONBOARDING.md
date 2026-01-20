# Admin Onboarding Guide

## Quick Start for New Admins

Welcome to the Kredox Reality admin panel. This guide will help you get started.

---

## ACCESS

### Login
1. Navigate to `/admin`
2. Enter your credentials (if authentication is enabled)
3. Access admin dashboard

### Demo Mode
- If demo mode is active, you'll see a yellow banner
- Read-only access in demo mode
- No destructive actions allowed

---

## HOW TO: ADD PROPERTY

### Method 1: Excel/CSV Import (Bulk)

1. **Prepare Excel/CSV File**
   - Format: CSV with columns: `owner_mobile`, `address`, `property_category`
   - Example:
     ```csv
     owner_mobile,address,property_category
     9876543210,"Greater Kailash 1, New Delhi",Residential
     ```

2. **Import Steps**
   - Go to Admin Panel (`/admin`)
   - Scroll to "Import Properties from Excel/CSV" section
   - Click "Choose File" and select your CSV file
   - Wait for import confirmation
   - New properties will be in "Draft" status

3. **After Import**
   - Properties are automatically created
   - Status: "Draft" (not visible on website)
   - Use "Make Available" button to publish

### Method 2: Manual Addition (Code)

For manual addition, edit `app/data/properties.ts`:

```typescript
{
  id: "unique-id",
  title: "Property Title",
  category: "Residential" | "Commercial",
  propertyType: "Builder Floor",
  dealType: "Sale" | "Rent",
  ownershipType: "Freehold", // For Sale only
  price: 12500000, // Optional
  bhk: 3, // For Residential
  city: "Delhi",
  zone: "South" | "North" | "East" | "West" | "Central",
  areas: ["GK-1", "GK-2"],
  address: "Full address",
  status: "Draft", // Start as Draft
  isSignature: false, // Set to true for signature (only 1 allowed)
  isFeatured: false, // Set to true for featured (max 3 allowed)
}
```

---

## HOW TO: MARK FEATURED/SIGNATURE

### Signature Property (Only 1 Allowed)

**Rules:**
- Only 1 property can be marked as signature
- Signature property shows on homepage
- Must be "Available" status

**Steps:**
1. Go to Admin Panel
2. Find the property you want to mark as signature
3. Edit `app/data/properties.ts`
4. Set `isSignature: true` for the property
5. Ensure all other properties have `isSignature: false`
6. Save and rebuild

**Warning:** If more than 1 property has `isSignature: true`, only the first one will display.

### Featured Properties (Max 3 Allowed)

**Rules:**
- Maximum 3 properties can be featured
- Featured properties show in "Featured Developments" section
- Must be "Available" status

**Steps:**
1. Go to Admin Panel
2. Find properties you want to feature
3. Edit `app/data/properties.ts`
4. Set `isFeatured: true` for up to 3 properties
5. Save and rebuild

**Warning:** If more than 3 properties are featured, only the first 3 will display.

---

## HOW TO: HANDLE LEADS

### View Leads

1. **Navigate to Leads Page**
   - Click "View Leads" button in Admin Panel
   - Or go to `/admin/leads`

2. **Lead Information**
   - Name and mobile number
   - Property (if property-specific enquiry)
   - Status (New, In Progress, Closed)
   - Preferences (zones, localities, budget, BHK)
   - Created date
   - Follow-up date (if set)
   - Notes (if any)

### Update Lead Status

**Status Flow:**
- New → In Progress → Closed

**Steps:**
1. Find the lead in the list
2. Click "Edit Lead" button
3. Select new status from dropdown
4. Click "Save"

### Set Follow-up Date

1. Click "Edit Lead"
2. Select "Follow-up Date"
3. Choose date from date picker
4. Click "Save"

**Suggested Follow-up:**
- System suggests follow-up dates based on lead age
- Click "Apply Suggested" to use suggestion

### Add Notes

1. Click "Edit Lead"
2. Enter notes in "Notes" textarea
3. Click "Save"

### Export Leads

1. Go to Leads page (`/admin/leads`)
2. Click "Export Leads (CSV)" button
3. CSV file downloads automatically
4. Open in Excel or Google Sheets

---

## PROPERTY STATUS MANAGEMENT

### Status Flow

**Draft → Available → Sold/Rented → Archived**

### Make Property Available

1. Find property with "Draft" status
2. Click "Make Available" button
3. Property becomes visible on website

### Mark as Sold/Rented

1. Find property with "Available" status
2. Click "→ Sold" or "→ Rented" button
3. Property shows as Sold/Rented for 90 days
4. After 90 days, automatically archived

### Archived Properties

- Archived properties are not visible on website
- Status change disabled for archived properties
- Can still view in admin panel

---

## ANALYTICS

### View Analytics

1. Go to `/admin/analytics`
2. View read-only metrics:
   - Total enquiries
   - Total leads
   - Conversion rate
   - Lead status breakdown
   - Traffic sources (if available)

**Note:** Analytics is read-only. No edits allowed.

---

## ERROR REPLAY

### View Failed Actions

1. Go to `/admin/errors`
2. View list of failed actions
3. Review error details and payload
4. Click "Retry" to manually retry
5. Click "Remove" to clear from list

**Note:** Manual retry only. No automatic retries.

---

## DATA INTEGRITY

### Run Integrity Check

1. Go to `/admin/integrity`
2. Click "Run Check" button
3. Review issues found:
   - Orphan leads (invalid property IDs)
   - Archived properties marked as public
   - Duplicate property IDs
   - Signature/featured count issues
4. Click "Auto-Fix" for safe fixes only

---

## BEST PRACTICES

### Property Management
- Always start new properties as "Draft"
- Review before marking "Available"
- Only 1 signature property
- Maximum 3 featured properties

### Lead Management
- Respond to "New" leads within 24 hours
- Update status as you work on leads
- Set follow-up dates for tracking
- Add notes for important details

### Data Integrity
- Run integrity check weekly
- Fix issues promptly
- Keep property IDs unique
- Maintain status consistency

---

## COMMON TASKS

### Daily Tasks
- [ ] Check new leads
- [ ] Update lead statuses
- [ ] Set follow-up dates
- [ ] Review analytics

### Weekly Tasks
- [ ] Run data integrity check
- [ ] Review error replay
- [ ] Export leads for backup
- [ ] Update property statuses

### Monthly Tasks
- [ ] Review all properties
- [ ] Archive old sold/rented properties
- [ ] Update featured properties
- [ ] Review analytics trends

---

## TROUBLESHOOTING

### Property Not Showing on Website
- Check property status (must be "Available")
- Check if property is Draft or Archived
- Verify property is not older than 90 days (if Sold/Rented)

### Lead Not Appearing
- Check if form submission was successful
- Verify lead was created in system
- Check error replay for failed submissions

### Signature/Featured Not Working
- Ensure only 1 signature property
- Ensure max 3 featured properties
- Check property status is "Available"

---

## SUPPORT

### Need Help?
- Check documentation in `/docs` folder
- Review error messages in Error Replay
- Run data integrity check for issues
- Contact development team

---

**Last Updated:** January 20, 2025
**Version:** 1.0
