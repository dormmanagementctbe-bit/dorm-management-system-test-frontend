import React, { lazy } from "react";
import { Navigate, Route } from "react-router-dom";
import { ROUTES } from "@/routes/paths";
import ProtectedRoute from "@/routes/ProtectedRoute";
import RoleGuard from "@/routes/RoleGuard";

const SuperAdminLayout = lazy(() => import("@/layouts/SuperAdminLayout"));
const SuperAdminDashboard = lazy(() => import("@/pages/superadmin/SuperAdminDashboard"));

export default function SuperAdminRoutes() {
  return (
    <Route element={<ProtectedRoute />}>
      <Route element={<RoleGuard allowedRoles={["superadmin"]} />}>
        <Route path={ROUTES.superadmin.root} element={<SuperAdminLayout />}>
          <Route index element={<Navigate to={ROUTES.superadmin.dashboard} replace />} />
          <Route path="dashboard" element={<SuperAdminDashboard />} />
        </Route>
      </Route>
    </Route>
  );
}

