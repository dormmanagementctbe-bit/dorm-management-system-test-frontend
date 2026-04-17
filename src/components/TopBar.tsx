import React from "react";
import { FiBell } from "react-icons/fi";

export type TopBarProps = {
  logoSrc?: string;
  logoAlt?: string;
  userName: string;
  userId: string;
  notificationCount?: number;
  onNotificationsClick?: () => void;
  onLogout?: () => void;
  logoutLabel?: string;
  avatarSrc?: string;
};

const TopBar: React.FC<TopBarProps> = ({
  logoSrc,
  logoAlt = "Organization logo",
  userName,
  userId,
  notificationCount = 0,
  onNotificationsClick,
  onLogout,
  logoutLabel = "Log Out",
  avatarSrc,
}) => {
  return (
    <header
      style={{
        height: 88,
        background: "#f4f6fa",
        borderBottom: "1px solid #e3e7ef",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        boxSizing: "border-box",
      }}
    >
      <div>
        {logoSrc ? (
          <img src={logoSrc} alt={logoAlt} style={{ width: 54, height: 54, borderRadius: "50%" }} />
        ) : null}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <button
          type="button"
          onClick={onNotificationsClick}
          aria-label="Notifications"
          style={{
            border: "none",
            background: "transparent",
            position: "relative",
            cursor: "pointer",
            color: "#0c5e8f",
            display: "grid",
            placeItems: "center",
          }}
        >
          <FiBell size={24} />
          {notificationCount > 0 ? (
            <span
              style={{
                position: "absolute",
                top: -5,
                right: -5,
                minWidth: 16,
                height: 16,
                borderRadius: 8,
                fontSize: 10,
                background: "#d83a3a",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                padding: "0 4px",
                fontWeight: 600,
              }}
            >
              {notificationCount}
            </span>
          ) : null}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {avatarSrc ? (
            <img src={avatarSrc} alt={userName} style={{ width: 46, height: 46, borderRadius: "50%" }} />
          ) : (
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                background: "#d7e7f7",
                color: "#0c5e8f",
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
              }}
            >
              {userName.slice(0, 1).toUpperCase()}
            </div>
          )}

          <div style={{ lineHeight: 1.2 }}>
            <div style={{ color: "#1d2b3b", fontSize: 22, fontWeight: 600 }}>{userName}</div>
            <div style={{ color: "#6d7a8b", fontSize: 16 }}>Student ID: {userId}</div>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          style={{
            border: "none",
            borderRadius: 999,
            background: "#0c5e8f",
            color: "#fff",
            padding: "12px 26px",
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {logoutLabel}
        </button>
      </div>
    </header>
  );
};

export default TopBar;
