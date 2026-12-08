import { Navigate, Outlet } from "react-router";
import type { User } from "../utils/types";
import { useAuth } from "../hooks/useAuth";

export function ProtectedRoute({ allow }: { allow: User }) {
  const { role } = useAuth();
  if (!role) {
    return <Navigate to="/login" replace />;
  }
  if (role != allow) {
    return (
      <Navigate to={role === "admin" ? "/admin" : "/student/tests"} replace />
    );
  }
  return <Outlet />;
}
