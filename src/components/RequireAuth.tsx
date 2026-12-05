import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useUser } from "@/lib/auth";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const location = useLocation();
  if (!user) {
    const redirect = location.pathname + location.search;
    return <Navigate to={`/auth?redirect=${encodeURIComponent(redirect)}`} replace />;
  }
  return <>{children}</>;
}
