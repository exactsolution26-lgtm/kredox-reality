// app/data/statusLogic.ts
// Admin status change logic and visibility rules

import type { Property, PropertyStatus } from "./properties";

/**
 * Check if property should be visible on website
 * @param currentStatus - Current status of the property
 * @param statusChangedAt - Optional ISO date string when status was changed
 * @returns Boolean - true if should be visible, false if should be hidden
 */
export function shouldShowOnWebsite(
  currentStatus: PropertyStatus,
  statusChangedAt?: string
): boolean {
  // Draft → ❌ never visible
  if (currentStatus === "Draft") {
    return false;
  }

  // Available → ✅ always visible
  if (currentStatus === "Available") {
    return true;
  }

  // Archived → ❌ never visible
  if (currentStatus === "Archived") {
    return false;
  }

  // Sold / Rented → visible for 90 days, then hide
  if (currentStatus === "Sold" || currentStatus === "Rented") {
    if (!statusChangedAt) {
      // If no date provided, don't show (safety)
      return false;
    }

    const changedDate = new Date(statusChangedAt);
    const today = new Date();
    const daysDiff = Math.floor(
      (today.getTime() - changedDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    // Visible for 90 days
    return daysDiff <= 90;
  }

  // Default: don't show
  return false;
}

/**
 * Check if Sold/Rented property should be auto-archived (90 days passed)
 * @param currentStatus - Current status (should be "Sold" or "Rented")
 * @param statusChangedAt - ISO date string when status was changed
 * @returns Boolean - true if should be archived, false otherwise
 */
export function shouldAutoArchive(
  currentStatus: PropertyStatus,
  statusChangedAt?: string
): boolean {
  // Only check Sold/Rented status
  if (currentStatus !== "Sold" && currentStatus !== "Rented") {
    return false;
  }

  if (!statusChangedAt) {
    return false;
  }

  const changedDate = new Date(statusChangedAt);
  const today = new Date();
  const daysDiff = Math.floor(
    (today.getTime() - changedDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Auto-archive after 90 days
  return daysDiff > 90;
}

/**
 * Get the status that should be applied (for auto-archive)
 * @param currentStatus - Current status
 * @param statusChangedAt - Optional ISO date string
 * @returns PropertyStatus - "Archived" if should be archived, otherwise current status
 */
export function getAutoArchivedStatus(
  currentStatus: PropertyStatus,
  statusChangedAt?: string
): PropertyStatus {
  if (shouldAutoArchive(currentStatus, statusChangedAt)) {
    return "Archived";
  }
  return currentStatus;
}

/**
 * Check if property can be shown on website (property-based version)
 * @param property - Property object
 * @returns Boolean - true if should be visible, false if should be hidden
 */
export function canShowOnWebsite(property: Property): boolean {
  return shouldShowOnWebsite(property.status, property.statusChangedAt);
}

/**
 * Get next status in the admin status flow
 * @param currentStatus - Current status
 * @param targetStatus - Optional target status (for Available → Sold/Rented)
 * @returns PropertyStatus - Next status in the flow
 */
export function getNextStatus(
  currentStatus: PropertyStatus,
  targetStatus?: "Sold" | "Rented"
): PropertyStatus {
  // Draft → Available
  if (currentStatus === "Draft") {
    return "Available";
  }

  // Available → Sold OR Rented (based on input)
  if (currentStatus === "Available") {
    return targetStatus || "Sold"; // Default to Sold if not specified
  }

  // Sold/Rented → Archived (only if 90 days crossed)
  if (currentStatus === "Sold" || currentStatus === "Rented") {
    // Note: This function doesn't check date, it just returns the next logical status
    // Use normalizeStatus to check 90 days and auto-archive
    return "Archived";
  }

  // Archived → stays Archived (no further change)
  if (currentStatus === "Archived") {
    return "Archived";
  }

  // Default: return current status
  return currentStatus;
}

/**
 * Normalize property status (auto-archive if 90 days passed)
 * @param property - Property object
 * @returns Property - Property with normalized status
 */
export function normalizeStatus(property: Property): Property {
  // If Sold/Rented and 90 days crossed → status = Archived
  if (
    (property.status === "Sold" || property.status === "Rented") &&
    shouldAutoArchive(property.status, property.statusChangedAt)
  ) {
    return {
      ...property,
      status: "Archived",
    };
  }

  // Otherwise status stays same
  return property;
}

/**
 * Status audit log entry
 * @param propertyId - Property ID
 * @param oldStatus - Previous status
 * @param newStatus - New status
 * @param userId - User who made the change (optional)
 * @returns Audit log entry object
 */
export interface StatusAuditLog {
  propertyId: string;
  oldStatus: PropertyStatus;
  newStatus: PropertyStatus;
  timestamp: string; // ISO date string
  userId?: string; // Optional user identifier
}

export function createStatusAuditLog(
  propertyId: string,
  oldStatus: PropertyStatus,
  newStatus: PropertyStatus,
  userId?: string
): StatusAuditLog {
  return {
    propertyId,
    oldStatus,
    newStatus,
    timestamp: new Date().toISOString(),
    userId,
  };
}

// In-memory audit log storage (no UI yet)
export const statusAuditLogs: StatusAuditLog[] = [];

/**
 * Append status change to audit log
 * @param auditEntry - Audit log entry
 */
export function appendStatusAuditLog(auditEntry: StatusAuditLog): void {
  statusAuditLogs.push(auditEntry);
}
