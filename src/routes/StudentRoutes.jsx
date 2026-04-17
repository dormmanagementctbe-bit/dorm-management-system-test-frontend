import React, { lazy } from "react";
import { Navigate, Route } from "react-router-dom";
import { ROUTES } from "@/routes/paths";
import ProtectedRoute from "@/routes/ProtectedRoute";
import RoleGuard from "@/routes/RoleGuard";

const StudentLayout = lazy(() => import("@/layouts/StudentLayout"));
const StudentDashboard = lazy(() => import("@/pages/user/UserDashboard"));
const MaintenanceRequest = lazy(() => import("@/pages/user/MaintenanceRequest"));

export default function StudentRoutes() {
  return (
    <Route element={<ProtectedRoute />}>
      <Route element={<RoleGuard allowedRoles={["student"]} />}>
        <Route path={ROUTES.student.root} element={<StudentLayout />}>
          <Route index element={<Navigate to={ROUTES.student.dashboard} replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="maintenance" element={<MaintenanceRequest />} />
        </Route>
      </Route>
    </Route>
  );
}

