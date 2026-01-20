"use client";

import { useState } from "react";
import { properties as initialProperties, type Property } from "../data/properties";
import { getNextStatus } from "../data/statusLogic";
import { bulkImportFromExcel, type ExcelRow } from "../data/importFromExcel";
import { DEMO_MODE } from "./layout";
import { getCurrentUser, hasPermission, isSuperAdmin } from "./auth";

export default function AdminPage() {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [importMessage, setImportMessage] = useState<string>("");

  const handleStatusChange = (
    propertyId: string,
    newStatus: "Available" | "Sold" | "Rented"
  ) => {
    setProperties((prev) =>
      prev.map((prop) => {
        if (prop.id === propertyId) {
          const oldStatus = prop.status;
          const updated: Property = {
            ...prop,
            status: newStatus,
          };

          // If Sold/Rented, set statusChangedAt to today
          if (newStatus === "Sold" || newStatus === "Rented") {
            updated.statusChangedAt = new Date().toISOString().split("T")[0];
          }

          // Append to status audit log
          const { createStatusAuditLog, appendStatusAuditLog } = require("../data/statusLogic");
          const auditEntry = createStatusAuditLog(propertyId, oldStatus, newStatus);
          appendStatusAuditLog(auditEntry);

          return updated;
        }
        return prop;
      })
    );
  };

  const getAvailableNextStatuses = (
    currentStatus: Property["status"]
  ): ("Available" | "Sold" | "Rented")[] => {
    if (currentStatus === "Draft") {
      return ["Available"];
    }
    if (currentStatus === "Available") {
      return ["Sold", "Rented"];
    }
    return [];
  };

  const handleMakeAvailable = (propertyId: string) => {
    setProperties((prev) =>
      prev.map((prop) => {
        if (prop.id === propertyId && prop.status === "Draft") {
          const oldStatus = prop.status;
          const updated = {
            ...prop,
            status: "Available" as Property["status"],
            statusChangedAt: undefined, // Clear date for Available
          };

          // Append to status audit log
          const { createStatusAuditLog, appendStatusAuditLog } = require("../data/statusLogic");
          const auditEntry = createStatusAuditLog(propertyId, oldStatus, updated.status);
          appendStatusAuditLog(auditEntry);

          return updated;
        }
        return prop;
      })
    );
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setImportMessage("No file selected");
      return;
    }

    setImportMessage("Processing file...");

    try {
      // Read file as text
      const text = await file.text();
      
      if (!text || text.trim().length === 0) {
        setImportMessage("File is empty");
        event.target.value = "";
        return;
      }

      // Simple CSV parsing
      const lines = text.split(/\r?\n/).filter((line) => line.trim());
      if (lines.length < 2) {
        setImportMessage("CSV file must have at least a header and one data row");
        event.target.value = "";
        return;
      }

      // Skip header row
      const dataLines = lines.slice(1);

      // Parse CSV rows
      const excelRows: ExcelRow[] = dataLines
        .map((line, index) => {
          const columns = line.split(",").map((col) => col.trim().replace(/^"|"$/g, ""));
          if (columns.length < 2) {
            // Row skipped: insufficient columns
            return null;
          }

          const row: ExcelRow = {
            owner_mobile: columns[0] || "",
            address: columns[1] || "",
            property_category: columns[2] as "Residential" | "Commercial" | undefined,
          };

          // Basic validation
          if (!row.owner_mobile || !row.address) {
            // Row skipped: missing required fields
            return null;
          }

          return row;
        })
        .filter((row): row is ExcelRow => row !== null);

      if (excelRows.length === 0) {
        setImportMessage("No valid rows found in CSV. Required: owner_mobile, address");
        event.target.value = "";
        return;
      }

      // Import using bulk import function
      const mergedProperties = bulkImportFromExcel(properties, excelRows);
      const importedCount = mergedProperties.length - properties.length;

      // Update state
      setProperties(mergedProperties);

      // Show success message
      if (importedCount > 0) {
        setImportMessage(`${importedCount} properties imported successfully (Status: Draft)`);
      } else {
        setImportMessage("No new properties imported (duplicates skipped)");
      }
    } catch (error) {
      // File upload error handled
      setImportMessage("Error reading file: " + (error as Error).message);
    }

    // Reset file input
    event.target.value = "";
  };

  // Check featured/signature rules
  const signatureCount = properties.filter((p) => p.isSignature === true).length;
  const featuredCount = properties.filter((p) => p.isFeatured === true).length;

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
            <p className="text-slate-400">
              Manage property statuses
            </p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <a
              href="/admin/leads"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
            >
              View Leads
            </a>
            <a
              href="/admin/analytics"
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
            >
              Analytics
            </a>
            <a
              href="/admin/errors"
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors"
            >
              Error Replay
            </a>
            <a
              href="/admin/integrity"
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
            >
              Data Integrity
            </a>
          </div>
        </div>

        {/* Featured/Signature Warning (soft warning, doesn't block) */}
        {(signatureCount !== 1 || featuredCount > 3) && (
          <div className="bg-yellow-600/10 border border-yellow-500/30 rounded-xl p-4 mb-6">
            <p className="text-yellow-300 text-sm">
              ⚠️ Rule Check: {signatureCount !== 1 && `Signature properties: ${signatureCount} (should be 1). `}
              {featuredCount > 3 && `Featured properties: ${featuredCount} (max 3).`}
            </p>
          </div>
        )}

        {/* Excel Upload Section */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4">Import Properties from Excel/CSV</h2>
          <div className="space-y-4">
            <input
              type="file"
              accept=".csv,.xlsx"
              onChange={handleFileUpload}
              className="block w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 file:cursor-pointer"
            />
            {importMessage && (
              <p
                className={`text-sm ${
                  importMessage.includes("Error") || importMessage.includes("invalid")
                    ? "text-red-400"
                    : "text-green-400"
                }`}
              >
                {importMessage}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {properties.map((property) => {
            const isArchived = property.status === "Archived";
            const nextStatuses = getAvailableNextStatuses(property.status);

            return (
              <div
                key={property.id}
                className="bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-slate-400">Status:</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          property.status === "Available"
                            ? "bg-green-600"
                            : property.status === "Sold"
                            ? "bg-red-600"
                            : property.status === "Rented"
                            ? "bg-yellow-600"
                            : property.status === "Draft"
                            ? "bg-gray-600"
                            : "bg-slate-600"
                        }`}
                      >
                        {property.status}
                      </span>
                      {property.statusChangedAt && (
                        <span className="text-slate-400">
                          Changed: {property.statusChangedAt}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {isArchived ? (
                      <span className="px-4 py-2 bg-slate-700 rounded-lg text-sm text-slate-400 cursor-not-allowed">
                        Status Change Disabled
                      </span>
                    ) : DEMO_MODE ? (
                      <span className="px-4 py-2 bg-slate-700 rounded-lg text-sm text-slate-400 cursor-not-allowed">
                        Read-only Mode
                      </span>
                    ) : property.status === "Draft" ? (
                      <button
                        onClick={() => handleMakeAvailable(property.id)}
                        disabled={!hasPermission(getCurrentUser()?.role || 'viewer', 'canChangeStatus')}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Make property available"
                      >
                        Make Available
                      </button>
                    ) : nextStatuses.length > 0 ? (
                      nextStatuses.map((nextStatus) => (
                        <button
                          key={nextStatus}
                          onClick={() =>
                            handleStatusChange(property.id, nextStatus)
                          }
                          disabled={!hasPermission(getCurrentUser()?.role || 'viewer', 'canChangeStatus')}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label={`Change status to ${nextStatus}`}
                        >
                          → {nextStatus}
                        </button>
                      ))
                    ) : (
                      <span className="px-4 py-2 bg-slate-700 rounded-lg text-sm text-slate-400">
                        No further actions
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
