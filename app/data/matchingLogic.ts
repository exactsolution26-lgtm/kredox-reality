// app/data/matchingLogic.ts
// Matching logic for leads and properties

import type { Lead } from "./leads";
import type { Property } from "./properties";

/**
 * Check if a property matches a lead's requirements
 * @param property - Property to check
 * @param lead - Lead with requirements
 * @returns Boolean - true if property matches lead requirements
 */
export function doesPropertyMatchLead(property: Property, lead: Lead): boolean {
  // Zone matching
  if (lead.preferredZones && lead.preferredZones.length > 0) {
    // Lead zones are stored as "South", "North", etc.
    // Property zone is stored as "South" | "North" | "East" | "West" | "Central"
    if (!lead.preferredZones.includes(property.zone)) {
      return false; // Zone doesn't match
    }
  }

  // Locality matching (if preferredLocalities are specified)
  if (lead.preferredLocalities && lead.preferredLocalities.length > 0) {
    // Property has areas array, e.g., ["GK-1", "GK-2"]
    // Lead has preferredLocalities array, e.g., ["GK-1", "Vasant Kunj"]
    // Check if any property area matches any preferred locality
    const hasMatchingLocality = property.areas.some((area) =>
      lead.preferredLocalities!.some((locality) =>
        area.toLowerCase().includes(locality.toLowerCase()) ||
        locality.toLowerCase().includes(area.toLowerCase())
      )
    );
    
    if (!hasMatchingLocality) {
      return false; // No locality match found
    }
  }

  // Budget matching (property price <= lead budget)
  if (lead.budget && property.price) {
    if (property.price > lead.budget) {
      return false; // Property exceeds budget
    }
  }

  // Residential matching: BHK
  if (property.category === "Residential" && lead.bhk && lead.bhk.length > 0) {
    if (property.bhk && !lead.bhk.includes(property.bhk)) {
      return false; // BHK doesn't match
    }
  }

  // Commercial matching: Property type
  if (property.category === "Commercial" && lead.commercialTypes && lead.commercialTypes.length > 0) {
    if (!lead.commercialTypes.includes(property.propertyType)) {
      return false; // Commercial type doesn't match
    }
  }

  // Area requirement matching (for commercial)
  if (
    property.category === "Commercial" &&
    lead.areaRequirement &&
    property.price // Using price as proxy for area (can be enhanced later)
  ) {
    // Note: This is a placeholder. In production, add area field to Property interface
    // For now, we skip this check if area is not available in property
  }

  // All checks passed
  return true;
}

/**
 * Find all properties that match a lead's requirements
 * @param properties - Array of properties to search
 * @param lead - Lead with requirements
 * @returns Array of matching properties
 */
export function findMatchingProperties(
  properties: Property[],
  lead: Lead
): Property[] {
  return properties.filter((property) => doesPropertyMatchLead(property, lead));
}

/**
 * Find all leads that match a property
 * @param leads - Array of leads to search
 * @param property - Property to match against
 * @returns Array of matching leads
 */
export function findMatchingLeads(
  leads: Lead[],
  property: Property
): Lead[] {
  return leads.filter((lead) => doesPropertyMatchLead(property, lead));
}
