import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/routes/paths";

export default function Unauthorized() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#eef2f6" }}>
      <div style={{ textAlign: "center", padding: 24 }}>
        <h1 style={{ margin: 0, color: "#1d2b3b" }}>Unauthorized</h1>
        <p style={{ marginTop: 10, color: "#6d7a8b" }}>
          You don’t have permission to access this page.
        </p>
        <Link to={ROUTES.login} style={{ color: "#0c5e8f", fontWeight: 700 }}>
          Go to login
        </Link>
      </div>
    </div>
  );
}

