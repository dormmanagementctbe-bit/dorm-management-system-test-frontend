import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { clearStoredUser, getStoredUser } from "@/services/authStorage";
import {
  FiGrid,
  FiHome,
  FiTool,
  FiUsers,
  FiBox,
  FiSettings,
} from "react-icons/fi";

const adminItems = [
  { key: "dashboard", label: "Dashboard", icon: FiGrid },
  { key: "room-assignments", label: "Room Assignments", icon: FiHome },
  { key: "maintenance", label: "Maintenance", icon: FiTool },
  { key: "students", label: "Student Directory", icon: FiUsers },
  { key: "inventory", label: "Inventory", icon: FiBox },
  { key: "settings", label: "Settings", icon: FiSettings },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getStoredUser();
  const activeKey = location.pathname.split("/")[2] || "dashboard";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#eef2f6" }}>
      <Sidebar
        title="Dorm Manager"
        subtitle="INSTITUTIONAL ADMIN"
        items={adminItems}
        activeKey={activeKey}
        onItemSelect={(key) => navigate(`/admin/${key}`)}
      />

      <div style={{ flex: 1 }}>
        <TopBar
          userName={user?.id ? "Admin" : "Admin"}
          userId={user?.id ?? "—"}
          notificationCount={1}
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

