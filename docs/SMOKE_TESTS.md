# Smoke Test Checklist

## Admin Smoke Test

1. **Add Property**
   - [ ] Navigate to /admin
   - [ ] Upload CSV/Excel file with property data
   - [ ] Verify property appears in list
   - [ ] Check property status is "Draft"

2. **Toggle Status**
   - [ ] Click "Make Available" on Draft property
   - [ ] Verify status changes to "Available"
   - [ ] Click "→ Sold" on Available property
   - [ ] Verify status changes to "Sold" with date

3. **Create Enquiry**
   - [ ] Navigate to homepage
   - [ ] Fill enquiry form
   - [ ] Submit form
   - [ ] Verify success message appears

4. **Convert to Lead**
   - [ ] Navigate to /admin/leads
   - [ ] Verify new lead appears in list
   - [ ] Check lead status is "New"

5. **Match Property**
   - [ ] Edit lead in admin
   - [ ] Set preferred zones and localities
   - [ ] Set budget
   - [ ] Verify matching properties shown (if implemented)

## Public User Smoke Test

1. **Open Homepage**
   - [ ] Navigate to /
   - [ ] Verify Signature Listing displays (1 property)
   - [ ] Verify Featured Developments displays (max 3 properties)
   - [ ] Check all sections load correctly
   - [ ] Verify no console errors

2. **View Property**
   - [ ] Click "View Details" on signature property
   - [ ] Verify property detail page loads
   - [ ] Check all property information displays
   - [ ] Verify enquiry form is visible

3. **Submit Enquiry**
   - [ ] Fill enquiry form with name and mobile
   - [ ] Submit form
   - [ ] Verify success state appears
   - [ ] Check no animation/emojis in success message

4. **Verify Success State**
   - [ ] Confirm minimal success UI
   - [ ] Verify form resets after 5 seconds
   - [ ] Check lead created in admin panel

## Visual Checks

1. **Desktop Full Scroll**
   - [ ] Homepage scrolls smoothly
   - [ ] All sections visible
   - [ ] No layout issues
   - [ ] Dark theme consistent

2. **Mobile Full Scroll**
   - [ ] Mobile responsive
   - [ ] Touch-friendly buttons (≥44px)
   - [ ] Text readable
   - [ ] No horizontal scroll

3. **Zero Distraction Check**
   - [ ] No bright colors
   - [ ] No loud animations
   - [ ] Smooth transitions (0.5s)
   - [ ] Clean, minimal design

---

**Status:** Ready for testing
**Last Updated:** Production build
