import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { clearStoredUser, getStoredUser } from "@/services/authStorage";

const studentItems = [
  { key: "dashboard", label: "Dashboard" },
  { key: "rooms", label: "Room Assignments" },
  { key: "maintenance", label: "Maintenance" },
  { key: "directory", label: "Student Directory" },
  { key: "inventory", label: "Inventory" },
  { key: "settings", label: "Settings" },
];

export default function StudentLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getStoredUser();
  const activeKey = location.pathname.split("/")[2] || "dashboard";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#eef2f6" }}>
      <Sidebar
        items={studentItems}
        activeKey={activeKey}
        onItemSelect={(key) => navigate(`/student/${key}`)}
      />

      <div style={{ flex: 1 }}>
        <TopBar
          userName={user?.id ? "Student" : "Student"}
          userId={user?.id ?? "—"}
          notificationCount={3}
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

