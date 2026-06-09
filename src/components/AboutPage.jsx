/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { useEffect, useRef, Component } from "react";

/* ═══════════════════════════ TOKENS ═════════════════════════ */
const T = {
  gd:"#1a3d2b", gf:"#2d6a4f", gm:"#40916c", gl:"#74c69d", gp:"#e8f5ee",
  gold:"#c9a84c", gl2:"#e8c97a", gpa:"#fdf6e3",
  w:"#ffffff", ow:"#f7faf8", td:"#0f2318", tb:"#2c4a38", tm:"#6b8f7a",
  bdr:"rgba(45,106,79,0.15)",
};

/* ═══════════════════════════ DATA ════════════════════════════ */
const STATS = [
  { target:8,    suffix:"+",   label:"Years in Export"    },
  { target:50,   suffix:"+",   label:"Countries Served"   },
  { target:12,   suffix:"+",   label:"Product Lines"      },
  { target:5000, suffix:"MT+", label:"Exported Annually"  },
];

const VALUES = [
  { icon:"🛡️", title:"Quality Without Compromise",   body:"Every consignment is graded, moisture-tested and visually inspected before leaving our facility. We never ship what we wouldn't stake our name on." },
  { icon:"🤝", title:"Transparent Partnerships",      body:"Full traceability from farm to port. Our buyers receive source documentation, phytosanitary certificates and inspection reports on every shipment." },
  { icon:"🌱", title:"Sustainable Sourcing",          body:"We work with smallholder and cooperative farms using responsible land practices, ensuring our supply chain strengthens rural Nigerian communities." },
  { icon:"⚡", title:"Operational Speed",             body:"From quote to shipment in 7–14 days. Our pre-positioned inventory and logistics network mean buyers rarely wait on availability." },
  { icon:"📐", title:"Precision in Every Detail",    body:"Accurate weight certificates, exact moisture readings, correctly labelled sacks — we treat every order, large or small, with the same rigour." },
  { icon:"🌍", title:"Global Thinking",              body:"We understand Incoterms, food safety regulations and import requirements across the EU, GCC, Asia and Americas for smooth customs clearance." },
];

const TIMELINE = [
  { year:"2017", icon:"🌱", title:"Founded in Lagos",            body:"AgroExport Nigeria incorporated with a founding team of three. First shipment: 40MT of sesame seeds to Istanbul, Turkey." },
  { year:"2018", icon:"📦", title:"Expanded to 5 Commodities",   body:"Added cashew nuts, cocoa beans, ginger and soybean. Signed first long-term supply agreement with a European food manufacturer." },
  { year:"2020", icon:"🏭", title:"Processing Facility Opened",  body:"Launched our 3,000 m² Lagos facility with moisture control, grading and bagging lines. ISO-compliant packaging introduced." },
  { year:"2022", icon:"🌍", title:"50-Country Milestone",        body:"Crossed 50-country buyer threshold. Achieved Phytosanitary approval for all 12 product lines." },
  { year:"2024", icon:"🚀", title:"Digital Platform & New Products", body:"Launched buyer portal and real-time shipment tracking. Annual volume exceeded 5,000MT." },
  { year:"2025", icon:"⭐", title:"Today & Beyond",              body:"Expanding into East Africa sourcing. Building Nigeria's first traceable agro-commodity blockchain pilot. Targeting 10,000MT by 2026." },
];

const CERTS = [
  { icon:"🏛️", name:"NAFDAC Certified",       desc:"National Agency for Food & Drug Administration — compliance for all edible export commodities." },
  { icon:"🌿", name:"Phytosanitary Certificate",desc:"Issued by QADAN per consignment, confirming pest-free product safe for international movement." },
  { icon:"📦", name:"ISO Packaging Standards",  desc:"Products packed in food-grade bags meeting ISO/FSSC 22000 with moisture-proof lining." },
  { icon:"⚖️", name:"Weight & Grade Certificate",desc:"SGS / Bureau Veritas inspection reports available for every consignment on request." },
  { icon:"🚢", name:"Port of Lagos Licensed",   desc:"Fully licensed exporter from Apapa and Tin Can Island ports with bonded warehouse access." },
  { icon:"🛡️", name:"Cargo Insurance",         desc:"All shipments insured under Institute Cargo Clauses (A) covering all-risk from warehouse to destination." },
];

