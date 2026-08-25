import type { ReactNode } from "react";
import { Navigate } from "react-router";

import { useAuth } from "~/features/auth/hooks/useAuth";

export interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
