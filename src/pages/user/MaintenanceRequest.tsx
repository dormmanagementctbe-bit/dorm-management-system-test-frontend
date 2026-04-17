import React from "react";

export default function MaintenanceRequest() {
  const categories = [
    "Water line",
    "Electrical",
    "Building/Fence",
    "Woodwork",
    "Office equipment",
    "Vehicle",
    "Computer/Printer",
    "Network",
    "Telephone",
    "Camera",
    "Generator",
    "Others",
  ];

  const sectionCard: React.CSSProperties = {
    background: "#ffffff",
    borderRadius: 16,
    border: "1px solid #e7edf3",
    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.03)",
    padding: 20,
  };

  const inputStyle: React.CSSProperties = {
    border: "none",
    outline: "none",
    borderRadius: 999,
    background: "#edf2f6",
    padding: "13px 16px",
    color: "#1f3650",
    fontSize: 14,
    width: "100%",
    boxSizing: "border-box",
  };

  return (
    <div style={{ maxWidth: 1220, margin: "0 auto", color: "#0f2743" }}>
      <div style={{ marginBottom: 22 }}>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            letterSpacing: 2.2,
            fontWeight: 700,
            color: "#4b5f7a",
            textTransform: "uppercase",
          }}
        >
          Residential Services
        </p>
        <h1 style={{ margin: "8px 0 10px", fontSize: 48, lineHeight: 1.12, color: "#0e2239" }}>
          Maintenance Request
        </h1>
        <p style={{ margin: 0, color: "#60758f", fontSize: 20 }}>
          Please fill out the detailed request form for institutional maintenance services.
        </p>
      </div>

      <div style={{ display: "grid", gap: 18 }}>
        <section style={sectionCard}>
          <h3 style={{ margin: "2px 0 16px", fontSize: 30 }}>Identity Verification</h3>
          <div style={{ borderTop: "1px solid #e7edf3", paddingTop: 14 }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: 700, color: "#223a56" }}>
                Date Request
              </label>
              <input type="text" placeholder="mm/dd/yyyy" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: 700, color: "#223a56" }}>
                Requester
              </label>
              <input
                type="text"
                placeholder="Enter requesting department or individual name"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: 700, color: "#223a56" }}>
                Item Type
              </label>
              <input type="text" placeholder="Enter type of damaged item" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: 700, color: "#223a56" }}>
                Item ID
              </label>
              <input type="text" placeholder="Enter item ID number" style={inputStyle} />
            </div>
          </div>
        </section>

        <section style={sectionCard}>
          <h3 style={{ margin: "2px 0 16px", fontSize: 30 }}>Maintenance Category</h3>
          <div style={{ borderTop: "1px solid #e7edf3", paddingTop: 16 }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {categories.map((category) => (
              <label
                key={category}
                style={{
                  borderRadius: 999,
                  background: "#edf2f6",
                  padding: "11px 14px",
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  cursor: "pointer",
                  color: "#223a56",
                  fontWeight: 600,
                }}
              >
                <input type="radio" name="maintenanceCategory" style={{ margin: 0 }} />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </section>

        <section style={sectionCard}>
          <h3 style={{ margin: "2px 0 16px", fontSize: 30 }}>Problem Description</h3>
          <div style={{ borderTop: "1px solid #e7edf3", paddingTop: 14 }} />
          <label style={{ display: "block", marginBottom: 8, fontWeight: 700, color: "#223a56" }}>
            Detailed Description
          </label>
          <textarea
            placeholder="Provide a detailed description of the damaged item or problem..."
            style={{
              width: "100%",
              boxSizing: "border-box",
              border: "none",
              outline: "none",
              borderRadius: 14,
              background: "#edf2f6",
              minHeight: 130,
              padding: 16,
              color: "#1f3650",
              fontSize: 14,
              resize: "vertical",
            }}
          />
        </section>

        <section
          style={{
            background: "#f8fafc",
            borderRadius: 12,
            border: "1px dashed #d5dde7",
            minHeight: 110,
            display: "grid",
            placeItems: "center",
            textAlign: "center",
          }}
        >
          <div>
            <p style={{ margin: "0 0 6px", color: "#1f3650", fontWeight: 700 }}>
              Upload supporting photos or videos (Optional)
            </p>
            <p style={{ margin: 0, color: "#8ca0b6", fontSize: 12 }}>JPG, PNG up to 10MB</p>
          </div>
        </section>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 8 }}>
          <button
            type="button"
            style={{
              border: "none",
              borderRadius: 999,
              background: "#0f64a8",
              color: "#ffffff",
              padding: "13px 24px",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Submit Maintenance Request
          </button>
          <button
            type="button"
            style={{
              border: "none",
              borderRadius: 999,
              background: "#e8edf2",
              color: "#3f536c",
              padding: "13px 24px",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
