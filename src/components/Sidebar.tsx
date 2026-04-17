import React from "react";
import {
  FiGrid,
  FiHome,
  FiSettings,
  FiTool,
  FiUsers,
  FiBox,
} from "react-icons/fi";

export type SidebarItem = {
  key: string;
  label: string;
  icon?: React.ComponentType<{ size?: number }>;
};

export type SidebarProps = {
  title?: string;
  subtitle?: string;
  items: SidebarItem[];
  activeKey: string;
  onItemSelect: (key: string) => void;
  width?: number;
};

export const defaultSidebarItems: SidebarItem[] = [
  { key: "dashboard", label: "Dashboard", icon: FiGrid },
  { key: "rooms", label: "Room Assignments", icon: FiHome },
  { key: "maintenance", label: "Maintenance", icon: FiTool },
  { key: "students", label: "Student Directory", icon: FiUsers },
  { key: "inventory", label: "Inventory", icon: FiBox },
  { key: "settings", label: "Settings", icon: FiSettings },
];

const Sidebar: React.FC<SidebarProps> = ({
  title = "Dorm Manager",
  subtitle = "INSTITUTIONAL ADMIN",
  items,
  activeKey,
  onItemSelect,
  width = 330,
}) => {
  return (
    <aside
      style={{
        width,
        minHeight: "100vh",
        backgroundColor: "#eef0f4",
        borderRight: "1px solid #e3e7ef",
        padding: "36px 20px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ marginBottom: 32, padding: "0 8px" }}>
        <h1 style={{ margin: 0, color: "#0c5e8f", fontSize: 52, fontWeight: 700, lineHeight: 1.02 }}>
          {title}
        </h1>
        <p
          style={{
            margin: "10px 0 0",
            color: "#8898aa",
            fontSize: 13,
            letterSpacing: 1.6,
            fontWeight: 600,
            textTransform: "uppercase",
          }}
        >
          {subtitle}
        </p>
      </div>

      <nav aria-label="Sidebar navigation">
        {items.map((item) => {
          const isActive = item.key === activeKey;
          const Icon = item.icon;

          return (
            <button
              type="button"
              key={item.key}
              onClick={() => onItemSelect(item.key)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 16,
                border: "none",
                borderRadius: isActive ? "0 14px 14px 0" : 12,
                padding: "14px 18px",
                marginBottom: 8,
                background: isActive ? "#ecf1f5" : "transparent",
                color: isActive ? "#0c5e8f" : "#6d7a8b",
                borderRight: isActive ? "8px solid #0c5e8f" : "8px solid transparent",
                fontSize: 21,
                textAlign: "left",
                cursor: "pointer",
                fontWeight: isActive ? 600 : 500,
              }}
            >
              {Icon ? <Icon size={26} /> : null}
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
