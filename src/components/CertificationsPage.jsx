"use client";

import { useState, useRef, useEffect, Component } from "react";

/* ═══════ TOKENS ═══════ */
const T = {
  gd:"#1a3d2b", gf:"#2d6a4f", gm:"#40916c", gl:"#74c69d", gp:"#e8f5ee",
  gold:"#c9a84c", gl2:"#e8c97a", gpa:"#fdf6e3",
  w:"#ffffff", ow:"#f7faf8", td:"#0f2318", tb:"#2c4a38", tm:"#6b8f7a",
  bdr:"rgba(45,106,79,0.15)",
  blue:"#1a2a4a", blue2:"#253d6b", bluet:"#a8c8ff",
};

/* ═══════ DATA ══════════ */
const STEPS = [
  { icon:"🌾", n:1, title:"Sourcing & Grading",         body:"Sunray Global Agro sources from vetted farms across 18 Nigerian states. Every batch is cleaned, graded and moisture-tested to specification." },
  { icon:"📋", n:2, title:"Independent Inspection",      body:"Pre-shipment inspection by SGS or Bureau Veritas. Certified weight, grade and lab analysis reports issued for every consignment." },
  { icon:"🚢", n:3, title:"Logistics & Certification",   body:"Chimert Concept & Logistics Ltd handles all freight, NAFDAC compliance, phytosanitary docs and port clearance at Apapa / Tin Can Island." },
  { icon:"✅", n:4, title:"Delivery & Document Pack",    body:"Full documentation — Bill of Lading, Certificate of Origin, Phytosanitary Certificate, Insurance Certificate — handed to buyer on shipment." },
];

const SUNRAY_ITEMS = [
  { icon:"🌾", label:"Handles", text:"Commodity sourcing from 18 Nigerian states" },
  { icon:"🔬", label:"Handles", text:"Quality control, grading & moisture testing" },
  { icon:"📄", label:"Handles", text:"Commercial invoice, packing list & buyer docs" },
  { icon:"💬", label:"Handles", text:"All buyer communication & order management" },
];

const CHIMERT_ITEMS = [
  { icon:"🏛️", label:"Certification", text:"NAFDAC compliance & regulatory documentation" },
  { icon:"🌿", label:"Certification", text:"Phytosanitary certificate issued per consignment" },
  { icon:"🚢", label:"Certification", text:"Licensed port operator — Apapa & Tin Can Island" },
  { icon:"🛡️", label:"Certification", text:"Cargo insurance — Institute Cargo Clauses (A)" },
];

const CERTS = [
  { icon:"🏛️", name:"NAFDAC Compliance",        by:"chimert", desc:"All edible commodities comply with NAFDAC standards. Full documentation provided per shipment." },
  { icon:"🌿", name:"Phytosanitary Certificate", by:"chimert", desc:"Issued by QADAN per consignment — confirms plant products are pest-free and safe for international movement." },
  { icon:"📦", name:"ISO-Grade Packaging",       by:"sunray",  desc:"Food-grade, moisture-resistant bags meeting international standards. Custom labelling available on request." },
  { icon:"⚖️", name:"Weight & Grade Certificate",by:"sunray",  desc:"Independent pre-shipment inspection by SGS or Bureau Veritas. Certified report issued per consignment." },
  { icon:"📜", name:"Certificate of Origin",     by:"chimert", desc:"Certified by the Nigerian Chamber of Commerce — confirms Nigerian provenance for customs in all markets." },
  { icon:"🛡️", name:"Cargo Insurance",           by:"chimert", desc:"Institute Cargo Clauses (A) — broadest marine cover — from Nigerian warehouse to destination port." },
  { icon:"🚢", name:"Bill of Lading",            by:"chimert", desc:"Original Bill of Lading from the shipping line, serving as proof of shipment and title document." },
  { icon:"🔬", name:"Lab Analysis Report",        by:"sunray",  desc:"Moisture content, foreign matter, free fatty acid and aflatoxin levels tested and documented on request." },
];

