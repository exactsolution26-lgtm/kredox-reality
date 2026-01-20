"use client";

import { useEffect } from "react";
import Link from "next/link";
import { monitoring } from "./utils/monitoring";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Track error with monitoring service
    monitoring.trackError(error, { digest: error.digest }, window.location.pathname);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B1320' }}>
      <div className="text-center px-6 max-w-md">
        <h1 className="text-4xl md:text-5xl mb-4 text-white" style={{ fontWeight: 600 }}>
          Something went wrong
        </h1>
        <p className="text-lg mb-8" style={{ color: '#9AA3B2' }}>
          We encountered an issue. Please try again.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="btn-primary hover-gold"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="btn-outline"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
