import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const location = useLocation();
  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL as string | undefined;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <span className="animate-pulse">Checking authentication...</span>
      </div>
    );
  }

  // Not logged in -> send to admin login
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Logged in but not the configured admin email -> send to main site
  if (ADMIN_EMAIL && user.email !== ADMIN_EMAIL) {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
    return null;
  }

  return <>{children}</>;
}
