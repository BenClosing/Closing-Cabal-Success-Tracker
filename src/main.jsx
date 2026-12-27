import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#04080d",
      color: "#e6f1f5",
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      textAlign: "center",
      padding: "24px",
      boxSizing: "border-box",
    }}
  >
    <p style={{ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.5, margin: 0, maxWidth: "640px" }}>
      This site has been shutdown and is no longer in use
    </p>
  </div>
);
