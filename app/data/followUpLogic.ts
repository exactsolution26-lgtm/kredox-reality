// app/data/followUpLogic.ts
// Auto-suggest follow-up dates based on lead status

import type { Lead } from "./leads";

export interface FollowUpSuggestion {
  suggestedDate: string; // ISO date string
  note: string;
  canSuggest: boolean; // false if already has follow-up or is Closed
}

/**
 * Get suggested follow-up date and note based on lead status
 * @param lead - Lead object
 * @returns FollowUpSuggestion with suggested date and note
 */
export function getSuggestedFollowUp(lead: Lead): FollowUpSuggestion {
  // If lead is Closed, no follow-up needed
  if (lead.leadStatus === "Closed") {
    return {
      suggestedDate: "",
      note: "No follow-up needed for closed leads",
      canSuggest: false,
    };
  }

  // If follow-up already set, don't override
  if (lead.followUpAt) {
    return {
      suggestedDate: "",
      note: "Follow-up already scheduled",
      canSuggest: false,
    };
  }

  const today = new Date();
  let suggestedDate: Date;
  let note: string;

  // Rules based on status
  if (lead.leadStatus === "New") {
    // New → suggest +1 day
    suggestedDate = new Date(today);
    suggestedDate.setDate(today.getDate() + 1);
    note = "Initial follow-up for new lead (suggested: tomorrow)";
  } else if (lead.leadStatus === "In Progress") {
    // In Progress → suggest +3 days
    suggestedDate = new Date(today);
    suggestedDate.setDate(today.getDate() + 3);
    note = "Regular follow-up for lead in progress (suggested: 3 days)";
  } else {
    // Fallback (shouldn't happen)
    suggestedDate = new Date(today);
    suggestedDate.setDate(today.getDate() + 1);
    note = "Follow-up suggested";
  }

  return {
    suggestedDate: suggestedDate.toISOString().split("T")[0], // Return as YYYY-MM-DD
    note: note,
    canSuggest: true,
  };
}

/**
 * Format date for display
 * @param dateString - ISO date string or YYYY-MM-DD
 * @returns Formatted date string
 */
export function formatFollowUpDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
