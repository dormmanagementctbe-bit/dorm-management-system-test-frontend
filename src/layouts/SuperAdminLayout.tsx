import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { clearStoredUser, getStoredUser } from "@/services/authStorage";
import { FiGrid, FiHome, FiUsers, FiTool, FiSettings } from "react-icons/fi";

const superAdminItems = [
  { key: "dashboard", label: "Dashboard", icon: FiGrid },
  { key: "institutions", label: "Institutions", icon: FiHome },
  { key: "admins", label: "Admins", icon: FiUsers },
  { key: "audit", label: "Audit Logs", icon: FiTool },
  { key: "settings", label: "Settings", icon: FiSettings },
];

export default function SuperAdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getStoredUser();
  const activeKey = location.pathname.split("/")[2] || "dashboard";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#eef2f6" }}>
      <Sidebar
        title="Dorm Manager"
        subtitle="INSTITUTIONAL ADMIN"
        items={superAdminItems}
        activeKey={activeKey}
        onItemSelect={(key) => navigate(`/superadmin/${key}`)}
      />

      <div style={{ flex: 1 }}>
        <TopBar
          userName={user?.id ? "Super Admin" : "Super Admin"}
          userId={user?.id ?? "—"}
          notificationCount={0}
          onLogout={() => {
            clearStoredUser();
            navigate("/login", { replace: true });
          }}
        />
        <main style={{ padding: 24 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

