"use client";

import { useState, useEffect, useMemo } from "react";
import { getAllLeads, updateLead, type Lead } from "../../data/leads";
import { properties } from "../../data/properties";
import { getSuggestedFollowUp, formatFollowUpDate } from "../../data/followUpLogic";
import { exportLeadsToCSV, downloadCSV } from "../../data/exportLeads";
import Link from "next/link";

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [editingLead, setEditingLead] = useState<string | null>(null);
  const [editData, setEditData] = useState<{
    leadStatus: Lead["leadStatus"];
    followUpAt: string;
    notes: string;
  }>({
    leadStatus: "New",
    followUpAt: "",
    notes: "",
  });

  // Load leads on mount
  useEffect(() => {
    setLeads(getAllLeads());
  }, []);

  const handleEditClick = (lead: Lead) => {
    setEditingLead(lead.id);
    setEditData({
      leadStatus: lead.leadStatus,
      followUpAt: lead.followUpAt ? lead.followUpAt.split("T")[0] : "",
      notes: lead.notes || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingLead(null);
    setEditData({
      leadStatus: "New",
      followUpAt: "",
      notes: "",
    });
  };

  const handleSaveLead = (leadId: string) => {
    const updated = updateLead(leadId, {
      leadStatus: editData.leadStatus,
      followUpAt: editData.followUpAt ? new Date(editData.followUpAt).toISOString() : undefined,
      notes: editData.notes.trim() || undefined,
    });

    if (updated) {
      // Update local state
      setLeads((prev) =>
        prev.map((lead) => (lead.id === leadId ? updated : lead))
      );
      setEditingLead(null);
    }
  };

  const handleApplySuggestedFollowUp = (leadId: string, suggestedDate: string) => {
    const updated = updateLead(leadId, {
      followUpAt: new Date(suggestedDate).toISOString(),
    });

    if (updated) {
      // Update local state
      setLeads((prev) =>
        prev.map((lead) => (lead.id === leadId ? updated : lead))
      );
    }
  };

  const getPropertyTitle = (propertyId?: string): string => {
    if (!propertyId) return "General Enquiry";
    const property = properties.find((p) => p.id === propertyId);
    return property ? property.title : "Property Not Found";
  };

  const getStatusColor = (status: Lead["leadStatus"]): string => {
    switch (status) {
      case "New":
        return "bg-blue-600";
      case "In Progress":
        return "bg-yellow-600";
      case "Closed":
        return "bg-green-600";
      default:
        return "bg-gray-600";
    }
  };

  // Calculate analytics
  const analytics = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter((lead) => lead.leadStatus === "New").length;
    const inProgress = leads.filter(
      (lead) => lead.leadStatus === "In Progress"
    ).length;
    const closed = leads.filter((lead) => lead.leadStatus === "Closed").length;

    return {
      total,
      new: newLeads,
      inProgress,
      closed,
    };
  }, [leads]);

  // Handle CSV export
  const handleExportCSV = () => {
    const csvContent = exportLeadsToCSV(leads);
    const filename = `leads-export-${new Date().toISOString().split("T")[0]}.csv`;
    downloadCSV(csvContent, filename);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <a
          href="/admin"
          className="inline-block mb-6 text-slate-400 hover:text-white transition text-sm"
        >
          ← Back to Admin Panel
        </a>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Lead Management</h1>
            <p className="text-slate-400">
              Manage leads, follow-ups, and status updates
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors"
            >
              Export Leads (CSV)
            </button>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-1">Total Leads</p>
            <p className="text-3xl font-bold text-white">{analytics.total}</p>
          </div>
          <div className="bg-blue-600/20 border border-blue-500/30 rounded-xl p-4">
            <p className="text-blue-300 text-sm mb-1">New</p>
            <p className="text-3xl font-bold text-blue-400">{analytics.new}</p>
          </div>
          <div className="bg-yellow-600/20 border border-yellow-500/30 rounded-xl p-4">
            <p className="text-yellow-300 text-sm mb-1">In Progress</p>
            <p className="text-3xl font-bold text-yellow-400">
              {analytics.inProgress}
            </p>
          </div>
          <div className="bg-green-600/20 border border-green-500/30 rounded-xl p-4">
            <p className="text-green-300 text-sm mb-1">Closed</p>
            <p className="text-3xl font-bold text-green-400">
              {analytics.closed}
            </p>
          </div>
        </div>

        {leads.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-xl p-12 text-center">
            <p className="text-slate-400 text-lg">No leads yet</p>
            <p className="text-slate-500 text-sm mt-2">
              Leads will appear here when users submit enquiry forms
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {leads.map((lead) => {
              const isEditing = editingLead === lead.id;

              return (
                <div
                  key={lead.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-6"
                >
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Left Column - Lead Info */}
                    <div className="md:col-span-2">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-1">
                            {lead.name}
                          </h3>
                          <p className="text-slate-400 text-sm">
                            {lead.mobile}
                          </p>
                        </div>
                        {/* Lead stage badge - visually distinguished */}
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                            lead.leadStatus === "New"
                              ? "bg-blue-600/20 border-blue-500/50 text-blue-300"
                              : lead.leadStatus === "In Progress"
                              ? "bg-yellow-600/20 border-yellow-500/50 text-yellow-300"
                              : "bg-green-600/20 border-green-500/50 text-green-300"
                          }`}
                        >
                          {lead.leadStatus}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-slate-400">Property: </span>
                          {lead.propertyId ? (
                            <Link
                              href={`/property/${lead.propertyId}`}
                              className="text-indigo-400 hover:text-indigo-300 underline"
                              target="_blank"
                            >
                              {getPropertyTitle(lead.propertyId)}
                            </Link>
                          ) : (
                            <span className="text-white">
                              {getPropertyTitle(lead.propertyId)}
                            </span>
                          )}
                        </div>

                        {lead.preferredZones && lead.preferredZones.length > 0 && (
                          <div>
                            <span className="text-slate-400">Zones: </span>
                            <span className="text-white">
                              {lead.preferredZones.join(", ")}
                            </span>
                          </div>
                        )}

                        {lead.preferredLocalities &&
                          lead.preferredLocalities.length > 0 && (
                            <div>
                              <span className="text-slate-400">Localities: </span>
                              <span className="text-white">
                                {lead.preferredLocalities.join(", ")}
                              </span>
                            </div>
                          )}

                        {lead.budget && (
                          <div>
                            <span className="text-slate-400">Budget: </span>
                            <span className="text-white">
                              ₹{lead.budget.toLocaleString("en-IN")}
                            </span>
                          </div>
                        )}

                        {lead.bhk && lead.bhk.length > 0 && (
                          <div>
                            <span className="text-slate-400">BHK: </span>
                            <span className="text-white">
                              {lead.bhk.join(", ")}
                            </span>
                          </div>
                        )}

                        {lead.commercialTypes &&
                          lead.commercialTypes.length > 0 && (
                            <div>
                              <span className="text-slate-400">
                                Commercial Types:{" "}
                              </span>
                              <span className="text-white">
                                {lead.commercialTypes.join(", ")}
                              </span>
                            </div>
                          )}

                        {/* Lead timeline - visually distinguished stages */}
                        <div className="pt-3 mt-3 border-t border-white/10 space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <span className="text-slate-400 text-xs">Created: </span>
                            <span className="text-white text-xs">
                              {new Date(lead.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                }
                              )}
                            </span>
                          </div>
                          
                          {lead.followUpAt && (
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                              <span className="text-slate-400 text-xs">Follow-up: </span>
                              <span className="text-yellow-400 text-xs font-medium">
                                {new Date(lead.followUpAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )}
                              </span>
                            </div>
                          )}
                        </div>

                        {lead.notes && (
                          <div className="mt-3 pt-3 border-t border-white/10">
                            <span className="text-slate-400 block mb-1">
                              Notes:
                            </span>
                            <p className="text-white text-sm whitespace-pre-wrap">
                              {lead.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Column - Actions */}
                    <div className="border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 space-y-4">
                      {/* Suggested Follow-up Section */}
                      {(() => {
                        const suggestion = getSuggestedFollowUp(lead);
                        return (
                          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                            <p className="text-xs font-medium text-slate-400 mb-2">
                              Suggested Follow-up
                            </p>
                            {suggestion.canSuggest ? (
                              <div className="space-y-2">
                                <p className="text-sm text-yellow-300 font-semibold">
                                  {formatFollowUpDate(suggestion.suggestedDate)}
                                </p>
                                <p className="text-xs text-slate-400">
                                  {suggestion.note}
                                </p>
                                <button
                                  onClick={() =>
                                    handleApplySuggestedFollowUp(
                                      lead.id,
                                      suggestion.suggestedDate
                                    )
                                  }
                                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1.5 rounded text-xs font-semibold transition-colors"
                                >
                                  Apply Suggested
                                </button>
                              </div>
                            ) : (
                              <p className="text-xs text-slate-500">
                                {suggestion.note}
                              </p>
                            )}
                          </div>
                        );
                      })()}

                      {isEditing ? (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              Status
                            </label>
                            <select
                              value={editData.leadStatus}
                              onChange={(e) =>
                                setEditData({
                                  ...editData,
                                  leadStatus: e.target.value as Lead["leadStatus"],
                                })
                              }
                              className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                              <option value="New">New</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </div>

                          {editData.leadStatus !== "Closed" && (
                            <div>
                              <label className="block text-sm font-medium text-slate-300 mb-2">
                                Follow-up Date
                              </label>
                              <input
                                type="date"
                                value={editData.followUpAt}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    followUpAt: e.target.value,
                                  })
                                }
                                className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            </div>
                          )}

                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              Notes
                            </label>
                            <textarea
                              value={editData.notes}
                              onChange={(e) =>
                                setEditData({
                                  ...editData,
                                  notes: e.target.value,
                                })
                              }
                              rows={4}
                              placeholder="Add notes or remarks..."
                              className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-500 resize-none"
                            />
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSaveLead(lead.id)}
                              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="flex-1 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleEditClick(lead)}
                          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                        >
                          Edit Lead
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
