"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ─── Navigation Links Config ───────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

// ─── Custom Hook: Active Route Detection ───────────────────────────────────
function useActiveRoute() {
  const [activePath, setActivePath] = useState("/");

  useEffect(() => {
    setActivePath(window.location.pathname);

    const handleRouteChange = () => setActivePath(window.location.pathname);
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  return activePath;
}

// ─── Custom Hook: Scroll Detection ─────────────────────────────────────────
function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

// ─── NavLink Component ──────────────────────────────────────────────────────
function NavLink({ href, label, active, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      style={{
        position: "relative",
        display: "inline-block",
        padding: "6px 4px",
        fontSize: "0.9rem",
        fontWeight: active ? "700" : "500",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        color: active ? "var(--accent)" : "var(--text-primary)",
        textDecoration: "none",
        transition: "color 0.25s ease",
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.color = "var(--accent)";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.color = "var(--text-primary)";
      }}
    >
      {label}
      {/* Animated underline */}
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "2px",
          width: active ? "100%" : "0%",
          background: "var(--accent)",
          transition: "width 0.3s ease",
          borderRadius: "2px",
        }}
      />
    </a>
  );
}

// ─── Mobile Menu Overlay ────────────────────────────────────────────────────
function MobileMenu({ isOpen, links, activePath, onClose }) {
  const menuRef = useRef(null);

  // Trap focus & close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // prevent background scroll
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(4px)",
          zIndex: 998,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Drawer */}
      <nav
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100dvh",
          width: "min(300px, 85vw)",
          background: "var(--bg-drawer)",
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          padding: "5rem 2rem 2rem",
          gap: "0.5rem",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: "-8px 0 40px rgba(0,0,0,0.25)",
        }}
      >
        {/* Decorative top accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, var(--accent), var(--accent-light))",
          }}
        />

        <p
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            marginBottom: "1rem",
            fontWeight: "600",
          }}
        >
          Navigation
        </p>

        {links.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            aria-current={activePath === link.href ? "page" : undefined}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "14px 16px",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: activePath === link.href ? "700" : "500",
              color:
                activePath === link.href ? "var(--accent)" : "var(--text-primary)",
              textDecoration: "none",
              background:
                activePath === link.href
                  ? "var(--accent-bg)"
                  : "transparent",
              transition: "all 0.2s ease",
              animationDelay: `${i * 60}ms`,
            }}
            onMouseEnter={(e) => {
              if (activePath !== link.href) {
                e.currentTarget.style.background = "var(--hover-bg)";
                e.currentTarget.style.color = "var(--accent)";
              }
            }}
            onMouseLeave={(e) => {
              if (activePath !== link.href) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--text-primary)";
              }
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background:
                  activePath === link.href ? "var(--accent)" : "var(--text-muted)",
                flexShrink: 0,
              }}
            />
            {link.label}
          </a>
        ))}

        {/* CTA in mobile menu */}
        <div style={{ marginTop: "auto" }}>
          <a
            href="/contact"
            onClick={onClose}
            style={{
              display: "block",
              textAlign: "center",
              padding: "14px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: "#fff",
              fontWeight: "700",
              fontSize: "0.9rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              textDecoration: "none",
              boxShadow: "0 4px 15px var(--accent-shadow)",
            }}
          >
            Get a Quote
          </a>
        </div>
      </nav>
    </>
  );
}

// ─── Hamburger Button ───────────────────────────────────────────────────────
function HamburgerButton({ isOpen, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "5px",
        width: "40px",
        height: "40px",
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: "4px",
        borderRadius: "8px",
        transition: "background 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover-bg)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            display: "block",
            height: "2px",
            borderRadius: "2px",
            background: "var(--text-primary)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            transformOrigin: "center",
            width: i === 1 ? (isOpen ? "24px" : "16px") : "24px",
            transform: isOpen
              ? i === 0
                ? "translateY(7px) rotate(45deg)"
                : i === 2
                ? "translateY(-7px) rotate(-45deg)"
                : "scaleX(0)"
              : "none",
            opacity: i === 1 && isOpen ? 0 : 1,
          }}
        />
      ))}
    </button>
  );
}

// ─── Error Boundary (Class Component) ──────────────────────────────────────
import { Component } from "react";

class NavbarErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("[Navbar Error]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <header
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            background: "var(--bg-nav)",
            borderBottom: "1px solid var(--border)",
            padding: "1rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontWeight: "700", color: "var(--accent)" }}>
            AgroExport Nigeria
          </span>
          <nav style={{ display: "flex", gap: "1.5rem" }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: "var(--text-primary)",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </header>
      );
    }
    return this.props.children;
  }
}

// ─── Main Navbar Component ──────────────────────────────────────────────────
function NavbarInner() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const activePath = useActiveRoute();
  const scrolled = useScrolled();

  // Detect mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);

    const handler = (e) => {
      setIsMobile(e.matches);
      if (!e.matches) setMenuOpen(false); // close menu when resizing to desktop
    };

    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <>
      {/* ── CSS Variables & Global Styles ── */}
      <style>{`
        :root {
          --accent:        #2d7a3a;
          --accent-dark:   #1f5929;
          --accent-light:  #4caf50;
          --accent-bg:     rgba(45, 122, 58, 0.08);
          --accent-shadow: rgba(45, 122, 58, 0.3);
          --text-primary:  #1a1a2e;
          --text-muted:    #6b7280;
          --bg-nav:        rgba(255, 255, 255, 0.96);
          --bg-nav-scrolled: rgba(255, 255, 255, 0.99);
          --bg-drawer:     #ffffff;
          --border:        rgba(0, 0, 0, 0.08);
          --hover-bg:      rgba(0, 0, 0, 0.04);
        }

        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'DM Sans', sans-serif;
          color: var(--text-primary);
          padding-top: 72px; /* offset for fixed navbar */
        }

        .nav-link-hover:hover > span:last-child {
          width: 100% !important;
        }
      `}</style>

      <header
        role="banner"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: "72px",
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(1rem, 5vw, 3rem)",
          background: scrolled ? "var(--bg-nav-scrolled)" : "var(--bg-nav)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: scrolled
            ? "1px solid var(--border)"
            : "1px solid transparent",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        {/* ── Logo ── */}
        <Link
          href="/"
          aria-label="Sunray Global Agro Ltd — Home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          {/* Logo icon */}
          <div
            aria-hidden="true"
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, var(--accent), var(--accent-light))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.2rem",
              boxShadow: "0 2px 8px var(--accent-shadow)",
            }}
          >
            🌿
          </div>
          <div style={{ lineHeight: 1.1 }}>
            <span
              style={{
                display: "block",
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.1rem",
                fontWeight: "700",
                color: "var(--accent-dark)",
                letterSpacing: "0.01em",
              }}
            >
              Sunray Global Agro Ltd
            </span>
            <span
              style={{
                display: "block",
                fontSize: "0.65rem",
                fontWeight: "600",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
              }}
            >
              Nigeria
            </span>
          </div>
        </Link>

        {/* ── Spacer ── */}
        <div style={{ flex: 1 }} />

        {/* ── Desktop Nav Links ── */}
        {!isMobile && (
          <nav
            role="navigation"
            aria-label="Main navigation"
            style={{ display: "flex", alignItems: "center", gap: "2rem" }}
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={activePath === link.href}
              />
            ))}

            {/* CTA Button */}
            <a
              href="/contact"
              style={{
                padding: "9px 20px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                color: "#fff",
                fontWeight: "700",
                fontSize: "0.82rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                textDecoration: "none",
                boxShadow: "0 2px 10px var(--accent-shadow)",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 4px 16px var(--accent-shadow)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 10px var(--accent-shadow)";
              }}
            >
              Get a Quote
            </a>
          </nav>
        )}

        {/* ── Mobile Hamburger ── */}
        {isMobile && (
          <HamburgerButton
            isOpen={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          />
        )}
      </header>

      {/* ── Mobile Drawer ── */}
      {isMobile && (
        <MobileMenu
          isOpen={menuOpen}
          links={NAV_LINKS}
          activePath={activePath}
          onClose={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}

// ─── Exported Navbar (wrapped in Error Boundary) ────────────────────────────
export default function Navbar() {
  return (
    <NavbarErrorBoundary>
      <NavbarInner />
    </NavbarErrorBoundary>
  );
}