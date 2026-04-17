import React, { lazy } from "react";
import { Navigate, Route } from "react-router-dom";
import { ROUTES } from "@/routes/paths";
import ProtectedRoute from "@/routes/ProtectedRoute";
import RoleGuard from "@/routes/RoleGuard";

const AdminLayout = lazy(() => import("@/layouts/AdminLayout"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));

export default function AdminRoutes() {
  return (
    <Route element={<ProtectedRoute />}>
      <Route element={<RoleGuard allowedRoles={["admin"]} />}>
        <Route path={ROUTES.admin.root} element={<AdminLayout />}>
          <Route index element={<Navigate to={ROUTES.admin.dashboard} replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>
      </Route>
    </Route>
  );
}

