import React from "react";

export function App() {
  return (
    <main style={{
      fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, 'Helvetica Neue', Arial, 'Apple Color Emoji', 'Segoe UI Emoji'",
      display: "grid",
      placeItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
      color: "#e2e8f0"
    }}>
      <section style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 48, margin: 0 }}>Monorepo Web</h1>
        <p style={{ opacity: 0.8 }}>React + Vite + TypeScript</p>
        <a href="/" className="btn-primary" style={{
          display: "inline-block",
          marginTop: 24,
          textDecoration: "none"
        }}>Open App</a>
      </section>
    </main>
  );
}

