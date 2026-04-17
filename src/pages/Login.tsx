import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "@/routes/paths";
import { setStoredUser } from "@/services/authStorage";

type Role = "student" | "admin" | "superadmin";

function roleHome(role: Role) {
  if (role === "student") return ROUTES.student.dashboard;
  if (role === "admin") return ROUTES.admin.dashboard;
  return ROUTES.superadmin.dashboard;
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: { pathname?: string } } | null;
  const from = state?.from?.pathname;

  const [role, setRole] = useState<Role>("student");
  const [id, setId] = useState("UGR/3030/15");

  const destination = useMemo(() => from ?? roleHome(role), [from, role]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#eef2f6",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 520,
          background: "#fff",
          border: "1px solid #e3e7ef",
          borderRadius: 16,
          padding: 24,
          boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
        }}
      >
        <h1 style={{ margin: 0, color: "#1d2b3b" }}>Login</h1>
        <p style={{ marginTop: 8, color: "#6d7a8b" }}>
          Demo login that writes the required user object into localStorage.
        </p>

        <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ color: "#1d2b3b", fontWeight: 600 }}>User ID</span>
            <input
              value={id}
              onChange={(e) => setId(e.target.value)}
              style={{
                height: 44,
                borderRadius: 10,
                border: "1px solid #d7deea",
                padding: "0 12px",
                fontSize: 16,
              }}
            />
          </label>

          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ color: "#1d2b3b", fontWeight: 600 }}>Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              style={{
                height: 44,
                borderRadius: 10,
                border: "1px solid #d7deea",
                padding: "0 12px",
                fontSize: 16,
              }}
            >
              <option value="student">student</option>
              <option value="admin">admin</option>
              <option value="superadmin">superadmin</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              setStoredUser({ id, role, token: "demo-token" });
              navigate(destination, { replace: true });
            }}
            style={{
              height: 46,
              borderRadius: 999,
              border: "none",
              background: "#0c5e8f",
              color: "#fff",
              fontWeight: 700,
              fontSize: 16,
              cursor: "pointer",
              marginTop: 6,
            }}
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}

