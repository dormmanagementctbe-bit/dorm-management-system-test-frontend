import React, { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "@/routes/paths";
import { getStoredUser } from "@/services/authStorage";

import StudentRoutes from "@/routes/StudentRoutes";
import AdminRoutes from "@/routes/AdminRoutes";
import SuperAdminRoutes from "@/routes/SuperAdminRoutes";

const Login = lazy(() => import("@/pages/Login"));
const Unauthorized = lazy(() => import("@/pages/Unauthorized"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function roleHome(role) {
  if (role === "student") return ROUTES.student.dashboard;
  if (role === "admin") return ROUTES.admin.dashboard;
  if (role === "superadmin") return ROUTES.superadmin.dashboard;
  return ROUTES.login;
}

function RootRedirect() {
  const user = getStoredUser();
  if (!user?.token) return <Navigate to={ROUTES.login} replace />;
  return <Navigate to={roleHome(user.role)} replace />;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div style={{ padding: 24 }}>Loading…</div>}>
        <Routes>
          <Route path={ROUTES.root} element={<RootRedirect />} />

          <Route path={ROUTES.login} element={<Login />} />
          <Route path={ROUTES.unauthorized} element={<Unauthorized />} />

          {StudentRoutes()}
          {AdminRoutes()}
          {SuperAdminRoutes()}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