const TRUST = [
  { icon:"📋", title:"Complete Document Pack",   body:"Every shipment includes a full documentation set — no missing certificates, no customs delays at destination." },
  { icon:"🏛️", title:"Regulatory Compliance",   body:"NAFDAC, Phytosanitary and export regulations fully handled by our licensed logistics partner." },
  { icon:"🔍", title:"Independent Inspection",   body:"Third-party SGS or Bureau Veritas verification gives buyers unbiased, internationally recognised quality confirmation." },
  { icon:"🛡️", title:"Insured Every Mile",       body:"Full cargo insurance from Lagos warehouse to destination port under Institute Cargo Clauses (A)." },
];

const FAQS = [
  {
    q:"Who do I contract with — Sunray Global Agro or Chimert Logistics?",
    a:"You contract directly with Sunray Global Agro Ltd. All commercial agreements, invoices, payment terms and buyer communication go through Sunray. Chimert Concept and Logistics Ltd operates as our back-end logistics and compliance partner. You deal with one company only.",
  },
  {
    q:"Does using a logistics partner affect the validity of documents?",
    a:"Not at all. Chimert Concept and Logistics Ltd is a certified, licensed freight operator with active relationships with NAFDAC, QADAN and Nigerian port authorities. All certificates issued through them carry full legal validity and are accepted in destination markets globally.",
  },
  {
    q:"Can I see all shipping and compliance documents before I pay?",
    a:"Yes. For LC transactions, all documents are presented through your bank before payment is released. For TT transactions, we share pre-shipment inspection reports and draft copies before the balance is due. We are happy to provide a full document checklist upfront.",
  },
  {
    q:"Is cargo insurance included or do I need to arrange it separately?",
    a:"For CIF shipments, cargo insurance is fully covered by us through Chimert Logistics under Institute Cargo Clauses (A) — the broadest marine cover available. For FOB or EXW shipments, insurance is the buyer's responsibility from the point of handover, though we can assist with insurer recommendations.",
  },
  {
    q:"Will Sunray Global Agro eventually hold its own certifications?",
    a:"Yes — we are actively pursuing our own direct NAFDAC registration, freight licensing and insurance arrangements as we grow. Our partnership with Chimert Logistics is a deliberate, professional arrangement that ensures zero compliance gaps for buyers today, while we build our fully independent operational capacity.",
  },
];

/* ═══════ CSS ═══════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');

@keyframes fade-up { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
.cp-anim { opacity:0; animation:fade-up 0.7s ease both; animation-play-state:paused; }
.cp-vis  { animation-play-state:running!important; opacity:1; }

.cert-card-hover:hover { transform:translateY(-4px)!important; border-color:rgba(201,168,76,0.2)!important; box-shadow:0 12px 40px rgba(0,0,0,0.2)!important; }
.trust-card-hover:hover { box-shadow:0 8px 28px rgba(26,61,43,0.14)!important; transform:translateY(-3px)!important; }
.btn-p:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(26,61,43,0.35)!important; }
.btn-s:hover { background:${T.gd}!important; color:${T.w}!important; }
.faq-q-btn:hover { background:${T.gp}!important; }
.step-grid::before { content:''; position:absolute; top:32px; left:8%; right:8%; height:2px; background:linear-gradient(90deg,transparent,${T.gold},${T.gl2},${T.gold},transparent); z-index:0; pointer-events:none; }

@media(max-width:960px){
  .dual-grid { grid-template-columns:1fr!important; }
  .step-grid { grid-template-columns:1fr 1fr!important; gap:2rem!important; }
  .step-grid::before { display:none!important; }
  .trust-grid { grid-template-columns:1fr 1fr!important; }
  .partner-inner { flex-direction:column!important; }
}
@media(max-width:600px){
  .step-grid { grid-template-columns:1fr!important; }
  .trust-grid { grid-template-columns:1fr 1fr!important; }
}
@media(max-width:460px){ .trust-grid { grid-template-columns:1fr!important; } }
`;

/* ═══════ SCROLL REVEAL HOOK ═════════ */
function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    try {
      const els = ref.current.querySelectorAll(".cp-anim");
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("cp-vis"); io.unobserve(en.target); } });
      }, { threshold: 0.1 });
      els.forEach(el => io.observe(el));
      return () => io.disconnect();
    } catch (e) {
      ref.current?.querySelectorAll(".cp-anim").forEach(el => { el.style.opacity="1"; el.style.animation="none"; });
      console.error("[ScrollReveal]", e);
    }
  }, [ref]);
}