const TEAM = [
  { name:"Emeka Okonkwo",  role:"CEO & Co-Founder",          emoji:"👨🏾‍💼", bg:"linear-gradient(135deg,#1a3d2b,#2d6a4f)", bio:"15 years in commodity trading across West Africa. Former Director at NEXIM Bank. Drives overall strategy and key buyer relationships across Europe and the GCC.",           tags:["Commodity Trading","Export Finance","B2B Relations"] },
  { name:"Chisom Adeyemi", role:"COO & Co-Founder",          emoji:"👩🏾‍💼", bg:"linear-gradient(135deg,#2d6a4f,#40916c)", bio:"Agricultural engineer with an MSc from University of Ibadan. Oversees sourcing, quality control, processing and the Lagos facility.",                                       tags:["Agri Engineering","Quality Control","Supply Chain"] },
  { name:"Babatunde Lawal",role:"Chief Financial Officer",   emoji:"👨🏾‍💻", bg:"linear-gradient(135deg,#1a3d2b,#0d2618)", bio:"Chartered Accountant with expertise in trade finance, LC structuring and FX management. Manages buyer payment terms, insurance and banking relationships.",              tags:["Trade Finance","LC / TT","FX Management"] },
  { name:"Fatima Aliyu",   role:"Head of Logistics & Shipping",emoji:"👩🏽‍✈️",bg:"linear-gradient(135deg,#40916c,#2d6a4f)", bio:"Freight specialist with 10 years at Maersk Nigeria. Manages bookings, customs documentation, port liaison and delivery for all 50+ markets.",                      tags:["Freight Forwarding","Customs","Port Ops"] },
];

/* ═══════════════════════════ CSS ═════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');

@keyframes fade-up { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
@keyframes fade-in { from{opacity:0} to{opacity:1} }

.ab-anim  { opacity:0; animation:fade-up 0.7s ease both; animation-play-state:paused; }
.ab-fi    { opacity:0; animation:fade-in 0.6s ease both; animation-play-state:paused; }
.ab-vis   { animation-play-state:running !important; opacity:1; }

.val-card { transition:all .3s; position:relative; overflow:hidden; }
.val-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,${T.gold},transparent); opacity:0; transition:opacity .3s; }
.val-card:hover   { background:rgba(255,255,255,0.07)!important; transform:translateY(-4px)!important; border-color:rgba(201,168,76,0.2)!important; }
.val-card:hover::before { opacity:1; }

.cert-card:hover  { background:rgba(255,255,255,0.07)!important; border-color:rgba(201,168,76,0.3)!important; transform:translateY(-3px)!important; }
.team-card:hover  { transform:translateY(-6px)!important; box-shadow:0 20px 50px rgba(26,61,43,0.14)!important; }

.btn-p:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(26,61,43,0.35)!important; }
.btn-s:hover { background:${T.gd}!important; color:${T.w}!important; }

@media(max-width:960px){
  .ab-origin-grid { grid-template-columns:1fr!important; }
  .ab-origin-vis  { order:-1; max-width:480px; margin:0 auto; }
  .ab-vals-grid   { grid-template-columns:1fr 1fr!important; }
  .ab-mv-grid     { grid-template-columns:1fr!important; }
  .ab-stats-row   { grid-template-columns:1fr 1fr!important; }
  .ab-stat-item   { border-right:none!important; border-bottom:1px solid rgba(255,255,255,0.07)!important; }
  .ab-stat-odd    { border-right:1px solid rgba(255,255,255,0.07)!important; }
}
@media(max-width:768px){
  .ab-vals-grid   { grid-template-columns:1fr!important; }
  .ab-tl-year     { display:none!important; }
  .hero-numeral   { display:none!important; }
}
`;

/* ═══════════════════════════ HOOKS ═══════════════════════════ */
function useScrollReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    try {
      const els = ref.current.querySelectorAll(".ab-anim,.ab-fi");
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add("ab-vis"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      els.forEach(el => io.observe(el));
      return () => io.disconnect();
    } catch (e) {
      // Fallback: make all visible
      ref.current?.querySelectorAll(".ab-anim,.ab-fi").forEach(el => {
        el.style.opacity = "1"; el.style.animation = "none";
      });
      console.error("[ScrollReveal Error]", e);
    }
  }, [ref]);
}

