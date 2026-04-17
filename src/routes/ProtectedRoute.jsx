import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getStoredUser } from "@/services/authStorage";
import { ROUTES } from "@/routes/paths";

export default function ProtectedRoute() {
  const location = useLocation();
  const user = getStoredUser();

  if (!user?.token) {
    return <Navigate to={ROUTES.login} replace state={{ from: location }} />;
  }

  return <Outlet />;
}