/* ═══════ SECTION LABEL ═══════════ */
const SecLabel = ({ children, center }) => (
  <div className="cp-anim" style={{ display:"inline-flex", alignItems:"center", gap:"10px", fontSize:"0.7rem", fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:T.gold, marginBottom:"0.9rem", ...(center ? { justifyContent:"center" } : {}) }}>
    <span style={{ width:"28px", height:"1.5px", background:T.gold }}/>
    {children}
    {center && <span style={{ width:"28px", height:"1.5px", background:T.gold }}/>}
  </div>
);

/* ═══════ FAQ ITEM ═════════════════ */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background:T.w, border:`1px solid ${T.bdr}`, borderRadius:"12px", overflow:"hidden" }}>
      <button
        className="faq-q-btn"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        style={{ width:"100%", background:"none", border:"none", padding:"1.2rem 1.5rem", display:"flex", justifyContent:"space-between", alignItems:"center", cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:"0.92rem", fontWeight:600, color:T.td, textAlign:"left", gap:"1rem", transition:"background .2s", ...(open ? { background:T.gp, color:T.gf } : {}) }}
      >
        {q}
        <span style={{ width:"22px", height:"22px", borderRadius:"50%", background:open ? T.gd : T.gp, border:`1px solid ${T.bdr}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"transform .3s, background .2s", transform:open ? "rotate(180deg)" : "none", fontSize:"0.7rem", color:open ? T.w : T.gm }} aria-hidden="true">▾</span>
      </button>
      <div style={{ maxHeight: open ? "220px" : "0", overflow:"hidden", transition:"max-height .35s ease" }}>
        <div style={{ padding:"0 1.5rem 1.2rem", fontSize:"0.87rem", color:T.tb, lineHeight:1.78 }}>{a}</div>
      </div>
    </div>
  );
}

/* ═══════ COMPANY CARD ════════════ */
function CompanyCard({ isSunray, items, delay }) {
  return (
    <div className="cp-anim" style={{ borderRadius:"20px", overflow:"hidden", border:`1px solid ${T.bdr}`, boxShadow:"0 8px 32px rgba(26,61,43,0.1)", animationDelay:delay }}>
      {/* Header */}
      <div style={{ background:isSunray ? `linear-gradient(135deg,${T.gd},${T.gf})` : `linear-gradient(135deg,${T.blue},${T.blue2})`, padding:"2rem", position:"relative", overflow:"hidden" }}>
        <div aria-hidden="true" style={{ position:"absolute", inset:0, background:isSunray ? "radial-gradient(ellipse 70% 70% at 20% 30%,rgba(64,145,108,0.4) 0%,transparent 60%)" : "radial-gradient(ellipse 70% 70% at 80% 30%,rgba(37,61,107,0.5) 0%,transparent 60%)" }}/>
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:"6px", padding:"4px 12px", borderRadius:"20px", fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"0.9rem", background:isSunray ? "rgba(201,168,76,0.15)" : "rgba(100,160,255,0.12)", border:`1px solid ${isSunray ? "rgba(201,168,76,0.3)" : "rgba(100,160,255,0.25)"}`, color:isSunray ? T.gl2 : T.bluet }}>
            {isSunray ? "🌿 Commodity Exporter" : "🚢 Certified Logistics Partner"}
          </div>
          <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.5rem", fontWeight:400, color:T.w, lineHeight:1.15, marginBottom:"0.3rem" }}>
            {isSunray ? "Sunray Global Agro Ltd" : <>Chimert Concept &<br/>Logistics Ltd</>}
          </div>
          <div style={{ fontSize:"0.78rem", color:"rgba(255,255,255,0.5)", letterSpacing:"0.04em" }}>
            {isSunray ? "Lagos, Nigeria · Agricultural Export" : "Lagos, Nigeria · Licensed Freight Operator"}
          </div>
        </div>
      </div>
      {/* Body */}
      <div style={{ background:T.w, padding:"1.8rem" }}>
        <p style={{ fontSize:"0.88rem", color:T.tb, lineHeight:1.75, marginBottom:"1.4rem", paddingBottom:"1.4rem", borderBottom:`1px solid ${T.bdr}` }}>
          {isSunray
            ? "Primary point of contact for all buyers. Sunray Global Agro handles sourcing, product quality, commercial documentation, payment terms and all customer-facing operations."
            : "Our certified logistics partner responsible for all freight, regulatory compliance, port operations and international shipping documentation. Their certifications cover every Sunray Global Agro shipment end-to-end."}
        </p>
        <div style={{ display:"flex", flexDirection:"column", gap:"0.7rem" }}>
          {items.map(item => (
            <div key={item.text} style={{ display:"flex", alignItems:"flex-start", gap:"10px" }}>
              <div style={{ width:"28px", height:"28px", borderRadius:"7px", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.85rem", marginTop:"1px", background:isSunray ? T.gp : "#eef4ff", border:`1px solid ${isSunray ? "rgba(64,145,108,0.2)" : "rgba(100,160,255,0.2)"}` }} aria-hidden="true">{item.icon}</div>
              <div style={{ fontSize:"0.83rem", color:T.tb, lineHeight:1.5 }}>
                <span style={{ fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", color:T.tm, display:"block", marginBottom:"1px" }}>{item.label}</span>
                {item.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════ PAGE INNER ════════════════ */
function CertificationsPageInner() {
  const pageRef = useRef(null);
  useReveal(pageRef);

  return (
    <>
      <style>{CSS}</style>
      <div ref={pageRef} style={{ fontFamily:"'Outfit',sans-serif", background:T.ow, color:T.td, overflowX:"hidden" }}>

        {/* HERO */}
        <section aria-labelledby="cert-hero-title" style={{ position:"relative", background:T.gd, overflow:"hidden", minHeight:"clamp(380px,55vh,560px)", display:"flex", alignItems:"center" }}>
          {[[600,200,160],[360,60,40]].map(([s,t,r],i)=>(
            <div key={i} aria-hidden="true" style={{ position:"absolute", width:s, height:s, borderRadius:"50%", border:`1px solid rgba(201,168,76,${i===0?0.08:0.05})`, top:-t, right:-r, pointerEvents:"none" }}/>
          ))}
          <div aria-hidden="true" style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 80% at 8% 60%,rgba(64,145,108,0.35) 0%,transparent 55%),radial-gradient(ellipse 45% 55% at 95% 10%,rgba(201,168,76,0.12) 0%,transparent 50%)" }}/>
          <div aria-hidden="true" style={{ position:"absolute", inset:0, opacity:0.035, backgroundImage:"repeating-linear-gradient(-55deg,transparent,transparent 40px,rgba(201,168,76,1) 40px,rgba(201,168,76,1) 41px)" }}/>

          <div style={{ position:"relative", zIndex:2, padding:"clamp(3rem,8vh,6rem) clamp(1.5rem,6vw,5rem)", maxWidth:"820px" }}>
            <nav aria-label="Breadcrumb" style={{ display:"flex", alignItems:"center", gap:"8px", fontSize:"0.72rem", fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.5)", marginBottom:"1.4rem" }}>
              <a href="/" style={{ color:T.gold, textDecoration:"none" }}>Home</a>
              <span aria-hidden="true" style={{ color:"rgba(255,255,255,0.3)" }}>›</span>
              <span aria-current="page">Certifications</span>
            </nav>
            <div className="cp-anim" style={{ display:"inline-flex", alignItems:"center", gap:"10px", fontSize:"0.7rem", fontWeight:600, letterSpacing:"0.16em", textTransform:"uppercase", color:T.gold, marginBottom:"1.2rem" }}>
              <span style={{ width:"32px", height:"1px", background:T.gold }}/>Compliance & Trust
            </div>
            <h1 id="cert-hero-title" className="cp-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2.4rem,5.5vw,4.5rem)", fontWeight:400, lineHeight:1.05, color:T.w, marginBottom:"1.4rem", animationDelay:"100ms" }}>
              Certified End-to-End,<br/><em style={{ fontStyle:"italic", color:T.gl2 }}>Every Single Shipment</em>
            </h1>
            <p className="cp-anim" style={{ fontSize:"clamp(0.92rem,1.5vw,1.05rem)", color:"rgba(255,255,255,0.7)", lineHeight:1.8, maxWidth:"600px", animationDelay:"200ms" }}>
              Sunray Global Agro Ltd operates with full international compliance through a strategic partnership with{" "}
              <strong style={{ color:"rgba(255,255,255,0.92)" }}>Chimert Concept and Logistics Ltd</strong> — a certified freight and logistics operator. Together, we deliver the complete documentation, inspection and clearance chain that global buyers require.
            </p>
            <div className="cp-anim" style={{ display:"flex", flexWrap:"wrap", gap:"0.7rem", marginTop:"2rem", animationDelay:"300ms" }}>
              {["NAFDAC Compliant","Phytosanitary Certified","Insured Cargo","SGS / BV Inspected"].map(p => (
                <div key={p} style={{ padding:"7px 16px", borderRadius:"30px", border:"1px solid rgba(201,168,76,0.3)", background:"rgba(201,168,76,0.07)", fontSize:"0.74rem", fontWeight:600, color:T.gl2, display:"flex", alignItems:"center", gap:"7px" }}>
                  <span style={{ width:"5px", height:"5px", borderRadius:"50%", background:T.gold, boxShadow:`0 0 6px ${T.gold}` }}/>
                  {p}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div aria-hidden="true" style={{ height:"4px", background:`linear-gradient(90deg,${T.gd},${T.gold},${T.gl2},${T.gold},${T.gd})` }}/>

        {/* HOW IT WORKS */}
        <section style={{ padding:"clamp(3rem,7vh,5.5rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="hiw-title">
          <div style={{ maxWidth:"1100px", margin:"0 auto", textAlign:"center" }}>
            <SecLabel center>Our Process</SecLabel>
            <h2 id="hiw-title" className="cp-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.9rem,3.8vw,3rem)", fontWeight:400, lineHeight:1.1, color:T.td, animationDelay:"80ms" }}>
              How Your Order Stays <em style={{ fontStyle:"italic", color:T.gf }}>Fully Covered</em>
            </h2>
            <p className="cp-anim" style={{ fontSize:"clamp(0.9rem,1.4vw,1rem)", color:T.tb, lineHeight:1.85, maxWidth:"580px", margin:"0.6rem auto 0", animationDelay:"130ms" }}>
              From the farm gate to your warehouse, every step is managed by either Sunray Global Agro or Chimert Logistics — with verified documentation at each stage.
            </p>
          </div>
          <div className="step-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:0, maxWidth:"1100px", margin:"2.5rem auto 0", position:"relative" }}>
            {STEPS.map((s,i) => (
              <div key={s.title} className="cp-anim" style={{ display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", padding:"0 1rem", position:"relative", zIndex:1, animationDelay:`${100+i*80}ms` }}>
                <div style={{ width:"64px", height:"64px", borderRadius:"50%", background:T.ow, border:`2px solid ${T.gold}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.3rem", boxShadow:"0 0 0 6px rgba(201,168,76,0.1),0 8px 24px rgba(26,61,43,0.12)", marginBottom:"1.2rem", position:"relative" }} aria-hidden="true">
                  {s.icon}
                  <span style={{ position:"absolute", top:"-4px", right:"-4px", width:"20px", height:"20px", borderRadius:"50%", background:T.gold, color:T.gd, fontSize:"0.65rem", fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center" }}>{s.n}</span>
                </div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.05rem", fontWeight:700, color:T.td, marginBottom:"0.4rem" }}>{s.title}</div>
                <div style={{ fontSize:"0.82rem", color:T.tb, lineHeight:1.65 }}>{s.body}</div>
              </div>
            ))}
          </div>
        </section>

        {/* STRATEGIC PARTNERSHIP */}
        <section style={{ background:T.gd, padding:"clamp(3rem,7vh,5.5rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="partner-title">
          <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"0.4rem" }}>
              <SecLabel center>Strategic Alliance</SecLabel>
              <h2 id="partner-title" className="cp-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.9rem,3.8vw,3rem)", fontWeight:400, lineHeight:1.1, color:T.w, animationDelay:"80ms" }}>
                Two Companies, <em style={{ fontStyle:"italic", color:T.gl2 }}>One Complete Service</em>
              </h2>
              <p className="cp-anim" style={{ fontSize:"clamp(0.9rem,1.4vw,1rem)", color:"rgba(255,255,255,0.68)", lineHeight:1.85, maxWidth:"580px", margin:"0.6rem auto 0", animationDelay:"130ms" }}>
                Our formal logistics partnership means buyers get the same compliance coverage they'd expect from a fully independent exporter — every time.
              </p>
            </div>

            {/* Partnership banner */}
            <div className="cp-anim" style={{ background:`linear-gradient(135deg,${T.gd} 0%,${T.blue} 100%)`, borderRadius:"20px", padding:"2.5rem 2.8rem", margin:"2.5rem auto 0", maxWidth:"1100px", position:"relative", overflow:"hidden", border:"1px solid rgba(201,168,76,0.2)", animationDelay:"160ms" }}>
              <div aria-hidden="true" style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 50% 80% at 0% 50%,rgba(64,145,108,0.22) 0%,transparent 55%),radial-gradient(ellipse 50% 80% at 100% 50%,rgba(100,160,255,0.1) 0%,transparent 55%)" }}/>
              <div aria-hidden="true" style={{ position:"absolute", top:0, left:0, right:0, height:"2px", background:`linear-gradient(90deg,${T.gold},${T.gl2},${T.bluet},${T.gl2},${T.gold})` }}/>
              <div className="partner-inner" style={{ position:"relative", zIndex:1, display:"flex", alignItems:"center", gap:"2rem", flexWrap:"wrap" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"1rem", flexShrink:0 }} aria-hidden="true">
                  <div style={{ width:"56px", height:"56px", borderRadius:"14px", background:`linear-gradient(135deg,${T.gold},${T.gl2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem" }}>🌿</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2rem", color:"rgba(255,255,255,0.25)", fontWeight:300 }}>+</div>
                  <div style={{ width:"56px", height:"56px", borderRadius:"14px", background:`linear-gradient(135deg,${T.blue2},#5a7ac0)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem" }}>🚢</div>
                </div>
                <div style={{ flex:1, minWidth:"260px" }}>
                  <h3 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.2rem,2.5vw,1.7rem)", fontWeight:400, color:T.w, marginBottom:"0.5rem", lineHeight:1.2 }}>
                    Sunray Global Agro <em style={{ fontStyle:"italic", color:T.gl2 }}>&amp; Chimert Concept Logistics</em>
                  </h3>
                  <p style={{ fontSize:"0.87rem", color:"rgba(255,255,255,0.63)", lineHeight:1.72 }}>
                    Our logistics partnership with Chimert Concept and Logistics Ltd means every order is backed by a company with established port access, carrier relationships, active regulatory certifications and full compliance — giving buyers the same assurance they would expect from a fully independent, certified exporter.
                  </p>
                </div>
                <div style={{ flexShrink:0, background:"rgba(201,168,76,0.1)", border:"1px solid rgba(201,168,76,0.25)", borderRadius:"12px", padding:"1rem 1.4rem", textAlign:"center", minWidth:"100px" }} aria-label="Verified partnership">
                  <span style={{ fontSize:"1.6rem", display:"block", marginBottom:"0.3rem" }}>🤝</span>
                  <span style={{ fontSize:"0.7rem", fontWeight:700, letterSpacing:"0.06em", textTransform:"uppercase", color:T.gl2, lineHeight:1.4 }}>Verified<br/>Partnership</span>
                </div>
              </div>
            </div>

            {/* Company cards */}
            <div className="dual-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"2rem", marginTop:"2rem" }}>
              <CompanyCard isSunray={true}  items={SUNRAY_ITEMS}  delay="120ms"/>
              <CompanyCard isSunray={false} items={CHIMERT_ITEMS} delay="220ms"/>
            </div>
          </div>
        </section>

        {/* CERT CARDS */}
        <section style={{ background:T.gd, padding:"0 clamp(1.5rem,6vw,5rem) clamp(3rem,7vh,5.5rem)" }} aria-labelledby="certs-title">
          <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"0.4rem" }}>
              <SecLabel center>Full Documentation</SecLabel>
              <h2 id="certs-title" className="cp-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.9rem,3.8vw,3rem)", fontWeight:400, lineHeight:1.1, color:T.w, animationDelay:"80ms" }}>
                Certificates Covering <em style={{ fontStyle:"italic", color:T.gl2 }}>Every Shipment</em>
              </h2>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:"1.5rem", marginTop:"2.5rem" }}>
              {CERTS.map((c,i) => (
                <div key={c.name} className="cert-card-hover cp-anim" style={{ borderRadius:"16px", overflow:"hidden", border:"1px solid rgba(255,255,255,0.08)", transition:"all .3s", animationDelay:`${80+i*70}ms` }}>
                  <div style={{ padding:"1.4rem 1.4rem 1rem", background:"rgba(255,255,255,0.04)", display:"flex", gap:"12px", alignItems:"flex-start" }}>
                    <div style={{ fontSize:"1.8rem", flexShrink:0, marginTop:"2px" }} aria-hidden="true">{c.icon}</div>
                    <div>
                      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.05rem", fontWeight:700, color:T.w, lineHeight:1.2 }}>{c.name}</div>
                      <div style={{ fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", marginTop:"3px", color:c.by==="sunray" ? T.gold : T.bluet }}>
                        {c.by==="sunray" ? "Sunray Global Agro" : "via Chimert Logistics"}
                      </div>
                    </div>
                  </div>
                  <div style={{ padding:"0 1.4rem 1.4rem", fontSize:"0.8rem", color:"rgba(255,255,255,0.55)", lineHeight:1.65 }}>{c.desc}</div>
                </div>
              ))}
            </div>
            {/* Legend */}
            <div className="cp-anim" style={{ display:"flex", gap:"1.5rem", flexWrap:"wrap", justifyContent:"center", marginTop:"2rem", animationDelay:"620ms" }}>
              {[{ color:T.gold, label:"Issued directly by Sunray Global Agro Ltd" },{ color:T.bluet, label:"Issued via Chimert Concept & Logistics Ltd (our certified partner)" }].map(l => (
                <div key={l.label} style={{ display:"flex", alignItems:"center", gap:"7px", fontSize:"0.78rem", color:"rgba(255,255,255,0.6)" }}>
                  <span style={{ width:"10px", height:"10px", borderRadius:"50%", background:l.color, flexShrink:0, display:"inline-block" }}/>
                  {l.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section style={{ padding:"clamp(3rem,7vh,5.5rem) clamp(1.5rem,6vw,5rem)" }} aria-label="Why buyers trust us">
          <div style={{ maxWidth:"1100px", margin:"0 auto", textAlign:"center" }}>
            <SecLabel center>Buyer Assurance</SecLabel>
            <h2 className="cp-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.9rem,3.8vw,3rem)", fontWeight:400, lineHeight:1.1, color:T.td, animationDelay:"80ms" }}>
              Why Buyers <em style={{ fontStyle:"italic", color:T.gf }}>Trust Us</em>
            </h2>
          </div>
          <div className="trust-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1.5rem", maxWidth:"1100px", margin:"2.5rem auto 0" }}>
            {TRUST.map((t,i) => (
              <div key={t.title} className="trust-card-hover cp-anim" style={{ textAlign:"center", padding:"1.8rem 1.2rem", background:T.w, borderRadius:"14px", border:`1px solid ${T.bdr}`, boxShadow:"0 4px 16px rgba(26,61,43,0.07)", transition:"all .25s", animationDelay:`${100+i*80}ms` }}>
                <span style={{ fontSize:"2rem", display:"block", marginBottom:"0.7rem" }} aria-hidden="true">{t.icon}</span>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1rem", fontWeight:700, color:T.td, marginBottom:"0.4rem" }}>{t.title}</div>
                <div style={{ fontSize:"0.8rem", color:T.tb, lineHeight:1.6 }}>{t.body}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section style={{ background:T.gpa, padding:"clamp(3rem,7vh,5.5rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="faq-title">
          <div style={{ maxWidth:"800px", margin:"0 auto", textAlign:"center" }}>
            <SecLabel center>Common Questions</SecLabel>
            <h2 id="faq-title" className="cp-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.9rem,3.8vw,3rem)", fontWeight:400, lineHeight:1.1, color:T.td, animationDelay:"80ms" }}>
              Frequently Asked <em style={{ fontStyle:"italic", color:T.gf }}>Questions</em>
            </h2>
          </div>
          <div style={{ maxWidth:"800px", margin:"2.5rem auto 0", display:"flex", flexDirection:"column", gap:"0.8rem" }}>
            {FAQS.map(f => <FaqItem key={f.q} q={f.q} a={f.a}/>)}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background:T.gpa, padding:"0 clamp(1.5rem,6vw,5rem) clamp(3rem,7vh,5rem)", textAlign:"center" }} aria-label="Call to action">
          <div style={{ maxWidth:"640px", margin:"0 auto" }}>
            <SecLabel center>Ready to Ship?</SecLabel>
            <h2 className="cp-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.9rem,3.8vw,3rem)", fontWeight:400, lineHeight:1.1, color:T.gd, marginBottom:"1rem", animationDelay:"80ms" }}>
              Get Your Quote &amp;<br/><em style={{ fontStyle:"italic", color:T.gf }}>Full Document Checklist</em>
            </h2>
            <p className="cp-anim" style={{ fontSize:"0.97rem", color:T.tb, lineHeight:1.75, marginBottom:"2rem", animationDelay:"140ms" }}>
              Receive a formal quotation and a complete list of all documents included with your shipment — before you commit to any order.
            </p>
            <div className="cp-anim" style={{ display:"flex", justifyContent:"center", flexWrap:"wrap", gap:"1rem", animationDelay:"200ms" }}>
              <a href="/contact" className="btn-p" style={{ padding:"14px 32px", borderRadius:"8px", background:`linear-gradient(135deg,${T.gd},${T.gf})`, color:T.w, fontWeight:700, fontSize:"0.9rem", letterSpacing:"0.06em", textTransform:"uppercase", textDecoration:"none", boxShadow:"0 4px 18px rgba(26,61,43,0.25)", transition:"all .25s" }}>Request a Quote →</a>
              <a href="/products" className="btn-s" style={{ padding:"14px 32px", borderRadius:"8px", border:`1.5px solid ${T.gd}`, color:T.gd, fontWeight:600, fontSize:"0.9rem", textDecoration:"none", transition:"all .25s" }}>Browse Our Products</a>
            </div>
          </div>
        </section>

        {/* FOOTER STRIP */}
        <footer>
          <div role="list" aria-label="Certifications" style={{ background:T.gd, padding:"clamp(1.5rem,4vh,2.5rem) clamp(1.5rem,6vw,5rem)", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"2rem" }}>
            {[["🏛️","NAFDAC Compliant"],["🌿","Phytosanitary Certified"],["🤝","Chimert Logistics Partner"],["🛡️","Cargo Insured"],["⚖️","SGS / BV Inspected"]].map(([icon,text]) => (
              <div key={text} role="listitem" style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                <span style={{ fontSize:"1.2rem" }}>{icon}</span>
                <span style={{ fontSize:"0.78rem", fontWeight:600, color:"rgba(255,255,255,0.75)" }}>{text}</span>
              </div>
            ))}
          </div>
          <div style={{ background:"#0d1e14", color:"rgba(255,255,255,0.4)", textAlign:"center", padding:"1.2rem", fontSize:"0.75rem", letterSpacing:"0.06em" }}>
            © 2025 Sunray Global Agro Ltd &nbsp;·&nbsp; All Rights Reserved &nbsp;·&nbsp;
            <a href="/privacy" style={{ color:T.gl2, textDecoration:"none" }}>Privacy Policy</a>
          </div>
        </footer>

      </div>
    </>
  );
}

