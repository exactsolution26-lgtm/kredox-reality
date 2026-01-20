// app/data/exportLeads.ts
// CSV export helper for leads

import type { Lead } from "./leads";

/**
 * Convert leads array to CSV string
 * @param leads - Array of Lead objects
 * @returns CSV string with header row
 */
export function exportLeadsToCSV(leads: Lead[]): string {
  // CSV Header
  const headers = [
    "Name",
    "Mobile",
    "Property ID",
    "Status",
    "Follow-up Date",
    "Created At",
    "Zones",
    "Localities",
    "Budget",
    "BHK",
    "Commercial Types",
    "Notes",
  ];

  // Create header row
  const headerRow = headers.join(",");

  // Create data rows
  const dataRows = leads.map((lead) => {
    const row = [
      escapeCSV(lead.name),
      escapeCSV(lead.mobile),
      escapeCSV(lead.propertyId || ""),
      escapeCSV(lead.leadStatus),
      escapeCSV(
        lead.followUpAt
          ? new Date(lead.followUpAt).toLocaleDateString("en-IN")
          : ""
      ),
      escapeCSV(
        new Date(lead.createdAt).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      ),
      escapeCSV(lead.preferredZones?.join("; ") || ""),
      escapeCSV(lead.preferredLocalities?.join("; ") || ""),
      escapeCSV(lead.budget?.toString() || ""),
      escapeCSV(lead.bhk?.join("; ") || ""),
      escapeCSV(lead.commercialTypes?.join("; ") || ""),
      escapeCSV(lead.notes || ""),
    ];

    return row.join(",");
  });

  // Combine header and data rows
  return [headerRow, ...dataRows].join("\n");
}

/**
 * Escape CSV field (handle commas, quotes, newlines)
 * @param field - Field value to escape
 * @returns Escaped CSV field
 */
function escapeCSV(field: string): string {
  if (!field) return "";

  // If field contains comma, quote, or newline, wrap in quotes and escape quotes
  if (field.includes(",") || field.includes('"') || field.includes("\n")) {
    return `"${field.replace(/"/g, '""')}"`;
  }

  return field;
}

/**
 * Download CSV file in browser
 * @param csvContent - CSV string content
 * @param filename - Filename for download (default: "leads-export.csv")
 */
export function downloadCSV(csvContent: string, filename = "leads-export.csv"): void {
  // Create blob with CSV content
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

  // Create download link
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";

  // Trigger download
  document.body.appendChild(link);
  link.click();

  // Cleanup
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
