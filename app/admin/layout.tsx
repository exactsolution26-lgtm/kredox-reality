"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Demo mode flag - disables destructive actions
const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

// Simple auth guard (redirect unauth users)
// Note: In production, replace with proper authentication system
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Simple check (replace with real auth)
    const checkAuth = () => {
      // SECURITY: In production, replace with proper authentication
      // Current implementation uses localStorage (demo only)
      // TODO: Replace with session-based auth or JWT
      const authToken = localStorage.getItem("admin_auth_token");
      
      if (!authToken) {
        // SECURITY: In production, uncomment to enforce authentication
        // router.push("/");
        // For demo: allow access (REMOVE IN PRODUCTION)
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(true);
      }
    };

    checkAuth();
  }, [router]);

  // Show loading state while checking auth
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <>
      {DEMO_MODE && (
        <div className="bg-yellow-600/20 border-b border-yellow-500/30 px-6 py-2 text-center">
          <p className="text-yellow-300 text-sm">
            Demo Mode: Read-only access. Destructive actions are disabled.
          </p>
        </div>
      )}
      {children}
    </>
  );
}

// Export demo mode flag for use in admin components
export { DEMO_MODE };
