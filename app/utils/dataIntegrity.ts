// Data integrity check utilities
// Validates orphan leads, archived properties, and other inconsistencies

import { getAllLeads, type Lead, updateLead } from "../data/leads";
import { properties, type Property } from "../data/properties";

export interface IntegrityIssue {
  type: string;
  severity: "low" | "medium" | "high";
  message: string;
  affected: string[];
  fix?: () => void;
}

/**
 * Check for orphan leads (leads with invalid property IDs)
 */
export function checkOrphanLeads(): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];
  const propertyIds = new Set(properties.map((p) => p.id));
  const leads = getAllLeads();

  const orphanLeads = leads.filter(
    (lead) => lead.propertyId && !propertyIds.has(lead.propertyId)
  );

  if (orphanLeads.length > 0) {
    issues.push({
      type: "orphan_leads",
      severity: "medium",
      message: `Found ${orphanLeads.length} orphan lead(s) with invalid property IDs`,
      affected: orphanLeads.map((l) => l.id),
      fix: () => {
        // Fix: Clear invalid property IDs
        orphanLeads.forEach((lead) => {
          updateLead(lead.id, { propertyId: undefined });
        });
      },
    });
  }

  return issues;
}

/**
 * Check archived properties are not public (not signature/featured)
 */
export function checkArchivedProperties(): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];

  const archivedPublic = properties.filter(
    (prop) =>
      prop.status === "Archived" &&
      (prop.isSignature === true || prop.isFeatured === true)
  );

  if (archivedPublic.length > 0) {
    issues.push({
      type: "archived_public",
      severity: "high",
      message: `Found ${archivedPublic.length} archived property/properties marked as signature/featured`,
      affected: archivedPublic.map((p) => p.id),
      // Note: Fix would require updating properties array directly
      // This is a read-only check - fixes should be done in admin panel
    });
  }

  return issues;
}

/**
 * Check for duplicate property IDs
 */
export function checkDuplicatePropertyIds(): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];
  const ids = properties.map((p) => p.id);
  const duplicates = ids.filter(
    (id, index) => ids.indexOf(id) !== index
  );

  if (duplicates.length > 0) {
    const uniqueDuplicates = [...new Set(duplicates)];
    issues.push({
      type: "duplicate_property_ids",
      severity: "high",
      message: `Found ${uniqueDuplicates.length} duplicate property ID(s)`,
      affected: uniqueDuplicates,
    });
  }

  return issues;
}

/**
 * Check signature property count (should be exactly 1)
 */
export function checkSignaturePropertyCount(): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];
  const signatureCount = properties.filter(
    (p) => p.isSignature === true
  ).length;

  if (signatureCount !== 1) {
    issues.push({
      type: "signature_count",
      severity: signatureCount > 1 ? "high" : "medium",
      message: `Found ${signatureCount} signature property/properties (expected 1)`,
      affected: properties
        .filter((p) => p.isSignature === true)
        .map((p) => p.id),
    });
  }

  return issues;
}

/**
 * Check featured property count (should be max 3)
 */
export function checkFeaturedPropertyCount(): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];
  const featuredCount = properties.filter(
    (p) => p.isFeatured === true
  ).length;

  if (featuredCount > 3) {
    issues.push({
      type: "featured_count",
      severity: "high",
      message: `Found ${featuredCount} featured property/properties (max 3)`,
      affected: properties
        .filter((p) => p.isFeatured === true)
        .map((p) => p.id),
    });
  }

  return issues;
}

/**
 * Run all integrity checks
 */
export function runAllIntegrityChecks(): IntegrityIssue[] {
  const allIssues: IntegrityIssue[] = [];

  allIssues.push(...checkOrphanLeads());
  allIssues.push(...checkArchivedProperties());
  allIssues.push(...checkDuplicatePropertyIds());
  allIssues.push(...checkSignaturePropertyCount());
  allIssues.push(...checkFeaturedPropertyCount());

  return allIssues;
}

/**
 * Auto-fix issues where possible (only safe fixes)
 */
export function autoFixIssues(issues: IntegrityIssue[]): {
  fixed: number;
  remaining: IntegrityIssue[];
} {
  let fixed = 0;
  const remaining: IntegrityIssue[] = [];

  issues.forEach((issue) => {
    if (issue.fix && issue.severity !== "high") {
      // Only auto-fix low/medium severity issues
      try {
        issue.fix();
        fixed++;
      } catch (error) {
        console.error(`Failed to fix ${issue.type}:`, error);
        remaining.push(issue);
      }
    } else {
      remaining.push(issue);
    }
  });

  return { fixed, remaining };
}
