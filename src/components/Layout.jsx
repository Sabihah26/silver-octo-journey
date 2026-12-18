// src/components/Layout.jsx
import React from "react";
import Navbar from "./Navbar";
import BackToTop from "./BackToTop";
import RouteMeta from "./RouteMeta";
import { Link, Outlet } from "react-router-dom";
import { isSupabaseConfigured } from "../supabase";

export default function Layout() {
  return (
    <>
      <RouteMeta />
      <Navbar />

      {!isSupabaseConfigured && (
        <div
          role="alert"
          style={{
            padding: "10px 16px",
            background: "#fff3cd",
            color: "#664d03",
            textAlign: "center",
          }}
        >
          Sign-in and premium features are unavailable: configure{" "}
          <code>REACT_APP_SUPABASE_ANON_KEY</code> in the hosting environment.
        </div>
      )}

      <main style={{ margin: 0, padding: 0 }}>
        <Outlet />
      </main>

      <footer style={footer}>
        <Link to="/terms" style={footerLink}>Terms</Link>
        <Link to="/privacy" style={footerLink}>Privacy</Link>
        <Link to="/refunds" style={footerLink}>Refunds</Link>
        <Link to="/contact" style={footerLink}>Contact</Link>
        <Link to="/sources" style={footerLink}>Sources</Link>
        <span style={{ opacity: 0.6 }}>© {new Date().getFullYear()} Arabic Dictionary</span>
      </footer>

      <BackToTop />
    </>
  );
}

const footer = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "8px 22px",
  padding: "22px 16px 28px",
  borderTop: "1px solid rgba(255,255,255,0.12)",
  fontSize: 14,
  color: "white",
};

const footerLink = { color: "#8cb9e5", textDecoration: "none" };
