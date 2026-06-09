"use client";

import { useState, useRef, Component } from "react";

/* ═══════════════════ TOKENS ═══════════════════ */
const T = {
  gd: "#1a3d2b", gf: "#2d6a4f", gm: "#40916c", gl: "#74c69d",
  gold: "#c9a84c", gl2: "#e8c97a",
  w: "#ffffff", tb: "#2c4a38", tm: "#6b8f7a",
};

/* ═══════════════════ DATA ══════════════════════ */
const QUICK_LINKS = [
  { label: "Home",           href: "/" },
  { label: "Our Products",   href: "/products" },
  { label: "About Us",       href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact Us",     href: "/contact" },
  { label: "Request a Quote",href: "/contact" },
];

const PRODUCTS = [
  { label: "Sesame Seeds",    href: "/products?category=seeds" },
  { label: "Cashew Nuts",     href: "/products?category=nuts" },
  { label: "Cocoa Beans",     href: "/products?category=beans" },
  { label: "Palm Kernel Oil", href: "/products?category=oils" },
  { label: "Hibiscus Flower", href: "/products?category=spices" },
  { label: "Ginger",          href: "/products?category=spices" },
  { label: "Tiger Nuts",      href: "/products?category=nuts" },
  { label: "View All →",      href: "/products" },
];

const CERTS = [
  { icon: "🏛️", name: "NAFDAC Certified" },
  { icon: "🌿", name: "Phytosanitary Approved" },
  { icon: "📦", name: "ISO Packaging" },
  { icon: "⚖️", name: "SGS / BV Inspected" },
  { icon: "🛡️", name: "Cargo Insured" },
];

const CONTACT = [
  { icon: "📧", label: "Email",           content: <a href="mailto:exports@agroexportnigeria.com" style={{ color: T.gl2, textDecoration: "none" }}>exports@agroexportnigeria.com</a> },
  { icon: "📱", label: "WhatsApp / Phone", content: <a href="tel:+2348000000000" style={{ color: T.gl2, textDecoration: "none" }}>+234 800 000 0000</a> },
  { icon: "📍", label: "Office",           content: "Plot 12, Export Free Trade Zone, Lagos, Nigeria" },
  { icon: "🚢", label: "Port of Loading",  content: "Apapa Port & Tin Can Island, Lagos" },
];

/* ═══════════════════ CSS ═══════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');

@keyframes fp-pulse {
  0%,100% { opacity:1; box-shadow: 0 0 0 0 rgba(116,198,157,0.5); }
  50%      { opacity:0.7; box-shadow: 0 0 0 5px rgba(116,198,157,0); }
}
.footer-pulse-dot { animation: fp-pulse 2.4s ease-in-out infinite; }

.ftr-link { transition: all 0.2s; position: relative; }
.ftr-link:hover { color: #e8c97a !important; transform: translateX(4px) !important; }

.cert-bdg:hover { background: rgba(201,168,76,0.07) !important; border-color: rgba(201,168,76,0.2) !important; }

.soc-btn {
  transition: all 0.2s;
  color: rgba(255,255,255,0.6) !important;
}
.soc-btn:hover {
  background: rgba(201,168,76,0.12) !important;
  border-color: rgba(201,168,76,0.3) !important;
  color: #e8c97a !important;
  transform: translateY(-2px);
}

.nl-input:focus { background: rgba(255,255,255,0.12) !important; border-color: rgba(201,168,76,0.5) !important; }
.nl-sub-btn:hover:not(:disabled) { filter: brightness(1.12); transform: scale(1.02); }
.nl-sub-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none !important; }

.cp-link:hover { color: #ffffff !important; }

@media (max-width: 960px) {
  .ftr-grid { grid-template-columns: 1fr 1fr !important; }
  .ftr-brand { grid-column: 1 / -1 !important; }
}
@media (max-width: 600px) {
  .ftr-grid { grid-template-columns: 1fr !important; }
  .nl-inner { flex-direction: column !important; }
  .nl-form-side { max-width: 100% !important; width: 100% !important; }
  .ftr-bottom { flex-direction: column !important; align-items: flex-start !important; gap: 0.6rem !important; }
  .ftr-watermark { display: none !important; }
}
`;

/* ═══════════════════ COLUMN TITLE ══════════════ */
const ColTitle = ({ children }) => (
  <div style={{
    fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 700,
    color: T.w, letterSpacing: "0.04em", marginBottom: "1.2rem",
    display: "flex", alignItems: "center", gap: "8px",
  }}>
    {children}
    <span style={{ flex: 1, height: "1px", background: "linear-gradient(90deg,rgba(201,168,76,0.4),transparent)" }}/>
  </div>
);

/* ═══════════════════ NAV COLUMN ════════════════ */
const NavCol = ({ title, links, ariaLabel }) => (
  <nav aria-label={ariaLabel}>
    <ColTitle>{title}</ColTitle>
    <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
      {links.map(l => (
        <li key={l.label}>
          <a href={l.href} className="ftr-link" style={{
            fontSize: "0.85rem", color: "rgba(255,255,255,0.6)",
            textDecoration: "none", display: "inline-block",
          }}>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

/* ═══════════════════ NEWSLETTER ════════════════ */
function Newsletter() {
  const [email, setEmail]     = useState("");
  const [status, setStatus]   = useState("idle"); // idle | loading | success | error
  const [errMsg, setErrMsg]   = useState("");
  const inputRef              = useRef(null);

  const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function handleSubmit(e) {
    e.preventDefault();
    setErrMsg("");

    const val = email.trim();
    if (!val) { setErrMsg("Please enter your email address."); inputRef.current?.focus(); return; }
    if (!EMAIL_RX.test(val)) { setErrMsg("Please enter a valid email address."); inputRef.current?.focus(); return; }

    setStatus("loading");
    try {
      // ── Replace with your real newsletter API call ────────────────
      // e.g. await fetch('/api/newsletter', { method:'POST', body:JSON.stringify({email:val}), headers:{'Content-Type':'application/json'} })
      await new Promise(r => setTimeout(r, 1400));
      // ─────────────────────────────────────────────────────────────
      setStatus("success");
    } catch (err) {
      setStatus("idle");
      setErrMsg("Something went wrong. Please try again or email us directly.");
      console.error("[Newsletter Error]", err);
    }
  }

  return (
    <div className="nl-band" style={{
      background: `linear-gradient(135deg, ${T.gf} 0%, ${T.gd} 60%, #0d2618 100%)`,
      position: "relative", overflow: "hidden",
      padding: "clamp(2.5rem,6vh,4rem) clamp(1.5rem,6vw,5rem)",
    }} role="complementary" aria-label="Newsletter signup">

      {/* Diagonal grain */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "repeating-linear-gradient(-45deg,transparent,transparent 30px,rgba(201,168,76,0.04) 30px,rgba(201,168,76,0.04) 31px)",
      }}/>
      {/* Gold top border */}
      <div aria-hidden="true" style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg,transparent,${T.gold},${T.gl2},${T.gold},transparent)`,
      }}/>

      <div className="nl-inner" style={{
        position: "relative", zIndex: 1, display: "flex",
        alignItems: "center", justifyContent: "space-between",
        gap: "2rem", flexWrap: "wrap", maxWidth: "1200px", margin: "0 auto",
      }}>

        {/* Text */}
        <div style={{ flex: 1, minWidth: "260px" }}>
          <div style={{
            fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em",
            textTransform: "uppercase", color: T.gold,
            display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.6rem",
          }}>
            <span style={{ width: "24px", height: "1px", background: T.gold }}/>
            Stay Connected
          </div>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 400, lineHeight: 1.1, color: T.w,
          }}>
            Trade Updates, <em style={{ fontStyle: "italic", color: T.gl2 }}>Straight<br/>to Your Inbox</em>
          </h2>
          <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.65)", marginTop: "0.5rem" }}>
            New products, market prices &amp; export tips — no spam, ever.
          </p>
        </div>

        {/* Form */}
        <div className="nl-form-side" style={{ flex: 1, minWidth: "300px", maxWidth: "480px" }}>
          {status === "success" ? (
            <div role="status" aria-live="polite" style={{
              display: "flex", alignItems: "center", gap: "10px",
              background: "rgba(116,198,157,0.15)", border: "1px solid rgba(116,198,157,0.3)",
              borderRadius: "10px", padding: "12px 18px",
              color: T.gl, fontSize: "0.9rem", fontWeight: 500,
            }}>
              <span>✅</span>
              <span>Subscribed! You'll hear from us soon.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate aria-label="Newsletter subscription form">
              <div style={{ display: "flex", borderRadius: "10px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.25)" }}>
                <label htmlFor="nl-email" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0,0,0,0)" }}>
                  Email address
                </label>
                <input
                  ref={inputRef}
                  id="nl-email" type="email" name="email"
                  value={email} onChange={e => { setEmail(e.target.value); setErrMsg(""); }}
                  className="nl-input"
                  placeholder="your@email.com"
                  autoComplete="email" required
                  aria-required="true" aria-describedby="nl-err"
                  disabled={status === "loading"}
                  style={{
                    flex: 1, padding: "14px 18px",
                    background: "rgba(255,255,255,0.08)",
                    border: `1.5px solid ${errMsg ? "rgba(244,162,97,0.6)" : "rgba(255,255,255,0.12)"}`,
                    borderRight: "none", borderRadius: "10px 0 0 10px",
                    color: T.w, fontFamily: "'Outfit',sans-serif", fontSize: "0.9rem",
                    outline: "none", transition: "all 0.25s",
                  }}
                />
                <button
                  type="submit"
                  className="nl-sub-btn"
                  disabled={status === "loading"}
                  style={{
                    padding: "14px 22px", borderRadius: "0 10px 10px 0",
                    background: `linear-gradient(135deg,${T.gold},${T.gl2})`,
                    color: T.gd, fontFamily: "'Outfit',sans-serif",
                    fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.06em",
                    textTransform: "uppercase", border: "none", cursor: "pointer",
                    whiteSpace: "nowrap", transition: "all 0.25s",
                  }}
                >
                  {status === "loading" ? "Subscribing…" : "Subscribe"}
                </button>
              </div>

              {errMsg && (
                <div id="nl-err" role="alert" aria-live="polite" style={{
                  fontSize: "0.75rem", color: "#f4a261", marginTop: "5px",
                }}>
                  {errMsg}
                </div>
              )}

              <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", marginTop: "0.6rem" }}>
                We respect your privacy. Read our{" "}
                <a href="/privacy" style={{ color: T.gl2, textDecoration: "none" }}>Privacy Policy</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════ SOCIAL ICON ═══════════════ */
const SocialBtn = ({ href, label, children }) => (
  <a href={href} className="soc-btn" aria-label={label} role="listitem" style={{
    width: "36px", height: "36px", borderRadius: "9px",
    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
    display: "flex", alignItems: "center", justifyContent: "center",
    textDecoration: "none",
  }}>
    {children}
  </a>
);

/* ═══════════════════ FOOTER INNER ══════════════ */
function FooterInner() {
  return (
    <>
      <style>{CSS}</style>
      <div style={{ fontFamily: "'Outfit',sans-serif" }}>

        <Newsletter />

        <footer style={{ background: T.gd, position: "relative", overflow: "hidden" }} role="contentinfo">

          {/* Atmospheric glow */}
          <div aria-hidden="true" style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: `radial-gradient(ellipse 55% 60% at 0% 100%,rgba(64,145,108,0.18) 0%,transparent 55%),
                         radial-gradient(ellipse 40% 45% at 100% 0%,rgba(201,168,76,0.08) 0%,transparent 50%)`,
          }}/>

          {/* Watermark */}
          <div className="ftr-watermark" aria-hidden="true" style={{
            position: "absolute", bottom: "60px", right: "-1rem",
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "clamp(80px,12vw,160px)", fontWeight: 700, lineHeight: 1,
            color: "rgba(255,255,255,0.025)", pointerEvents: "none", userSelect: "none",
          }}>
            AGN
          </div>

          {/* Main grid */}
          <div className="ftr-grid" style={{
            position: "relative", zIndex: 1,
            display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.2fr",
            gap: "clamp(2rem,4vw,4rem)",
            maxWidth: "1200px", margin: "0 auto",
            padding: "clamp(3rem,7vh,5rem) clamp(1.5rem,6vw,5rem) clamp(2.5rem,5vh,4rem)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}>

            {/* ── BRAND ── */}
            <div className="ftr-brand">
              <a href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", marginBottom: "1.4rem" }} aria-label="AgroExport Nigeria home">
                <div style={{
                  width: "44px", height: "44px", borderRadius: "11px", flexShrink: 0,
                  background: `linear-gradient(135deg,${T.gold},${T.gl2})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.2rem", boxShadow: "0 3px 14px rgba(201,168,76,0.35)",
                }} aria-hidden="true">🌿</div>
                <div>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.2rem", fontWeight: 700, color: T.w, letterSpacing: "0.02em", display: "block" }}>AgroExport Nigeria</span>
                  <span style={{ fontSize: "0.62rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: T.gold }}>Premium Agro-Commodities</span>
                </div>
              </a>

              <p style={{ fontSize: "0.86rem", color: "rgba(255,255,255,0.58)", lineHeight: 1.78, marginBottom: "1.8rem" }}>
                Nigeria's most trusted agro-commodity exporter. Connecting vetted Nigerian farms to food businesses across 50+ countries — with full certifications, traceable sourcing, and dependable logistics.
              </p>

              {/* Contact pills */}
              <div role="list" aria-label="Contact information" style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {CONTACT.map(c => (
                  <div key={c.label} role="listitem" style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <div style={{
                      width: "30px", height: "30px", borderRadius: "8px", flexShrink: 0,
                      background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.8rem", marginTop: "1px",
                    }} aria-hidden="true">{c.icon}</div>
                    <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>
                      <span style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", display: "block", marginBottom: "1px" }}>{c.label}</span>
                      {c.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── QUICK LINKS ── */}
            <NavCol title="Quick Links" links={QUICK_LINKS} ariaLabel="Quick links" />

            {/* ── PRODUCTS ── */}
            <NavCol title="Products" links={PRODUCTS} ariaLabel="Product catalogue" />

            {/* ── CERTS + SOCIAL ── */}
            <div>
              <ColTitle>Certifications</ColTitle>
              <div role="list" aria-label="Our certifications" style={{ display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "1.4rem" }}>
                {CERTS.map(c => (
                  <div key={c.name} role="listitem" className="cert-bdg" style={{
                    display: "flex", alignItems: "center", gap: "10px",
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "8px", padding: "8px 12px", transition: "all 0.2s",
                  }}>
                    <span style={{ fontSize: "1rem", flexShrink: 0 }} aria-hidden="true">{c.icon}</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{c.name}</span>
                  </div>
                ))}
              </div>

              <ColTitle>Follow Us</ColTitle>
              <div role="list" aria-label="Social media links" style={{ display: "flex", gap: "0.6rem" }}>

                <SocialBtn href="#" label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                </SocialBtn>

                <SocialBtn href="#" label="Twitter / X">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </SocialBtn>

                <SocialBtn href="#" label="WhatsApp">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </SocialBtn>

                <SocialBtn href="#" label="Instagram">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </SocialBtn>

              </div>
            </div>
          </div>

          {/* ── BOTTOM BAR ── */}
          <div className="ftr-bottom" style={{
            position: "relative", zIndex: 1,
            maxWidth: "1200px", margin: "0 auto",
            padding: "1.4rem clamp(1.5rem,6vw,5rem)",
            display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap", gap: "1rem",
          }}>
            <div style={{ fontSize: "0.76rem", color: "rgba(255,255,255,0.38)", display: "flex", alignItems: "center", gap: "0.8rem", flexWrap: "wrap" }}>
              <span>© 2025 AgroExport Nigeria. All rights reserved.</span>
              <span aria-hidden="true" style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
              <a href="/privacy" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }} className="ftr-link">Privacy Policy</a>
              <span aria-hidden="true" style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
              <a href="/terms" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }} className="ftr-link">Terms of Service</a>
              <span aria-hidden="true" style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
              <a href="/sitemap" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }} className="ftr-link">Sitemap</a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.72rem", color: "rgba(255,255,255,0.3)" }}>
              <div className="footer-pulse-dot" aria-hidden="true" style={{
                width: "6px", height: "6px", borderRadius: "50%", background: T.gl,
              }}/>
              <span>Exporting from Lagos, Nigeria 🇳🇬</span>
            </div>
          </div>

        </footer>
      </div>
    </>
  );
}

/* ═══════════════════ ERROR BOUNDARY ════════════ */
class FooterErrorBoundary extends Component {
  constructor(p) { super(p); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(e, i) { console.error("[Footer Error]", e, i); }
  render() {
    if (this.state.hasError) return (
      <footer style={{
        background: T.gd, padding: "2rem", textAlign: "center",
        fontFamily: "'Outfit',sans-serif",
      }} role="contentinfo">
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>
          Footer failed to load. &nbsp;
          <a href="/contact" style={{ color: T.gl2, textDecoration: "none" }}>Contact us directly →</a>
        </p>
      </footer>
    );
    return this.props.children;
  }
}

/* ═══════════════════ EXPORT ════════════════════ */
export default function Footer() {
  return <FooterErrorBoundary><FooterInner /></FooterErrorBoundary>;
}