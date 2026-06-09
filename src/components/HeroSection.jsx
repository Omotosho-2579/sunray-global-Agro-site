"use client";

import { useEffect, useRef, Component } from "react";
import Link from "next/link";

// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const TOKENS = {
  greenDeep:    "#1a3d2b",
  greenForest:  "#2d6a4f",
  greenMid:     "#40916c",
  greenLight:   "#74c69d",
  gold:         "#c9a84c",
  goldLight:    "#e8c97a",
  goldPale:     "#fdf3d7",
  white:        "#ffffff",
  textOnDark:   "rgba(255,255,255,0.88)",
  textMuted:    "rgba(255,255,255,0.55)",
};

// ─── Static Data (customise freely) ──────────────────────────────────────────
const STATS = [
  { number: 50,  suffix: "+",   label: "Countries Served"    },
  { number: 12,  suffix: "+",   label: "Product Lines"       },
  { number: 8,   suffix: "yrs", label: "Export Experience"   },
];

const FEATURED_PRODUCTS = [
  { icon: "🌱", name: "Sesame Seeds",  status: "In Stock" },
  { icon: "🥜", name: "Cashew Nuts",   status: "In Stock" },
  { icon: "🍫", name: "Cocoa Beans",   status: "In Stock" },
  { icon: "🌴", name: "Palm Kernel",   status: "In Stock" },
];

const TRUST_ITEMS = [
  { icon: "✓", label: "NAFDAC Certified"        },
  { icon: "🌿", label: "Phytosanitary Approved" },
  { icon: "📦", label: "FOB & CIF Available"    },
  { icon: "🚢", label: "Sea & Air Freight"      },
];

// ─── useCountUp Hook ─────────────────────────────────────────────────────────
function useCountUp(target, suffix = "", duration = 1800, enabled = true) {
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled || !ref.current) return;

    let start = 0;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        if (ref.current) ref.current.textContent = target + suffix;
        clearInterval(timer);
      } else {
        if (ref.current) ref.current.textContent = Math.floor(start) + suffix;
      }
    }, step);

    return () => clearInterval(timer);
  }, [target, suffix, duration, enabled]);

  return ref;
}

// ─── StatItem Component ───────────────────────────────────────────────────────
function StatItem({ number, suffix, label, animate }) {
  const ref = useCountUp(number, suffix, 1800, animate);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
      <span
        ref={ref}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "2rem",
          fontWeight: 700,
          color: TOKENS.goldLight,
          lineHeight: 1,
        }}
      >
        0{suffix}
      </span>
      <span
        style={{
          fontSize: "0.72rem",
          fontWeight: 500,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: TOKENS.textMuted,
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Floating Particles ───────────────────────────────────────────────────────
// Fixed values — no Math.random() — prevents Next.js hydration mismatch error
const PARTICLES = [
  { id:0,  left:"72.1%",  size:4.5, color:"#c9a84c", dur:"6.2s",  delay:"2.3s"  },
  { id:1,  left:"40.8%",  size:7.9, color:"#e8c97a", dur:"9.9s",  delay:"5.9s"  },
  { id:2,  left:"13.2%",  size:7.7, color:"#40916c", dur:"10.1s", delay:"7.3s"  },
  { id:3,  left:"29.1%",  size:6.0, color:"#c9a84c", dur:"6.7s",  delay:"5.8s"  },
  { id:4,  left:"44.3%",  size:4.8, color:"#e8c97a", dur:"11.0s", delay:"7.6s"  },
  { id:5,  left:"88.2%",  size:3.1, color:"#e8c97a", dur:"9.0s",  delay:"1.7s"  },
  { id:6,  left:"77.7%",  size:3.2, color:"#c9a84c", dur:"9.7s",  delay:"2.8s"  },
  { id:7,  left:"34.1%",  size:4.5, color:"#40916c", dur:"10.8s", delay:"1.5s"  },
  { id:8,  left:"30.8%",  size:6.6, color:"#c9a84c", dur:"7.1s",  delay:"8.0s"  },
  { id:9,  left:"65.5%",  size:4.6, color:"#74c69d", dur:"16.0s", delay:"3.2s"  },
  { id:10, left:"54.3%",  size:3.8, color:"#40916c", dur:"14.9s", delay:"7.4s"  },
  { id:11, left:"18.7%",  size:5.8, color:"#40916c", dur:"14.9s", delay:"7.8s"  },
  { id:12, left:"76.1%",  size:5.6, color:"#c9a84c", dur:"7.0s",  delay:"6.2s"  },
  { id:13, left:"15.3%",  size:5.8, color:"#74c69d", dur:"13.3s", delay:"3.0s"  },
  { id:14, left:"79.5%",  size:4.0, color:"#40916c", dur:"14.4s", delay:"0.2s"  },
  { id:15, left:"27.0%",  size:4.4, color:"#e8c97a", dur:"15.1s", delay:"6.3s"  },
  { id:16, left:"76.5%",  size:5.7, color:"#c9a84c", dur:"15.6s", delay:"6.2s"  },
  { id:17, left:"45.1%",  size:3.7, color:"#c9a84c", dur:"6.5s",  delay:"4.1s"  },
];

function Particles() {
  const particles = PARTICLES;

  return (
    <>
      <style>{`
        @keyframes float-up {
          0%   { opacity: 0;   transform: translateY(0)      rotate(0deg); }
          10%  { opacity: 0.6; }
          80%  { opacity: 0.3; }
          100% { opacity: 0;   transform: translateY(-120vh) rotate(360deg); }
        }
      `}</style>
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}
      >
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              bottom: "-5%",
              left: p.left,
              width:  p.size + "px",
              height: p.size + "px",
              borderRadius: "50%",
              background: p.color,
              animation: `float-up ${p.dur} ${p.delay} infinite ease-in-out`,
            }}
          />
        ))}
      </div>
    </>
  );
}

