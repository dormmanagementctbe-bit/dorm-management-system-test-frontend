import React from "react";

export default function UserDashboard() {
  const timelineSteps = [
    { label: "Submitted", completed: true, current: false },
    { label: "Under Review", completed: true, current: false },
    { label: "In Progress", completed: false, current: true },
    { label: "Resolved", completed: false, current: false },
  ];

  const historyItems = [
    {
      id: "ID: 89120",
      status: "Resolved",
      statusColor: "#22c55e",
      title: "Dorm Room Leak",
      location: "West Wing, B-204",
      date: "Oct 12, 2023",
      category: "Plumbing",
    },
    {
      id: "ID: 89045",
      status: "In Progress",
      statusColor: "#0f64a8",
      title: "Lab Lighting",
      location: "Science Block, L-12",
      date: "Oct 22, 2023",
      category: "Electrical",
    },
    {
      id: "ID: 88931",
      status: "Under Review",
      statusColor: "#ef4444",
      title: "Keycard Access",
      location: "Main Library Entrance",
      date: "Oct 25, 2023",
      category: "Security",
    },
    {
      id: "ID: 88712",
      status: "Submitted",
      statusColor: "#cbd5e1",
      title: "Elevator Sound",
      location: "Admin Center, South Lift",
      date: "Oct 26, 2023",
      category: "Mechanics",
    },
  ];

  const cardStyle: React.CSSProperties = {
    background: "#ffffff",
    borderRadius: 16,
    border: "1px solid #e7edf3",
    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.03)",
  };

  return (
    <div style={{ maxWidth: 1220, margin: "0 auto", color: "#0f2743" }}>
      <div style={{ marginBottom: 24 }}>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            letterSpacing: 2.4,
            fontWeight: 700,
            color: "#4b5f7a",
            textTransform: "uppercase",
          }}
        >
          Facilities Management
        </p>
        <h1 style={{ margin: "8px 0 10px", fontSize: 48, lineHeight: 1.12, color: "#0c2748" }}>
          Maintenance Dashboard
        </h1>
        <p style={{ margin: 0, maxWidth: 520, color: "#5f7188", fontSize: 18 }}>
          Track the lifecycle of your facility requests from submission to final resolution.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2.2fr 1fr", gap: 24, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 24 }}>
          <section style={{ ...cardStyle, padding: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 22 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 28 }}>Active Request Status</h3>
                <p style={{ margin: "8px 0 0", color: "#6a7d94" }}>REQ-2024-0892 - HVAC Malfunction</p>
              </div>
              <span
                style={{
                  height: "fit-content",
                  borderRadius: 999,
                  padding: "8px 12px",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 0.7,
                  color: "#5f5ac9",
                  background: "#ebe9ff",
                  textTransform: "uppercase",
                }}
              >
                In Progress
              </span>
            </div>

            <div style={{ position: "relative", marginBottom: 30 }}>
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  right: 18,
                  top: 12,
                  height: 3,
                  borderRadius: 99,
                  background: "#d6dee7",
                }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {timelineSteps.map((step) => (
                  <div key={step.label} style={{ textAlign: "center", zIndex: 1 }}>
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontWeight: 700,
                        color: step.current ? "#ffffff" : "#0f2743",
                        border: step.current ? "3px solid #0f2743" : "2px solid #b8c3d0",
                        background: step.completed ? "#4ade80" : step.current ? "#0f2743" : "#ffffff",
                      }}
                    >
                      {step.completed ? "✓" : ""}
                    </span>
                    <p
                      style={{
                        margin: "12px 0 0",
                        fontSize: 14,
                        fontWeight: step.current ? 700 : 600,
                        color: "#1f3650",
                      }}
                    >
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                borderRadius: 12,
                border: "1px solid #d8e0ea",
                background: "#f5f8fb",
                padding: "16px 18px",
              }}
            >
              <p style={{ margin: 0, fontWeight: 700, color: "#1f3650" }}>Latest Update - Oct 24, 2023</p>
              <p style={{ margin: "8px 0 0", color: "#60758f", lineHeight: 1.5 }}>
                Technician assigned to inspect the compressor unit. Expected completion by tomorrow evening.
              </p>
            </div>
          </section>

          <section>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 32 }}>Recent History</h3>
              <button
                type="button"
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#0f64a8",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                View all archive →
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {historyItems.map((item) => (
                <article key={item.id} style={{ ...cardStyle, padding: "16px 18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#6c819a" }}>{item.id}</span>
                    <span
                      style={{
                        borderRadius: 999,
                        padding: "5px 10px",
                        color: item.status === "Submitted" ? "#526074" : "#ffffff",
                        background: item.statusColor,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>{item.title}</p>
                  <p style={{ margin: "10px 0 18px", color: "#627892" }}>📍 {item.location}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#60758f" }}>
                    <span>{item.date}</span>
                    <span style={{ color: "#1f3650", fontWeight: 700 }}>{item.category}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside style={{ display: "grid", gap: 24 }}>
          <button
            type="button"
            style={{
              justifySelf: "end",
              borderRadius: 999,
              border: "none",
              background: "#0f64a8",
              color: "#ffffff",
              padding: "13px 24px",
              fontSize: 18,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            + New Request
          </button>

          <section style={{ ...cardStyle, overflow: "hidden" }}>
            <div
              style={{
                height: 208,
                background: "linear-gradient(135deg, #355f8f 0%, #94b8d9 45%, #dcf0fb 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: 36,
                fontWeight: 700,
              }}
            >
              Campus Image
            </div>
            <div style={{ padding: "16px 18px 18px" }}>
              <h4 style={{ margin: 0, fontSize: 26 }}>Campus Block</h4>
              <p style={{ margin: "7px 0 14px", color: "#627892" }}>Real-time technician density across zones.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span
                  style={{
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "5px 9px",
                    color: "#2a3748",
                    background: "#e3e9f0",
                  }}
                >
                  Block A: Normal
                </span>
                <span
                  style={{
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "5px 9px",
                    color: "#ffffff",
                    background: "#22c55e",
                  }}
                >
                  Block B: Priority
                </span>
                <span
                  style={{
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "5px 9px",
                    color: "#2a3748",
                    background: "#e3e9f0",
                  }}
                >
                  Block C: Normal
                </span>
              </div>
            </div>
          </section>

          <section style={{ ...cardStyle, padding: "20px 18px" }}>
            <h4 style={{ margin: "0 0 8px", fontSize: 30 }}>Emergency Contact</h4>
            <p style={{ margin: 0, color: "#627892", lineHeight: 1.5 }}>
              For immediate safety issues or major flooding, please call the emergency hotline.
            </p>
            <div
              style={{
                marginTop: 16,
                borderRadius: 12,
                border: "1px solid #d7e0ea",
                background: "#f8fbfe",
                textAlign: "center",
                padding: "14px 12px",
                fontSize: 28,
                fontWeight: 800,
                color: "#0f2743",
              }}
            >
              (555) 0199-CAMPUS
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

