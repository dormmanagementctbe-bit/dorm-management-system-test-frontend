import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser } from "@/services/authStorage";
import { ROUTES } from "@/routes/paths";

/**
 * @param {{ allowedRoles: Array<"student" | "admin" | "superadmin"> }} props
 */
export default function RoleGuard({ allowedRoles }) {
  const user = getStoredUser();
  const role = user?.role;

  if (!role || !allowedRoles.includes(role)) {
    return <Navigate to={ROUTES.unauthorized} replace />;
  }

  return <Outlet />;
}