// ─── Decorative SVG Rings ─────────────────────────────────────────────────────
function DecorativeRings() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: "50%",
        right: "-120px",
        transform: "translateY(-50%)",
        width: "600px",
        height: "600px",
        zIndex: 1,
        pointerEvents: "none",
        opacity: 0.18,
      }}
    >
      <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
        {[250, 200, 150, 100].map((r) => (
          <circle
            key={r}
            cx="300" cy="300" r={r}
            stroke={`rgba(201,168,76,${0.3 - r / 1200})`}
            strokeWidth="1"
          />
        ))}
        <line x1="50"  y1="300" x2="550" y2="300" stroke="rgba(201,168,76,0.1)" strokeWidth="1" />
        <line x1="300" y1="50"  x2="300" y2="550" stroke="rgba(201,168,76,0.1)" strokeWidth="1" />
        <path d="M300 80 L520 300 L300 520 L80 300 Z" stroke="rgba(64,145,108,0.2)" strokeWidth="1" />
      </svg>
    </div>
  );
}

// ─── Hero Card ────────────────────────────────────────────────────────────────
function HeroCard() {
  return (
    <div style={{ position: "relative", zIndex: 2 }}>
      {/* Certified badge — top right */}
      <div
        role="img"
        aria-label="Export Certified"
        style={{
          position: "absolute",
          top: "-20px",
          right: "-30px",
          zIndex: 3,
          background: `linear-gradient(135deg, ${TOKENS.gold}, ${TOKENS.goldLight})`,
          color: TOKENS.greenDeep,
          borderRadius: "14px",
          padding: "12px 16px",
          boxShadow: "0 8px 24px rgba(201,168,76,0.45)",
          textAlign: "center",
          animation: "bob 3s ease-in-out infinite",
        }}
      >
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.6rem", fontWeight: 700, display: "block", lineHeight: 1 }}>✓</span>
        <span style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Certified</span>
      </div>

      {/* Main card */}
      <div
        style={{
          width: "300px",
          borderRadius: "20px",
          background: "linear-gradient(145deg, rgba(64,145,108,0.25), rgba(26,61,43,0.6))",
          border: "1px solid rgba(201,168,76,0.25)",
          backdropFilter: "blur(12px)",
          padding: "2rem",
          boxShadow: "0 25px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        {/* Card header tag */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 12px",
            borderRadius: "20px",
            background: "rgba(201,168,76,0.15)",
            border: "1px solid rgba(201,168,76,0.3)",
            fontSize: "0.68rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: TOKENS.goldLight,
            marginBottom: "1.2rem",
          }}
        >
          🌾 Export-Ready Products
        </div>

        {/* Product list */}
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "1.5rem" }}>
          {FEATURED_PRODUCTS.map((product) => (
            <li
              key={product.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 14px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", fontWeight: 500, color: TOKENS.white }}>
                <span>{product.icon}</span>
                {product.name}
              </span>
              <span style={{
                fontSize: "0.65rem",
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: "12px",
                background: "rgba(116,198,157,0.18)",
                color: TOKENS.greenLight,
                letterSpacing: "0.06em",
              }}>
                {product.status}
              </span>
            </li>
          ))}
        </ul>

        {/* Card footer */}
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <span style={{ fontSize: "0.72rem", color: TOKENS.textMuted, letterSpacing: "0.06em" }}>Min. Order</span>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", fontWeight: 700, color: TOKENS.goldLight }}>
            5 Metric Tons
          </span>
        </div>
      </div>

      {/* Countries badge — bottom left */}
      <div
        aria-label="Ships to 50+ countries"
        style={{
          position: "absolute",
          bottom: "-20px",
          left: "-30px",
          zIndex: 3,
          background: "rgba(26,61,43,0.95)",
          border: "1px solid rgba(201,168,76,0.3)",
          borderRadius: "14px",
          padding: "12px 16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          animation: "bob 3.5s 1s ease-in-out infinite",
        }}
      >
        <span style={{ fontSize: "1.2rem", letterSpacing: "2px" }}>🇬🇧🇩🇪🇦🇪🇨🇳</span>
        <div style={{ fontSize: "0.68rem", fontWeight: 500, color: TOKENS.textOnDark, lineHeight: 1.3 }}>
          <strong style={{ color: TOKENS.goldLight, fontWeight: 700 }}>50+ Countries</strong>
          <br />Worldwide Delivery
        </div>
      </div>
    </div>
  );
}