function useCounters(ref) {
  useEffect(() => {
    if (!ref.current) return;
    try {
      const els = ref.current.querySelectorAll(".stat-num[data-target]");
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            const target = parseInt(en.target.dataset.target);
            const suffix = en.target.dataset.suffix || "";
            let start = 0; const step = target / 60;
            const t = setInterval(() => {
              start = Math.min(start + step, target);
              const d = target >= 1000 ? Math.round(start).toLocaleString() : Math.round(start);
              en.target.textContent = d + suffix;
              if (start >= target) clearInterval(t);
            }, 1800 / 60);
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.3 });
      els.forEach(el => io.observe(el));
      return () => io.disconnect();
    } catch (e) {
      ref.current?.querySelectorAll(".stat-num[data-target]").forEach(el => {
        const t = parseInt(el.dataset.target);
        el.textContent = (t >= 1000 ? t.toLocaleString() : t) + (el.dataset.suffix || "");
      });
      console.error("[Counter Error]", e);
    }
  }, [ref]);
}

/* ═══════════════════════════ SECTION LABEL ══════════════════ */
const SecLabel = ({ children, center, light }) => (
  <div className="ab-anim" style={{ display:"inline-flex", alignItems:"center", gap:"10px", fontSize:"0.7rem", fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:T.gold, marginBottom:"0.9rem", ...(center ? { justifyContent:"center" } : {}) }}>
    <span style={{ width:"28px", height:"1.5px", background:T.gold }} />
    {children}
    {center && <span style={{ width:"28px", height:"1.5px", background:T.gold }} />}
  </div>
);

