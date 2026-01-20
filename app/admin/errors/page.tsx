"use client";

import { useEffect, useState } from "react";
import { errorReplay, type FailedAction } from "../../utils/errorReplay";
import Link from "next/link";

export default function ErrorReplayPage() {
  const [failedActions, setFailedActions] = useState<FailedAction[]>([]);

  useEffect(() => {
    setFailedActions(errorReplay.getFailedActions());
  }, []);

  const handleRetry = async (failedAction: FailedAction) => {
    // Mark as retried
    errorReplay.markAsRetried(failedAction.id);

    // Manual retry - no auto-retry
    // Admin can review payload and manually retry
    try {
      // Example: Retry enquiry submission
      if (failedAction.action === 'enquiry_submit' || 
          failedAction.action === 'home_enquiry_submit' || 
          failedAction.action === 'property_enquiry_submit') {
        // In production, this would retry the actual action
        // For now, just log and remove from list
        console.log('Retrying action:', failedAction);
        
        // Remove after successful retry (or keep for review)
        // errorReplay.removeFailedAction(failedAction.id);
        
        alert(`Action retry initiated. Check console for details.\n\nAction: ${failedAction.action}\nError: ${failedAction.error}`);
      } else {
        alert(`Manual retry required for action: ${failedAction.action}`);
      }
    } catch (error) {
      console.error('Retry failed:', error);
      alert('Retry failed. Please check console for details.');
    }

    // Refresh list
    setFailedActions(errorReplay.getFailedActions());
  };

  const handleRemove = (id: string) => {
    if (confirm('Remove this failed action from the list?')) {
      errorReplay.removeFailedAction(id);
      setFailedActions(errorReplay.getFailedActions());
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

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Error Replay</h1>
          <p className="text-[#C7CCD6]">
            Review and manually retry failed actions (No auto-retry)
          </p>
        </div>

        {failedActions.length === 0 ? (
          <div className="bg-[#151F32] border border-white/10 rounded-xl p-12 text-center">
            <p className="text-[#C7CCD6] text-lg">No failed actions</p>
            <p className="text-[#9AA3B2] text-sm mt-2">
              Failed actions will appear here for manual retry
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {failedActions.map((action) => (
              <div
                key={action.id}
                className="bg-[#151F32] border border-white/10 rounded-xl p-6"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-xl font-semibold">{action.action}</h3>
                      <span className="px-3 py-1 bg-red-600/20 border border-red-500/30 rounded-full text-xs text-red-300">
                        Failed
                      </span>
                      {action.retryCount > 0 && (
                        <span className="px-3 py-1 bg-yellow-600/20 border border-yellow-500/30 rounded-full text-xs text-yellow-300">
                          Retried {action.retryCount} time(s)
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-[#9AA3B2]">Error: </span>
                        <span className="text-red-400">{action.error}</span>
                      </div>
                      <div>
                        <span className="text-[#9AA3B2]">Timestamp: </span>
                        <span className="text-white">
                          {new Date(action.timestamp).toLocaleString()}
                        </span>
                      </div>
                      {action.route && (
                        <div>
                          <span className="text-[#9AA3B2]">Route: </span>
                          <span className="text-white">{action.route}</span>
                        </div>
                      )}
                      <div className="mt-4">
                        <span className="text-[#9AA3B2] block mb-2">Payload:</span>
                        <pre className="bg-[#0B1320] border border-white/10 rounded-lg p-4 text-xs overflow-x-auto">
                          {JSON.stringify(action.payload, null, 2)}
                        </pre>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRetry(action)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-semibold transition-colors"
                      aria-label={`Retry failed action: ${action.action}`}
                    >
                      Retry
                    </button>
                    <button
                      onClick={() => handleRemove(action.id)}
                      className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-semibold transition-colors"
                      aria-label="Remove failed action"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Notice */}
        <div className="mt-8 bg-blue-600/20 border border-blue-500/30 rounded-xl p-4">
          <p className="text-blue-300 text-sm">
            ℹ️ Manual retry only - No automatic retries. Review payload before retrying.
          </p>
        </div>
      </div>
    </div>
  );
}
