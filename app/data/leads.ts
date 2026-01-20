// app/data/leads.ts
// Lead management (in-memory storage)

export type LeadStatus = "New" | "In Progress" | "Closed";

export interface Lead {
  id: string;
  name: string; // Required
  mobile: string; // Required
  propertyId?: string; // Optional: undefined for general enquiries
  preferredZones?: string[]; // Optional: e.g., ["South", "North"]
  preferredLocalities?: string[]; // Optional: e.g., ["GK-1", "Vasant Kunj"]
  budget?: number; // Optional: Budget in INR
  bhk?: number[]; // Optional: For residential, e.g., [2, 3]
  commercialTypes?: string[]; // Optional: For commercial, e.g., ["Office", "Shop"]
  areaRequirement?: number; // Optional: Area in sq ft (for commercial)
  leadStatus: LeadStatus;
  followUpAt?: string; // Optional: ISO date string for follow-up
  notes?: string; // Optional: Notes/remarks
  lastContactedAt?: string; // Optional: ISO date string for last contact
  sourcePage?: string; // Optional: Source page for soft feedback capture (stored silently)
  createdAt: string; // ISO date string
}

// In-memory leads array
export let leads: Lead[] = [];

// Function to add a new lead
export function addLead(lead: Omit<Lead, "id" | "createdAt">): Lead {
  const newLead: Lead = {
    id: `lead-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    ...lead,
    createdAt: new Date().toISOString(),
  };

  leads.push(newLead);
  return newLead;
}

// Function to get all leads
export function getAllLeads(): Lead[] {
  return leads;
}

// Function to get leads by property ID
export function getLeadsByPropertyId(propertyId: string): Lead[] {
  return leads.filter((lead) => lead.propertyId === propertyId);
}

// Function to update a lead
export function updateLead(leadId: string, updates: Partial<Lead>): Lead | null {
  const leadIndex = leads.findIndex((lead) => lead.id === leadId);
  if (leadIndex === -1) {
    return null;
  }

  leads[leadIndex] = {
    ...leads[leadIndex],
    ...updates,
  };

  return leads[leadIndex];
}
