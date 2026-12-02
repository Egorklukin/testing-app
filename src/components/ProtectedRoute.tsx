import { Navigate, Outlet } from "react-router";
import type { User } from "../utils/types";

export function ProtectedRoute({
  role,
  allow,
}: {
  role: User | null;
  allow: User;
}) {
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