/* ═══════════════════════════ INNER PAGE ═════════════════════ */
function AboutPageInner() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);
  useCounters(pageRef);

  return (
    <>
      <style>{CSS}</style>
      <div ref={pageRef} style={{ fontFamily:"'Outfit',sans-serif", background:T.ow, color:T.td, overflowX:"hidden" }}>

        {/* ── HERO ── */}
        <section aria-labelledby="hero-title" style={{ position:"relative", background:T.gd, overflow:"hidden", minHeight:"clamp(420px,60vh,620px)", display:"flex", alignItems:"center" }}>
          {/* Rings */}
          {[[600,200,150],[360,60,30]].map(([s,t,r],i)=>(
            <div key={i} aria-hidden="true" style={{ position:"absolute", width:s, height:s, borderRadius:"50%", border:`1px solid rgba(201,168,76,${i===0?0.1:0.06})`, top:-t, right:-r, pointerEvents:"none" }}/>
          ))}
          <div aria-hidden="true" style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 80% at 8% 60%,rgba(64,145,108,0.35) 0%,transparent 55%),radial-gradient(ellipse 45% 55% at 92% 15%,rgba(201,168,76,0.12) 0%,transparent 50%)" }}/>
          <div aria-hidden="true" style={{ position:"absolute", inset:0, opacity:0.04, backgroundImage:"repeating-linear-gradient(-55deg,transparent,transparent 40px,rgba(201,168,76,1) 40px,rgba(201,168,76,1) 41px)" }}/>
          <div className="hero-numeral" aria-hidden="true" style={{ position:"absolute", right:"-2rem", bottom:"-3rem", fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(160px,22vw,280px)", fontWeight:700, color:"rgba(255,255,255,0.025)", lineHeight:1, pointerEvents:"none", userSelect:"none" }}>8</div>

          <div style={{ position:"relative", zIndex:2, padding:"clamp(3rem,8vh,6rem) clamp(1.5rem,6vw,5rem)", maxWidth:"820px" }}>
            <nav aria-label="Breadcrumb" style={{ display:"flex", alignItems:"center", gap:"8px", fontSize:"0.72rem", fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.5)", marginBottom:"1.4rem" }}>
              <a href="/" style={{ color:T.gold, textDecoration:"none" }}>Home</a>
              <span aria-hidden="true" style={{ color:"rgba(255,255,255,0.3)" }}>›</span>
              <span aria-current="page">About Us</span>
            </nav>
            <div className="ab-anim" style={{ display:"inline-flex", alignItems:"center", gap:"10px", fontSize:"0.7rem", fontWeight:600, letterSpacing:"0.16em", textTransform:"uppercase", color:T.gold, marginBottom:"1.2rem", animationDelay:"0ms" }}>
              <span style={{ width:"32px", height:"1px", background:T.gold }}/>Our Story
            </div>
            <h1 id="hero-title" className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2.6rem,6vw,5rem)", fontWeight:400, lineHeight:1.0, color:T.w, marginBottom:"1.6rem", animationDelay:"100ms" }}>
              Rooted in Nigeria,<br/><em style={{ fontStyle:"italic", color:T.gl2 }}>Trusted by the World</em>
            </h1>
            <p className="ab-anim" style={{ fontSize:"clamp(0.95rem,1.5vw,1.08rem)", color:"rgba(255,255,255,0.72)", lineHeight:1.8, maxWidth:"580px", animationDelay:"200ms" }}>
              For over eight years, AgroExport Nigeria has connected the world&apos;s finest food importers to the rich agricultural heartland of West Africa — delivering certified, traceable, and sustainably sourced commodities at every scale.
            </p>
            <div className="ab-anim" aria-label="Key facts" style={{ display:"flex", flexWrap:"wrap", gap:"0.8rem", marginTop:"2.2rem", animationDelay:"310ms" }}>
              {["Est. 2017","50+ Export Countries","12+ Product Lines","NAFDAC Certified"].map(p => (
                <div key={p} style={{ padding:"8px 18px", borderRadius:"30px", border:"1px solid rgba(201,168,76,0.3)", background:"rgba(201,168,76,0.07)", fontSize:"0.75rem", fontWeight:600, color:T.gl2, letterSpacing:"0.06em", display:"flex", alignItems:"center", gap:"7px" }}>
                  <span style={{ width:"5px", height:"5px", borderRadius:"50%", background:T.gold, boxShadow:`0 0 6px ${T.gold}` }}/>
                  {p}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gold divider */}
        <div aria-hidden="true" style={{ height:"4px", background:`linear-gradient(90deg,${T.gd},${T.gold},${T.gl2},${T.gold},${T.gd})` }}/>

        {/* ── STATS ── */}
        <section aria-label="Key statistics" style={{ background:T.gd }}>
          <div className="ab-stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", maxWidth:"1200px", margin:"0 auto" }}>
            {STATS.map((s,i) => (
              <div key={s.label} className={`ab-stat-item ab-anim${i%2===0?" ab-stat-odd":""}`}
                style={{ padding:"clamp(2rem,4vh,3rem) clamp(1.5rem,3vw,2.5rem)", textAlign:"center", borderRight:"1px solid rgba(255,255,255,0.07)", animationDelay:`${i*80}ms` }}>
                <span className="stat-num" data-target={s.target} data-suffix={s.suffix} style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2.4rem,4vw,3.8rem)", fontWeight:700, lineHeight:1, color:T.gl2, display:"block" }}>
                  0{s.suffix}
                </span>
                <span style={{ fontSize:"0.78rem", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.5)", marginTop:"0.6rem", display:"block" }}>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── ORIGIN STORY ── */}
        <section style={{ padding:"clamp(3.5rem,8vh,6rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="story-title">
          <div className="ab-origin-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(2rem,5vw,5rem)", alignItems:"center", maxWidth:"1200px", margin:"0 auto" }}>
            <div style={{ display:"flex", flexDirection:"column", gap:"1.6rem" }}>
              <div>
                <SecLabel>Our Origin</SecLabel>
                <h2 id="story-title" className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:400, lineHeight:1.1, color:T.td, animationDelay:"80ms" }}>
                  Born from the<br/><em style={{ fontStyle:"italic", color:T.gf }}>Nigerian Soil</em>
                </h2>
              </div>
              <p className="ab-anim" style={{ fontSize:"clamp(0.92rem,1.4vw,1.02rem)", color:T.tb, lineHeight:1.85, animationDelay:"130ms" }}>
                AgroExport Nigeria was founded in 2017 by a team of agricultural economists and commodity traders who saw a clear gap: Nigeria&apos;s farms produced some of the world&apos;s finest raw commodities, yet most exporters operated without the quality controls, certifications and buyer relationships that international markets demand.
              </p>
              <div className="ab-anim" style={{ borderLeft:`3px solid ${T.gold}`, padding:"1rem 1.6rem", fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.1rem,2vw,1.35rem)", fontStyle:"italic", color:T.gf, lineHeight:1.65, background:"linear-gradient(90deg,rgba(201,168,76,0.06),transparent)", borderRadius:"0 8px 8px 0", animationDelay:"190ms" }}>
                &quot;We set out to bridge the gap between Nigeria&apos;s extraordinary agricultural output and the global buyers who needed it most — reliably, transparently, and at the highest standard.&quot;
              </div>
              <p className="ab-anim" style={{ fontSize:"clamp(0.92rem,1.4vw,1.02rem)", color:T.tb, lineHeight:1.85, animationDelay:"240ms" }}>
                Starting with a single container of sesame seeds shipped to a Turkish confectionary group, we built our reputation shipment by shipment. Today we manage the full export chain — sourcing from vetted farmers across 18 states, cleaning and grading at our Lagos processing facility, and delivering door-to-door across 50+ countries.
              </p>
            </div>

            {/* Visual card */}
            <div className="ab-origin-vis ab-fi" style={{ position:"relative", animationDelay:"180ms" }}>
              <div style={{ width:"100%", aspectRatio:"4/3", borderRadius:"18px", background:`linear-gradient(135deg,${T.gd},${T.gf})`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"1rem", border:"1px solid rgba(201,168,76,0.2)", boxShadow:"0 20px 60px rgba(26,61,43,0.25)", position:"relative", overflow:"hidden" }}>
                <div aria-hidden="true" style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 80% 80% at 30% 40%,rgba(64,145,108,0.4) 0%,transparent 60%)" }}/>
                <span style={{ fontSize:"4.5rem", position:"relative", zIndex:1 }} aria-hidden="true">🌾</span>
                <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.4rem", fontWeight:600, color:T.w, textAlign:"center", position:"relative", zIndex:1 }}>From Farm to Port</span>
                <span style={{ fontSize:"0.82rem", color:"rgba(255,255,255,0.6)", textAlign:"center", position:"relative", zIndex:1 }}>Sourcing · Processing · Shipping</span>
              </div>
              {/* Stat chips */}
              {[{top:"-18px",right:"-18px",num:"2017",lbl:"Founded"},{bottom:"-18px",left:"-18px",num:"18",lbl:"Source States"}].map(c=>(
                <div key={c.lbl} style={{ position:"absolute", ...Object.fromEntries(Object.entries(c).filter(([k])=>['top','right','bottom','left'].includes(k))), background:T.w, borderRadius:"12px", padding:"10px 16px", boxShadow:"0 8px 28px rgba(26,61,43,0.18)", border:`1px solid ${T.bdr}`, display:"flex", flexDirection:"column", gap:"2px" }}>
                  <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.5rem", fontWeight:700, color:T.gd, lineHeight:1 }}>{c.num}</span>
                  <span style={{ fontSize:"0.68rem", fontWeight:600, letterSpacing:"0.08em", textTransform:"uppercase", color:T.tm }}>{c.lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MISSION & VISION ── */}
        <section style={{ background:T.gpa, padding:"clamp(3.5rem,8vh,6rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="mv-title">
          <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"0.4rem" }}>
              <SecLabel center>Purpose &amp; Direction</SecLabel>
              <h2 id="mv-title" className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:400, lineHeight:1.1, color:T.td, animationDelay:"80ms" }}>
                What <em style={{ fontStyle:"italic", color:T.gf }}>Drives</em> Us
              </h2>
            </div>
            <div className="ab-mv-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"2rem", marginTop:"2.5rem" }}>
              {[
                { cls:"mv-mission", bg:T.gd, border:"rgba(201,168,76,0.15)", eyeBrow:"🎯 Our Mission", eyeColor:T.gold, titleColor:T.w, textColor:"rgba(255,255,255,0.68)", title:<>To make Nigerian agro-commodities the global <em style={{fontStyle:"italic",color:T.gl2}}>standard.</em></>, body:"We exist to elevate Nigerian agricultural exports by combining deep local sourcing knowledge with international quality standards, certifications and logistics expertise — making it simple, safe and reliable for any buyer anywhere in the world to source from Nigeria.", delay:"120ms" },
                { cls:"mv-vision",  bg:T.gpa, border:"rgba(201,168,76,0.3)",  eyeBrow:"🔭 Our Vision",  eyeColor:T.gm,  titleColor:T.gd, textColor:T.tb,                    title:<>A world where Africa&apos;s harvest <em style={{fontStyle:"italic",color:T.gf}}>feeds every table.</em></>,             body:"We envision a future where Nigeria is recognised as the most dependable, transparent and quality-assured source of tropical agro-commodities — enriching the farmers who grow them and the businesses that trade them.",                                                            delay:"200ms" },
              ].map(c => (
                <div key={c.cls} className={`mv-card ab-anim`} style={{ borderRadius:"20px", padding:"2.4rem", background:c.bg, border:`1px solid ${c.border}`, position:"relative", overflow:"hidden", animationDelay:c.delay }}>
                  {c.cls==="mv-mission" && <div aria-hidden="true" style={{ position:"absolute", inset:0, pointerEvents:"none", borderRadius:"20px", background:"radial-gradient(ellipse 70% 70% at 10% 20%,rgba(64,145,108,0.3) 0%,transparent 60%)" }}/>}
                  <div style={{ fontSize:"0.68rem", fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:c.eyeColor, marginBottom:"0.8rem", position:"relative", zIndex:1 }}>{c.eyeBrow}</div>
                  <h3 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.5rem,2.5vw,2rem)", fontWeight:400, lineHeight:1.1, color:c.titleColor, marginBottom:"1rem", position:"relative", zIndex:1 }}>{c.title}</h3>
                  <p style={{ fontSize:"0.9rem", lineHeight:1.8, color:c.textColor, position:"relative", zIndex:1 }}>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── VALUES ── */}
        <section style={{ background:T.gd, padding:"clamp(3.5rem,8vh,6rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="val-title">
          <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"0.4rem" }}>
              <SecLabel center>What We Stand For</SecLabel>
              <h2 id="val-title" className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:400, lineHeight:1.1, color:T.w, animationDelay:"80ms" }}>
                Our Core <em style={{ fontStyle:"italic", color:T.gl2 }}>Values</em>
              </h2>
            </div>
            <div className="ab-vals-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"1.8rem", marginTop:"2.5rem" }}>
              {VALUES.map((v,i) => (
                <div key={v.title} className="val-card ab-anim" style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"18px", padding:"2rem", animationDelay:`${100+i*80}ms` }}>
                  <div style={{ width:"48px", height:"48px", borderRadius:"12px", background:"rgba(201,168,76,0.1)", border:"1px solid rgba(201,168,76,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.3rem", marginBottom:"1.2rem" }} aria-hidden="true">{v.icon}</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.25rem", fontWeight:700, color:T.w, marginBottom:"0.6rem" }}>{v.title}</div>
                  <div style={{ fontSize:"0.86rem", color:"rgba(255,255,255,0.62)", lineHeight:1.75 }}>{v.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TIMELINE ── */}
        <section style={{ padding:"clamp(3.5rem,8vh,6rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="tl-title">
          <div style={{ maxWidth:"860px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"0.4rem" }}>
              <SecLabel center>Our Journey</SecLabel>
              <h2 id="tl-title" className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:400, lineHeight:1.1, color:T.td, animationDelay:"80ms" }}>
                Eight Years of <em style={{ fontStyle:"italic", color:T.gf }}>Growth</em>
              </h2>
            </div>
            <div role="list" style={{ marginTop:"3rem", position:"relative" }}>
              {/* Vertical line */}
              <div aria-hidden="true" style={{ position:"absolute", left:"32px", top:0, bottom:0, width:"2px", background:`linear-gradient(to bottom,${T.gold},rgba(201,168,76,0.1))` }}/>
              {TIMELINE.map((t,i) => (
                <div key={t.year} role="listitem" className="ab-anim" style={{ display:"flex", gap:"2rem", marginBottom:"2.8rem", position:"relative", animationDelay:`${80+i*80}ms` }}>
                  <div style={{ width:"64px", height:"64px", borderRadius:"50%", flexShrink:0, background:T.ow, border:`2px solid ${T.gold}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem", boxShadow:"0 0 0 5px rgba(201,168,76,0.1)", position:"relative", zIndex:1 }} aria-hidden="true">{t.icon}</div>
                  <div style={{ paddingTop:"0.8rem", flex:1 }}>
                    <div className="ab-tl-year" style={{ position:"absolute", top:"50%", transform:"translateY(-50%)", right:"calc(100% + 12px)", fontFamily:"'Cormorant Garamond',serif", fontSize:"0.78rem", fontWeight:700, color:T.gold, whiteSpace:"nowrap" }}>{t.year}</div>
                    <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.2rem", fontWeight:700, color:T.td, marginBottom:"0.4rem" }}>{t.title}</div>
                    <div style={{ fontSize:"0.88rem", color:T.tb, lineHeight:1.7 }}>{t.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CERTIFICATIONS ── */}
        <section style={{ background:T.gd, padding:"clamp(3.5rem,8vh,6rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="cert-title">
          <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"0.4rem" }}>
              <SecLabel center>Credentials</SecLabel>
              <h2 id="cert-title" className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:400, lineHeight:1.1, color:T.w, animationDelay:"80ms" }}>
                Our <em style={{ fontStyle:"italic", color:T.gl2 }}>Certifications</em>
              </h2>
              <p className="ab-anim" style={{ fontSize:"clamp(0.92rem,1.4vw,1.02rem)", color:"rgba(255,255,255,0.7)", lineHeight:1.85, maxWidth:"560px", margin:"0.6rem auto 0", animationDelay:"130ms" }}>
                Every shipment is backed by internationally recognised certifications, ensuring seamless import clearance in any destination market.
              </p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:"1.5rem", marginTop:"2.5rem" }}>
              {CERTS.map((c,i) => (
                <div key={c.name} className="cert-card ab-anim" style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(201,168,76,0.15)", borderRadius:"16px", padding:"1.6rem", display:"flex", flexDirection:"column", gap:"0.8rem", transition:"all .25s", animationDelay:`${100+i*70}ms` }}>
                  <div style={{ fontSize:"1.8rem" }} aria-hidden="true">{c.icon}</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.1rem", fontWeight:700, color:T.w }}>{c.name}</div>
                  <div style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.55)", lineHeight:1.65 }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TEAM ── */}
        <section style={{ padding:"clamp(3.5rem,8vh,6rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="team-title">
          <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"0.4rem" }}>
              <SecLabel center>The People Behind the Brand</SecLabel>
              <h2 id="team-title" className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:400, lineHeight:1.1, color:T.td, animationDelay:"80ms" }}>
                Our <em style={{ fontStyle:"italic", color:T.gf }}>Leadership Team</em>
              </h2>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"2rem", marginTop:"2.5rem" }}>
              {TEAM.map((m,i) => (
                <article key={m.name} className="team-card ab-anim" aria-label={`${m.name} — ${m.role}`} style={{ background:T.w, borderRadius:"18px", border:`1px solid ${T.bdr}`, boxShadow:"0 4px 20px rgba(26,61,43,0.08)", overflow:"hidden", transition:"all .3s cubic-bezier(0.4,0,0.2,1)", animationDelay:`${100+i*100}ms` }}>
                  <div style={{ height:"180px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"4rem", background:m.bg, position:"relative", overflow:"hidden" }} aria-hidden="true">
                    {m.emoji}
                    <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"60px", background:`linear-gradient(to top,${T.w},transparent)` }}/>
                  </div>
                  <div style={{ padding:"1.4rem" }}>
                    <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.2rem", fontWeight:700, color:T.td }}>{m.name}</div>
                    <div style={{ fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:T.gm, marginTop:"3px" }}>{m.role}</div>
                    <p style={{ fontSize:"0.84rem", color:T.tb, lineHeight:1.65, marginTop:"0.8rem" }}>{m.bio}</p>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:"0.4rem", marginTop:"0.9rem" }} aria-label="Expertise">
                      {m.tags.map(tag => <span key={tag} style={{ padding:"3px 10px", borderRadius:"12px", fontSize:"0.65rem", fontWeight:600, background:T.gp, color:T.gf, border:"1px solid rgba(64,145,108,0.2)" }}>{tag}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ background:T.gpa, padding:"clamp(3rem,7vh,5rem) clamp(1.5rem,6vw,5rem)", textAlign:"center" }} aria-label="Call to action">
          <div style={{ maxWidth:"640px", margin:"0 auto" }}>
            <SecLabel center>Ready to Partner?</SecLabel>
            <h2 className="ab-anim" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,4vw,3rem)", fontWeight:400, lineHeight:1.1, color:T.gd, marginBottom:"1rem", animationDelay:"80ms" }}>
              Let us Build Something<br/><em style={{ fontStyle:"italic", color:T.gf }}>Lasting Together</em>
            </h2>
            <p className="ab-anim" style={{ fontSize:"0.98rem", color:T.tb, lineHeight:1.75, marginBottom:"2rem", animationDelay:"140ms" }}>
              Whether you are a first-time buyer or looking to establish a long-term supply agreement, our team is ready to tailor the right solution — from FOB to door-to-door delivery.
            </p>
            <div className="ab-anim" style={{ display:"flex", justifyContent:"center", flexWrap:"wrap", gap:"1rem", animationDelay:"200ms" }}>
              <a href="/contact" className="btn-p" style={{ padding:"14px 32px", borderRadius:"8px", background:`linear-gradient(135deg,${T.gd},${T.gf})`, color:T.w, fontWeight:700, fontSize:"0.9rem", letterSpacing:"0.06em", textTransform:"uppercase", textDecoration:"none", boxShadow:"0 4px 18px rgba(26,61,43,0.25)", transition:"all .25s" }}>Request a Quote →</a>
              <a href="/products" className="btn-s" style={{ padding:"14px 32px", borderRadius:"8px", border:`1.5px solid ${T.gd}`, color:T.gd, fontWeight:600, fontSize:"0.9rem", textDecoration:"none", transition:"all .25s" }}>Browse Our Products</a>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer>
          <div role="list" aria-label="Certifications" style={{ background:T.gd, padding:"clamp(1.5rem,4vh,2.5rem) clamp(1.5rem,6vw,5rem)", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"2rem" }}>
            {[["🏛️","NAFDAC Certified"],["🌿","Phytosanitary Approved"],["📦","ISO Packaging"],["🚢","Port of Lagos Licensed"],["🛡️","Export Insured"]].map(([icon,text]) => (
              <div key={text} role="listitem" style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                <span style={{ fontSize:"1.2rem" }}>{icon}</span>
                <span style={{ fontSize:"0.78rem", fontWeight:600, color:"rgba(255,255,255,0.75)" }}>{text}</span>
              </div>
            ))}
          </div>
          <div style={{ background:"#0d1e14", color:"rgba(255,255,255,0.4)", textAlign:"center", padding:"1.2rem", fontSize:"0.75rem", letterSpacing:"0.06em" }}>
            © 2025 AgroExport Nigeria &nbsp;·&nbsp; All Rights Reserved &nbsp;·&nbsp;
            <a href="/privacy" style={{ color:T.gl2, textDecoration:"none" }}>Privacy Policy</a>
            &nbsp;·&nbsp;
            <a href="/contact" style={{ color:T.gl2, textDecoration:"none" }}>Contact Us</a>
          </div>
        </footer>

      </div>
    </>
  );
}

/* ═══════════════════════════ ERROR BOUNDARY ═════════════════ */
class AboutErrorBoundary extends Component {
  constructor(p) { super(p); this.state = { hasError:false }; }
  static getDerivedStateFromError() { return { hasError:true }; }
  componentDidCatch(e,i) { console.error("[AboutPage Error]",e,i); }
  render() {
    if (this.state.hasError) return (
      <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"1rem", textAlign:"center", padding:"2rem", background:T.ow, fontFamily:"'Outfit',sans-serif" }}>
        <span style={{ fontSize:"3rem" }}>🌿</span>
        <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.8rem", color:T.gd }}>Page failed to load</h2>
        <p style={{ color:T.tm, maxWidth:"360px", lineHeight:1.65 }}>Something went wrong loading the About page. Please refresh or contact us directly.</p>
        <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", justifyContent:"center" }}>
          <button onClick={()=>this.setState({hasError:false})} style={{ padding:"10px 24px", borderRadius:"8px", background:T.gd, color:T.w, fontWeight:700, border:"none", cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>Reload Page</button>
          <a href="/contact" style={{ padding:"10px 24px", borderRadius:"8px", border:`1.5px solid ${T.gd}`, color:T.gd, fontWeight:600, textDecoration:"none" }}>Contact Us</a>
        </div>
      </div>
    );
    return this.props.children;
  }
}

/* ═══════════════════════════ EXPORT ═════════════════════════ */
export default function AboutPage() {
  return <AboutErrorBoundary><AboutPageInner /></AboutErrorBoundary>;
}