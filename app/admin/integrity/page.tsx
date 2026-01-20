"use client";

import { useEffect, useState } from "react";
import {
  runAllIntegrityChecks,
  autoFixIssues,
  type IntegrityIssue,
} from "../../utils/dataIntegrity";
import Link from "next/link";

export default function DataIntegrityPage() {
  const [issues, setIssues] = useState<IntegrityIssue[]>([]);
  const [lastCheck, setLastCheck] = useState<Date | null>(null);

  useEffect(() => {
    runCheck();
  }, []);

  const runCheck = () => {
    const foundIssues = runAllIntegrityChecks();
    setIssues(foundIssues);
    setLastCheck(new Date());
  };

  const handleAutoFix = () => {
    if (
      !confirm(
        "Auto-fix will only fix low/medium severity issues. High severity issues require manual review. Continue?"
      )
    ) {
      return;
    }

    const result = autoFixIssues(issues);
    alert(`Fixed ${result.fixed} issue(s). ${result.remaining.length} issue(s) remaining.`);
    
    // Re-run check after fix
    runCheck();
  };

  const getSeverityColor = (severity: IntegrityIssue["severity"]) => {
    switch (severity) {
      case "high":
        return "bg-red-600/20 border-red-500/30 text-red-300";
      case "medium":
        return "bg-yellow-600/20 border-yellow-500/30 text-yellow-300";
      case "low":
        return "bg-blue-600/20 border-blue-500/30 text-blue-300";
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1320] text-white p-6 md:p-12">
      <div className="max-w-[1300px] mx-auto">
        <Link
          href="/admin"
          className="inline-block mb-6 text-[#9AA3B2] hover:text-white transition text-sm"
        >
          ← Back to Admin Panel
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Data Integrity Check</h1>
            <p className="text-[#C7CCD6]">
              Validate data consistency and fix issues
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={runCheck}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
            >
              Run Check
            </button>
            {issues.length > 0 && (
              <button
                onClick={handleAutoFix}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
              >
                Auto-Fix (Safe Only)
              </button>
            )}
          </div>
        </div>

        {lastCheck && (
          <div className="mb-6 text-sm text-[#9AA3B2]">
            Last checked: {lastCheck.toLocaleString()}
          </div>
        )}

        {issues.length === 0 ? (
          <div className="bg-[#151F32] border border-white/10 rounded-xl p-12 text-center">
            <p className="text-[#C7CCD6] text-lg mb-2">✅ No issues found</p>
            <p className="text-[#9AA3B2] text-sm">
              Data integrity is good. All checks passed.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-yellow-600/20 border border-yellow-500/30 rounded-xl p-4">
              <p className="text-yellow-300 text-sm">
                ⚠️ Found {issues.length} issue(s). Review and fix as needed.
              </p>
            </div>

            {issues.map((issue, index) => (
              <div
                key={index}
                className={`bg-[#151F32] border rounded-xl p-6 ${getSeverityColor(issue.severity)}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {issue.type.replace(/_/g, " ").toUpperCase()}
                    </h3>
                    <p className="text-sm opacity-90">{issue.message}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      issue.severity === "high"
                        ? "bg-red-600"
                        : issue.severity === "medium"
                        ? "bg-yellow-600"
                        : "bg-blue-600"
                    }`}
                  >
                    {issue.severity.toUpperCase()}
                  </span>
                </div>

                {issue.affected.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm mb-2 opacity-75">
                      Affected ({issue.affected.length}):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {issue.affected.map((id) => (
                        <span
                          key={id}
                          className="px-2 py-1 bg-[#0B1320] rounded text-xs"
                        >
                          {id}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {issue.fix && (
                  <div className="mt-4">
                    <p className="text-xs opacity-75">
                      Auto-fix available (click "Auto-Fix" button above)
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