/* ═══════ ERROR BOUNDARY ═══════════ */
class CertErrorBoundary extends Component {
  constructor(p) { super(p); this.state = { hasError:false }; }
  static getDerivedStateFromError() { return { hasError:true }; }
  componentDidCatch(e, i) { console.error("[CertificationsPage Error]", e, i); }
  render() {
    if (this.state.hasError) return (
      <div style={{ minHeight:"60vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"1rem", textAlign:"center", padding:"2rem", fontFamily:"'Outfit',sans-serif", background:T.ow }}>
        <span style={{ fontSize:"3rem" }}>🌿</span>
        <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.8rem", color:T.gd }}>Page failed to load</h2>
        <p style={{ color:T.tm, maxWidth:"360px", lineHeight:1.65 }}>Something went wrong. Please refresh or contact us directly.</p>
        <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", justifyContent:"center" }}>
          <button onClick={() => this.setState({ hasError:false })} style={{ padding:"10px 24px", borderRadius:"8px", background:T.gd, color:T.w, fontWeight:700, border:"none", cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>Reload</button>
          <a href="/contact" style={{ padding:"10px 24px", borderRadius:"8px", border:`1.5px solid ${T.gd}`, color:T.gd, fontWeight:600, textDecoration:"none" }}>Contact Us</a>
        </div>
      </div>
    );
    return this.props.children;
  }
}

/* ═══════ EXPORT ════════════════════ */
export default function CertificationsPage() {
  return <CertErrorBoundary><CertificationsPageInner /></CertErrorBoundary>;
}