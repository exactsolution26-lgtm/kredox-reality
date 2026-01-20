"use client";

import { useEffect, useState, useMemo } from "react";
import { getAllLeads, type Lead } from "../../data/leads";
import { properties } from "../../data/properties";
import Link from "next/link";

export default function AnalyticsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    setLeads(getAllLeads());
  }, []);

  // Calculate metrics (read-only, no edits allowed)
  const metrics = useMemo(() => {
    const totalEnquiries = leads.length;
    const totalLeads = leads.length;
    const newLeads = leads.filter((lead) => lead.leadStatus === "New").length;
    const inProgressLeads = leads.filter(
      (lead) => lead.leadStatus === "In Progress"
    ).length;
    const closedLeads = leads.filter(
      (lead) => lead.leadStatus === "Closed"
    ).length;

    // Conversion rate (Closed / Total)
    const conversionRate =
      totalLeads > 0 ? ((closedLeads / totalLeads) * 100).toFixed(1) : "0.0";

    // Property-specific enquiries
    const propertySpecificEnquiries = leads.filter(
      (lead) => lead.propertyId
    ).length;
    const generalEnquiries = totalEnquiries - propertySpecificEnquiries;

    // Source tracking (if available)
    const sourceStats: Record<string, number> = {};
    leads.forEach((lead) => {
      const source = (lead as any).sourcePage || "Unknown";
      sourceStats[source] = (sourceStats[source] || 0) + 1;
    });

    return {
      totalEnquiries,
      totalLeads,
      newLeads,
      inProgressLeads,
      closedLeads,
      conversionRate,
      propertySpecificEnquiries,
      generalEnquiries,
      sourceStats,
    };
  }, [leads]);

  return (
    <div className="min-h-screen bg-[#0B1320] text-white p-6 md:p-12">
      <div className="max-w-[1300px] mx-auto">
        <Link
          href="/admin"
          className="inline-block mb-6 text-[#9AA3B2] hover:text-white transition text-sm"
        >
          ← Back to Admin Panel
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-[#C7CCD6]">
            Read-only metrics and insights (View-only, no edits allowed)
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-[#151F32] border border-white/10 rounded-xl p-6">
            <p className="text-[#9AA3B2] text-sm mb-2">Total Enquiries</p>
            <p className="text-3xl font-bold text-white">
              {metrics.totalEnquiries}
            </p>
          </div>

          <div className="bg-[#151F32] border border-white/10 rounded-xl p-6">
            <p className="text-[#9AA3B2] text-sm mb-2">Total Leads</p>
            <p className="text-3xl font-bold text-white">
              {metrics.totalLeads}
            </p>
          </div>

          <div className="bg-[#151F32] border border-white/10 rounded-xl p-6">
            <p className="text-[#9AA3B2] text-sm mb-2">Conversion Rate</p>
            <p className="text-3xl font-bold text-white">
              {metrics.conversionRate}%
            </p>
          </div>

          <div className="bg-[#151F32] border border-white/10 rounded-xl p-6">
            <p className="text-[#9AA3B2] text-sm mb-2">Closed Leads</p>
            <p className="text-3xl font-bold text-white">
              {metrics.closedLeads}
            </p>
          </div>
        </div>

        {/* Lead Status Breakdown */}
        <div className="bg-[#151F32] border border-white/10 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Lead Status Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-600/20 border border-blue-500/30 rounded-lg p-4">
              <p className="text-blue-300 text-sm mb-1">New</p>
              <p className="text-2xl font-bold text-blue-400">
                {metrics.newLeads}
              </p>
            </div>
            <div className="bg-yellow-600/20 border border-yellow-500/30 rounded-lg p-4">
              <p className="text-yellow-300 text-sm mb-1">In Progress</p>
              <p className="text-2xl font-bold text-yellow-400">
                {metrics.inProgressLeads}
              </p>
            </div>
            <div className="bg-green-600/20 border border-green-500/30 rounded-lg p-4">
              <p className="text-green-300 text-sm mb-1">Closed</p>
              <p className="text-2xl font-bold text-green-400">
                {metrics.closedLeads}
              </p>
            </div>
          </div>
        </div>

        {/* Enquiry Types */}
        <div className="bg-[#151F32] border border-white/10 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Enquiry Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-[#9AA3B2] text-sm mb-2">Property-Specific</p>
              <p className="text-2xl font-bold text-white">
                {metrics.propertySpecificEnquiries}
              </p>
            </div>
            <div>
              <p className="text-[#9AA3B2] text-sm mb-2">General Enquiries</p>
              <p className="text-2xl font-bold text-white">
                {metrics.generalEnquiries}
              </p>
            </div>
          </div>
        </div>

        {/* Source Statistics (if available) */}
        {Object.keys(metrics.sourceStats).length > 0 && (
          <div className="bg-[#151F32] border border-white/10 rounded-xl p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-6">Traffic Sources</h2>
            <div className="space-y-4">
              {Object.entries(metrics.sourceStats).map(([source, count]) => (
                <div
                  key={source}
                  className="flex justify-between items-center pb-4 border-b border-white/10 last:border-0"
                >
                  <p className="text-white">{source}</p>
                  <p className="text-[#C9A24D] font-semibold">{count}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Leads (Last 10) */}
        <div className="bg-[#151F32] border border-white/10 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-6">Recent Leads (Last 10)</h2>
          {leads.length === 0 ? (
            <p className="text-[#9AA3B2] text-center py-8">No leads yet</p>
          ) : (
            <div className="space-y-4">
              {leads.slice(-10).reverse().map((lead) => (
                <div
                  key={lead.id}
                  className="bg-[#0B1320] border border-white/10 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-white font-semibold">{lead.name}</p>
                      <p className="text-[#9AA3B2] text-sm">{lead.mobile}</p>
                      {lead.propertyId && (
                        <p className="text-[#C7CCD6] text-sm mt-1">
                          Property: {properties.find((p) => p.id === lead.propertyId)?.title || "Unknown"}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          lead.leadStatus === "New"
                            ? "bg-blue-600"
                            : lead.leadStatus === "In Progress"
                            ? "bg-yellow-600"
                            : "bg-green-600"
                        }`}
                      >
                        {lead.leadStatus}
                      </span>
                      <p className="text-[#9AA3B2] text-xs mt-2">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Read-only Notice */}
        <div className="mt-8 bg-yellow-600/20 border border-yellow-500/30 rounded-xl p-4 text-center">
          <p className="text-yellow-300 text-sm">
            📊 This is a read-only analytics dashboard. No edits are allowed.
          </p>
        </div>
      </div>
    </div>
  );
}