// ─── HeroSection Inner ────────────────────────────────────────────────────────
function HeroSectionInner() {
  const heroRef   = useRef(null);
  const animRef   = useRef(false);

  // Trigger stat counters when section enters viewport
  useEffect(() => {
    if (!heroRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animRef.current) {
            animRef.current = true;
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ── Global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

        :root {
          --green-deep:  #1a3d2b;
          --gold:        #c9a84c;
          --gold-light:  #e8c97a;
        }

        @keyframes bob {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(-8px); }
        }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0);    }
        }

        @keyframes fade-left {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0);    }
        }

        @keyframes pulse-dot {
          0%, 100% { box-shadow: 0 0 4px var(--gold); }
          50%       { box-shadow: 0 0 14px var(--gold-light); }
        }

        .hero-headline-em {
          font-style: italic;
          color: ${TOKENS.goldLight};
          position: relative;
        }

        .hero-headline-em::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, ${TOKENS.gold}, transparent);
          border-radius: 2px;
        }

        .hero-btn-primary:hover  { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(201,168,76,0.5) !important; }
        .hero-btn-secondary:hover { transform: translateY(-2px); border-color: rgba(255,255,255,0.6) !important; background: rgba(255,255,255,0.06) !important; }

        .hero-cta-arrow { transition: transform 0.25s; }
        .hero-btn-primary:hover .hero-cta-arrow { transform: translateX(4px); }

        @media (max-width: 900px) {
          .hero-right-col { display: none !important; }
          .hero-body-grid { grid-template-columns: 1fr !important; text-align: center; }
          .hero-stats-row { justify-content: center !important; }
          .hero-actions-row { justify-content: center !important; }
          .hero-subtext-p { margin-left: auto !important; margin-right: auto !important; }
        }

        @media (max-width: 480px) {
          .hero-stats-row { gap: 1.2rem !important; }
          .hero-btn-primary, .hero-btn-secondary { width: 100%; justify-content: center !important; }
        }
      `}</style>

      {/* ── Hero Section ── */}
      <section
        ref={heroRef}
        aria-label="Welcome to AgroExport Nigeria"
        role="region"
        style={{
          position: "relative",
          paddingTop: "72px",          // offset for fixed navbar
          minHeight: "100svh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          background: TOKENS.greenDeep,
          fontFamily: "'Outfit', sans-serif",
        }}
      >
        {/* Background layers */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: `
              radial-gradient(ellipse 70% 60% at 10% 20%, rgba(64,145,108,0.35) 0%, transparent 60%),
              radial-gradient(ellipse 50% 50% at 85% 75%, rgba(201,168,76,0.12) 0%, transparent 55%),
              radial-gradient(ellipse 80% 90% at 50% 50%, #1a3d2b 30%, #0d1e14 100%)
            `,
            zIndex: 0,
          }}
        />

        {/* Diagonal gold stripe */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-10%",
            right: "-5%",
            width: "55%",
            height: "130%",
            background: "linear-gradient(160deg, rgba(201,168,76,0.04) 0%, rgba(201,168,76,0.10) 40%, rgba(64,145,108,0.06) 70%, transparent 100%)",
            clipPath: "polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        {/* Grain overlay */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            opacity: 0.025,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: "180px 180px",
            pointerEvents: "none",
          }}
        />

        <Particles />
        <DecorativeRings />

        {/* ── Hero Body ── */}
        <div
          className="hero-body-grid"
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            alignItems: "center",
            padding: "clamp(3rem, 8vh, 6rem) clamp(1.5rem, 6vw, 5rem)",
          }}
        >
          {/* LEFT — Text */}
          <div style={{ maxWidth: "600px" }}>

            {/* Eyebrow */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "6px 16px",
                borderRadius: "30px",
                border: "1px solid rgba(201,168,76,0.4)",
                background: "rgba(201,168,76,0.08)",
                marginBottom: "1.8rem",
                animation: "fade-up 0.7s 0.1s both",
              }}
            >
              <span
                style={{
                  width: "7px", height: "7px",
                  borderRadius: "50%",
                  background: TOKENS.gold,
                  animation: "pulse-dot 2s infinite",
                  boxShadow: `0 0 8px ${TOKENS.gold}`,
                }}
              />
              <span style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: TOKENS.goldLight }}>
                Premium Nigerian Agro-Exports
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                fontWeight: 700,
                lineHeight: 1.08,
                color: TOKENS.white,
                marginBottom: "1.5rem",
                animation: "fade-up 0.8s 0.25s both",
              }}
            >
              From Nigeria&apos;s<br />
              Fertile Soil to<br />
              <em className="hero-headline-em">Your World</em>
            </h1>

            {/* Subtext */}
            <p
              className="hero-subtext-p"
              style={{
                fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                fontWeight: 400,
                lineHeight: 1.75,
                color: TOKENS.textOnDark,
                maxWidth: "480px",
                marginBottom: "2.5rem",
                animation: "fade-up 0.8s 0.4s both",
              }}
            >
              We connect global buyers with premium, certified agro-products
              sourced directly from Nigeria&apos;s finest farms — sesame seeds,
              cashew nuts, cocoa, and more. Export-ready, NAFDAC-certified,
              and delivered worldwide.
            </p>

            {/* Stats */}
            <div
              className="hero-stats-row"
              style={{ display: "flex", gap: "2.5rem", marginBottom: "2.8rem", animation: "fade-up 0.8s 0.55s both" }}
            >
              {STATS.map((stat, i) => (
                <div key={stat.label} style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
                  <StatItem {...stat} animate={true} />
                  {i < STATS.length - 1 && (
                    <div style={{ width: "1px", background: "rgba(201,168,76,0.25)", alignSelf: "stretch" }} />
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div
              className="hero-actions-row"
              style={{ display: "flex", flexWrap: "wrap", gap: "1rem", animation: "fade-up 0.8s 0.7s both" }}
            >
              <a
                href="/products"
                className="hero-btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "15px 30px",
                  borderRadius: "8px",
                  background: `linear-gradient(135deg, ${TOKENS.gold}, ${TOKENS.goldLight})`,
                  color: TOKENS.greenDeep,
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(201,168,76,0.35)",
                  transition: "all 0.25s ease",
                  border: "none",
                }}
              >
                View Our Products
                <svg className="hero-cta-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <a
                href="/contact"
                className="hero-btn-secondary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "15px 30px",
                  borderRadius: "8px",
                  border: "1.5px solid rgba(255,255,255,0.25)",
                  color: TOKENS.white,
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                  background: "transparent",
                }}
              >
                Request a Quote
              </a>
            </div>
          </div>

          {/* RIGHT — Visual Card */}
          <div
            className="hero-right-col"
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              animation: "fade-left 0.9s 0.5s both",
            }}
          >
            <HeroCard />
          </div>
        </div>

        {/* ── Trust Strip ── */}
        <div
          role="list"
          aria-label="Trust indicators"
          style={{
            position: "relative",
            zIndex: 5,
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            padding: "1.4rem clamp(1.5rem, 6vw, 5rem)",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.02)",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: TOKENS.textMuted, whiteSpace: "nowrap" }}>
            Trusted by
          </span>
          <div style={{ width: "1px", height: "20px", background: "rgba(255,255,255,0.12)" }} aria-hidden="true" />
          <div style={{ display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.label}
                role="listitem"
                style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "0.8rem", fontWeight: 500, color: TOKENS.textOnDark }}
              >
                <div style={{
                  width: "28px", height: "28px",
                  borderRadius: "50%",
                  background: "rgba(201,168,76,0.12)",
                  border: "1px solid rgba(201,168,76,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.85rem",
                }}>
                  {item.icon}
                </div>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ─── Error Boundary ───────────────────────────────────────────────────────────
class HeroErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("[HeroSection Error]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: "100svh",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: "1rem", textAlign: "center",
          padding: "2rem",
          background: "#1a3d2b",
          fontFamily: "'Outfit', sans-serif",
        }}>
          <span style={{ fontSize: "2.5rem" }}>🌿</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "#e8c97a" }}>
            Something went wrong
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", maxWidth: "360px" }}>
            We could not load this section. Please refresh the page or contact us directly.
          </p>
          <Link href="/" style={{
            padding: "10px 24px", borderRadius: "8px",
            background: "#c9a84c", color: "#1a3d2b",
            fontWeight: 700, textDecoration: "none", marginTop: "0.5rem",
            display: "inline-block",
          }}>
            Reload Page
          </Link>
        </div>
      );
    }
    return this.props.children;
  }
}

// ─── Default Export ───────────────────────────────────────────────────────────
export default function HeroSection() {
  return (
    <HeroErrorBoundary>
      <HeroSectionInner />
    </HeroErrorBoundary>
  );
}