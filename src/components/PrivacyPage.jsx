"use client";

import { useState, useEffect, useRef, Component } from "react";

/* ══════════ TOKENS ══════════ */
const T = {
  gd:"#1a3d2b", gf:"#2d6a4f", gm:"#40916c", gl:"#74c69d", gp:"#e8f5ee",
  gold:"#c9a84c", gl2:"#e8c97a", gpa:"#fdf6e3",
  w:"#ffffff", ow:"#f7faf8", td:"#0f2318", tb:"#2c4a38", tm:"#6b8f7a",
  bdr:"rgba(45,106,79,0.15)",
};

/* ══════════ POLICY SECTIONS DATA ══════════ */
const SECTIONS = [
  {
    id:"s1", num:"01", icon:"🌿", title:"Who We Are",
    content: () => (
      <>
        <p>
          <strong>Sunray Global Agro Ltd</strong> ("we", "us", "our") is a Nigerian agricultural commodity export company registered and operating in Lagos, Nigeria. We source, process and export premium agro-commodities — including sesame seeds, cashew nuts, cocoa beans, palm kernel oil, ginger and other products — to buyers across 50+ countries worldwide.
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", margin:"1rem 0" }}>
          {[
            ["Company Name","Sunray Global Agro Ltd"],
            ["Country of Registration","Nigeria (Lagos)"],
            ["Website","www.sunrayglobalagro.com"],
            ["Data Contact","exports@sunrayglobalagro.com"],
          ].map(([label,val]) => (
            <div key={label} style={{ background:T.ow, border:`1px solid ${T.bdr}`, borderRadius:"10px", padding:"1rem 1.2rem" }}>
              <div style={{ fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", color:T.tm, marginBottom:"3px" }}>{label}</div>
              <div style={{ fontSize:"0.88rem", fontWeight:600, color:T.td }}>{val}</div>
            </div>
          ))}
        </div>
        <p>For the purposes of this policy, Sunray Global Agro Ltd is the <strong>data controller</strong> — meaning we determine how and why your personal data is processed.</p>
      </>
    ),
  },
  {
    id:"s2", num:"02", icon:"📋", title:"Information We Collect",
    content: () => (
      <>
        <p>We collect personal information only when you actively provide it or when it is generated through your use of our website. We do <strong>not</strong> collect sensitive personal data such as health information, financial account details or government ID numbers.</p>
        <p><strong>Information you provide directly:</strong></p>
        <PolicyList items={[
          "Full name and job title",
          "Company or organisation name",
          "Email address and telephone / WhatsApp number",
          "Country of residence or business",
          "Product enquiry details, quantities, shipping preferences and messages submitted through our contact or quote form",
          "Email address submitted via our newsletter subscription form",
        ]}/>
        <p style={{ marginTop:"1rem" }}><strong>Information collected automatically:</strong></p>
        <PolicyList items={[
          "IP address and approximate geographic location (country/city level)",
          "Browser type and device information",
          "Pages visited, time spent on pages and navigation patterns",
          "Referral source (how you found our website)",
          "Cookie identifiers (see Section 9)",
        ]}/>
        <HighlightBox>
          <strong>Note:</strong> We do not collect payment card details, bank account numbers or any financial credentials through our website. All payment arrangements are handled securely offline through agreed trade finance instruments (LC, TT, etc.).
        </HighlightBox>
      </>
    ),
  },
  {
    id:"s3", num:"03", icon:"⚙️", title:"How We Use Your Information",
    content: () => (
      <>
        <p>We use the information we collect for the following purposes:</p>
        <PolicyList items={[
          ["To respond to enquiries and process quote requests", "when you submit our contact or quote form, we use your details to prepare and send a formal quotation and to communicate throughout the order process."],
          ["To fulfil export orders", "your name, company details and shipping information are required to prepare commercial invoices, packing lists, Bills of Lading and other shipping documentation."],
          ["To send the newsletter", "if you subscribe, we use your email to send periodic updates about products, market information and news. You can unsubscribe at any time."],
          ["To improve our website", "anonymised usage data helps us understand how visitors use the site so we can improve content and user experience."],
          ["To comply with legal obligations", "Nigerian export regulations, customs requirements and international trade law may require us to retain certain business records."],
          ["To protect our legitimate business interests", "including preventing fraud, maintaining the security of our systems and enforcing our terms of business."],
        ]}/>
        <p>We will <strong>never</strong> sell, rent or trade your personal information to third parties for marketing purposes.</p>
      </>
    ),
  },
  {
    id:"s4", num:"04", icon:"⚖️", title:"Legal Basis for Processing",
    content: () => (
      <>
        <p>We process your personal data under the following legal bases in accordance with Nigeria's Data Protection Act 2023 (NDPA) and, where applicable to international buyers, the EU General Data Protection Regulation (GDPR):</p>
        <PolicyList items={[
          ["Contractual necessity", "processing required to perform a contract with you or to take steps at your request before entering a contract (e.g., preparing a quotation or processing an order)."],
          ["Legitimate interests", "processing that is in our legitimate business interests and does not override your rights (e.g., improving our website, fraud prevention, business communications)."],
          ["Consent", "where you have given explicit consent, such as subscribing to our newsletter. You may withdraw consent at any time."],
          ["Legal obligation", "processing required to comply with Nigerian export regulations, tax law or other applicable legal requirements."],
        ]}/>
      </>
    ),
  },
  {
    id:"s5", num:"05", icon:"🤝", title:"Sharing Your Information",
    content: () => (
      <>
        <p>We do not sell your personal data. We may share your information with the following parties only where necessary:</p>
        <PolicyList items={[
          ["Chimert Concept and Logistics Ltd", "our certified logistics partner who handles port clearance, shipping documentation and regulatory compliance. Your details are shared solely to execute your order."],
          ["Shipping lines and freight carriers", "required for Bill of Lading issuance and freight booking."],
          ["Nigerian regulatory authorities", "including NAFDAC, Nigeria Customs Service and port authorities, as required by Nigerian export law."],
          ["Pre-shipment inspection companies", "such as SGS or Bureau Veritas, who require consignment details to conduct quality inspections."],
          ["Email and CRM service providers", "third-party software used to manage newsletter subscriptions and business communications, bound by data processing agreements."],
          ["Legal and professional advisers", "where required to seek legal, financial or compliance advice."],
          ["Law enforcement or regulatory authorities", "where we are legally required to disclose information by a court order, government authority or applicable law."],
        ]}/>
        <p>All third parties with whom we share personal data are required to handle it securely and in accordance with applicable law.</p>
      </>
    ),
  },
  {
    id:"s6", num:"06", icon:"🌍", title:"International Data Transfers",
    content: () => (
      <>
        <p>As an international exporter serving buyers in over 50 countries, the nature of our business means that some of your personal information may be transferred to, and processed in, countries outside Nigeria — including Europe, the Middle East, Asia and the Americas.</p>
        <p>When we transfer personal data internationally, we take appropriate steps to ensure it remains protected to at least the same standard as required under Nigerian law, including:</p>
        <PolicyList items={[
          "Transferring data only to countries that provide adequate data protection",
          "Using contractual clauses that require recipients to protect the data",
          "Sharing only the minimum data necessary for the specific business purpose",
        ]}/>
        <p>For EU-based buyers, transfers are conducted in compliance with GDPR Chapter V requirements.</p>
      </>
    ),
  },
  {
    id:"s7", num:"07", icon:"🗄️", title:"Data Retention",
    content: () => (
      <>
        <p>We retain personal data only for as long as necessary for the purpose it was collected, or as required by law:</p>
        <PolicyList items={[
          ["Quote requests and enquiries", "retained for 2 years from the date of last contact, then securely deleted unless an order resulted."],
          ["Active buyer / order records", "retained for 7 years from the date of the last transaction, in accordance with Nigerian business and tax record-keeping requirements."],
          ["Shipping and export documentation", "retained for 7 years as required by Nigerian Customs and export regulations."],
          ["Newsletter subscribers", "retained until you unsubscribe, after which your email is removed within 30 days."],
          ["Website analytics data", "retained in anonymised form for up to 2 years for website improvement purposes."],
        ]}/>
        <p>When data is no longer needed, it is securely deleted or anonymised.</p>
      </>
    ),
  },
  {
    id:"s8", num:"08", icon:"🛡️", title:"Your Rights",
    content: () => (
      <>
        <p>Depending on your country of residence, you may have the following rights regarding your personal data:</p>
        <PolicyList items={[
          ["Right of access", "you may request a copy of the personal data we hold about you."],
          ["Right to rectification", "you may ask us to correct inaccurate or incomplete data."],
          ["Right to erasure", "you may request that we delete your personal data where there is no longer a lawful basis for us to hold it."],
          ["Right to restrict processing", "you may ask us to pause processing of your data in certain circumstances."],
          ["Right to data portability", "where processing is based on consent or contract, you may request your data in a structured, machine-readable format."],
          ["Right to object", "you may object to processing based on our legitimate interests, including direct marketing."],
          ["Right to withdraw consent", "where processing is based on consent (e.g., the newsletter), you may withdraw it at any time."],
        ]}/>
        <HighlightBox>
          To exercise any of these rights, please contact us at <strong>exports@sunrayglobalagro.com</strong>. We will respond within <strong>30 days</strong>. We may need to verify your identity before processing your request.
        </HighlightBox>
        <p>If you are an EU/EEA resident and believe we have not handled your data lawfully, you have the right to lodge a complaint with your local data protection authority.</p>
      </>
    ),
  },
  {
    id:"s9", num:"09", icon:"🍪", title:"Cookies & Tracking Technologies",
    content: () => (
      <>
        <p>Our website uses cookies and similar technologies to improve your browsing experience and help us understand how visitors use the site.</p>
        <PolicyList items={[
          ["Essential cookies", "necessary for the website to function correctly (e.g., session management). These cannot be disabled."],
          ["Analytics cookies", "used to collect anonymised data about how visitors use our website (e.g., pages visited, time on site). We may use Google Analytics for this purpose."],
          ["Functional cookies", "remember your preferences to improve your experience on return visits."],
        ]}/>
        <p>We do <strong>not</strong> use advertising or tracking cookies for targeted advertisements. You can control or disable non-essential cookies through your browser settings. Note that disabling cookies may affect website functionality.</p>
      </>
    ),
  },
  {
    id:"s10", num:"10", icon:"🔐", title:"Security of Your Data",
    content: () => (
      <>
        <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, alteration or disclosure, including:</p>
        <PolicyList items={[
          "Secure HTTPS encryption on our website",
          "Restricted access to personal data on a need-to-know basis",
          "Secure email and file storage practices",
          "Regular review of our data handling procedures",
        ]}/>
        <p>However, no method of internet transmission or electronic storage is 100% secure. In the event of a data breach likely to risk your rights and freedoms, we will notify you and the appropriate authorities as required by law.</p>
      </>
    ),
  },
  {
    id:"s11", num:"11", icon:"🔗", title:"Third-Party Links",
    content: () => (
      <>
        <p>Our website may contain links to third-party websites, social media platforms (such as LinkedIn, WhatsApp or Instagram) or external resources provided for your convenience.</p>
        <p>We are not responsible for the privacy practices or content of any third-party websites. We encourage you to read their privacy policies. This Privacy Policy applies solely to information collected by Sunray Global Agro Ltd through our own website and business activities.</p>
      </>
    ),
  },
  {
    id:"s12", num:"12", icon:"👶", title:"Children's Privacy",
    content: () => (
      <>
        <p>Our website and services are intended for business use by adults only. We do not knowingly collect personal data from anyone under the age of 18. Our products and services are B2B in nature and are not directed at children.</p>
        <p>If we become aware that we have inadvertently collected personal data from a child under 18, we will take immediate steps to delete that data from our records.</p>
      </>
    ),
  },
  {
    id:"s13", num:"13", icon:"🔄", title:"Updates to This Policy",
    content: () => (
      <>
        <p>We may update this Privacy Policy from time to time to reflect changes in our business practices, legal requirements or data handling procedures. When we make significant changes, we will update the "Last Updated" date at the top of this page.</p>
        <p>We encourage you to review this policy periodically. Your continued use of our website after any changes constitutes your acceptance of the updated policy. If changes are material, we will make reasonable efforts to notify you directly.</p>
      </>
    ),
  },
  {
    id:"s14", num:"14", icon:"✉️", title:"Contact Us",
    content: () => (
      <>
        <p>If you have any questions, concerns or requests regarding this Privacy Policy or the way we handle your personal data, please contact us. We take all privacy enquiries seriously and will respond promptly.</p>
        <div style={{ background:`linear-gradient(135deg,${T.gd},${T.gf})`, borderRadius:"14px", padding:"1.6rem", position:"relative", overflow:"hidden", marginTop:"0.8rem" }}>
          <div aria-hidden="true" style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 70% 70% at 10% 30%,rgba(64,145,108,0.3) 0%,transparent 60%)" }}/>
          <div style={{ position:"relative", zIndex:1 }}>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.1rem", fontWeight:700, color:T.w, marginBottom:"0.8rem" }}>Data &amp; Privacy Enquiries</div>
            {[
              { icon:"📧", text: <span>Email: <a href="mailto:exports@sunrayglobalagro.com" style={{ color:T.gl2, textDecoration:"none" }}>exports@sunrayglobalagro.com</a></span> },
              { icon:"📱", text: <span>WhatsApp / Phone: <a href="tel:+2348000000000" style={{ color:T.gl2, textDecoration:"none" }}>+234 800 000 0000</a></span> },
              { icon:"📍", text: "Plot 12, Export Free Trade Zone, Lagos, Nigeria" },
              { icon:"⏱️", text: "Response time: Within 30 days of receipt" },
            ].map((r,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:"10px", fontSize:"0.85rem", color:"rgba(255,255,255,0.75)", marginBottom:"0.6rem" }}>
                <div style={{ width:"28px", height:"28px", borderRadius:"7px", background:"rgba(201,168,76,0.15)", border:"1px solid rgba(201,168,76,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.8rem", flexShrink:0 }} aria-hidden="true">{r.icon}</div>
                {r.text}
              </div>
            ))}
          </div>
        </div>
      </>
    ),
  },
];

/* ══════════ HELPER COMPONENTS ══════════ */
function PolicyList({ items }) {
  return (
    <ul style={{ listStyle:"none", padding:0, display:"flex", flexDirection:"column", gap:"0.55rem", margin:"0.8rem 0 1rem" }}>
      {items.map((item, i) => (
        <li key={i} style={{ display:"flex", alignItems:"flex-start", gap:"10px", fontSize:"0.9rem", color:T.tb, lineHeight:1.65 }}>
          <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:T.gold, flexShrink:0, marginTop:"8px" }}/>
          {Array.isArray(item) ? <span><strong style={{ color:T.td }}>{item[0]}</strong> — {item[1]}</span> : item}
        </li>
      ))}
    </ul>
  );
}

function HighlightBox({ children }) {
  return (
    <div style={{ background:T.gpa, border:`1px solid rgba(201,168,76,0.25)`, borderLeft:`3px solid ${T.gold}`, borderRadius:"0 10px 10px 0", padding:"1rem 1.4rem", margin:"1rem 0", fontSize:"0.88rem", color:T.tb, lineHeight:1.72 }}>
      {children}
    </div>
  );
}

/* ══════════ CSS ══════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');

@keyframes fade-up { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
.pp-anim { opacity:0; animation:fade-up 0.6s ease both; animation-play-state:paused; }
.pp-vis  { animation-play-state:running!important; opacity:1; }

.toc-link { display:flex; align-items:center; gap:8px; padding:6px 10px; border-radius:7px; font-size:0.8rem; font-weight:500; color:${T.tb}; text-decoration:none; transition:all .2s; line-height:1.35; }
.toc-link:hover { background:${T.gp}; color:${T.gf}; }
.toc-link.pp-active { background:${T.gp}; color:${T.gf}; font-weight:600; }
.toc-link.pp-active .toc-num { background:${T.gd}; color:${T.w}; }

.btn-p:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(26,61,43,0.3)!important; }

@media(max-width:900px){
  .pp-layout { grid-template-columns:1fr!important; }
  .pp-toc    { position:static!important; margin-bottom:1.5rem; }
  .pp-info-grid { grid-template-columns:1fr!important; }
}
`;

/* ══════════ SCROLL REVEAL ══════════ */
function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    try {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("pp-vis"); io.unobserve(en.target); } });
      }, { threshold: 0.08 });
      ref.current.querySelectorAll(".pp-anim").forEach(el => io.observe(el));
      return () => io.disconnect();
    } catch(e) {
      ref.current?.querySelectorAll(".pp-anim").forEach(el => { el.style.opacity = "1"; el.style.animation = "none"; });
      console.error("[ScrollReveal]", e);
    }
  }, [ref]);
}

/* ══════════ TOC ACTIVE TRACKING ══════════ */
function useTocActive(setActive) {
  useEffect(() => {
    try {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
      }, { rootMargin:"-80px 0px -60% 0px" });
      document.querySelectorAll(".pp-sec").forEach(s => io.observe(s));
      return () => io.disconnect();
    } catch(e) { console.error("[TOC]", e); }
  }, [setActive]);
}

/* ══════════ PAGE INNER ══════════ */
function PrivacyPageInner() {
  const pageRef = useRef(null);
  const [activeId, setActiveId] = useState("s1");
  useReveal(pageRef);
  useTocActive(setActiveId);

  return (
    <>
      <style>{CSS}</style>
      <div ref={pageRef} style={{ fontFamily:"'Outfit',sans-serif", background:T.ow, color:T.td, overflowX:"hidden" }}>

        {/* HERO */}
        <section style={{ position:"relative", background:T.gd, overflow:"hidden", padding:"clamp(3.5rem,8vh,6rem) clamp(1.5rem,6vw,5rem)" }} aria-labelledby="pp-title">
          <div aria-hidden="true" style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 55% 70% at 5% 60%,rgba(64,145,108,0.3) 0%,transparent 55%),radial-gradient(ellipse 40% 50% at 95% 10%,rgba(201,168,76,0.1) 0%,transparent 50%)" }}/>
          <div aria-hidden="true" style={{ position:"absolute", inset:0, opacity:0.03, backgroundImage:"repeating-linear-gradient(-55deg,transparent,transparent 40px,rgba(201,168,76,1) 40px,rgba(201,168,76,1) 41px)" }}/>

          <div style={{ position:"relative", zIndex:2, maxWidth:"760px" }}>
            <nav aria-label="Breadcrumb" style={{ display:"flex", alignItems:"center", gap:"8px", fontSize:"0.72rem", fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.5)", marginBottom:"1.4rem" }}>
              <a href="/" style={{ color:T.gold, textDecoration:"none" }}>Home</a>
              <span aria-hidden="true" style={{ color:"rgba(255,255,255,0.3)" }}>›</span>
              <span aria-current="page">Privacy Policy</span>
            </nav>
            <div style={{ display:"inline-flex", alignItems:"center", gap:"10px", fontSize:"0.7rem", fontWeight:600, letterSpacing:"0.16em", textTransform:"uppercase", color:T.gold, marginBottom:"1rem" }}>
              <span style={{ width:"32px", height:"1px", background:T.gold }}/>Legal &amp; Compliance
            </div>
            <h1 id="pp-title" style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2.4rem,5vw,4rem)", fontWeight:400, lineHeight:1.05, color:T.w, marginBottom:"1.2rem" }}>
              Privacy Policy &amp;<br/><em style={{ fontStyle:"italic", color:T.gl2 }}>Data Protection</em>
            </h1>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"1.4rem", marginTop:"1.4rem" }}>
              {["Sunray Global Agro Ltd","Effective: 1 January 2025","Last Updated: 1 March 2025"].map(m => (
                <div key={m} style={{ display:"flex", alignItems:"center", gap:"8px", fontSize:"0.8rem", color:"rgba(255,255,255,0.6)" }}>
                  <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:T.gold }}/>
                  {m}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div aria-hidden="true" style={{ height:"4px", background:`linear-gradient(90deg,${T.gd},${T.gold},${T.gl2},${T.gold},${T.gd})` }}/>

        {/* PAGE LAYOUT */}
        <div className="pp-layout" style={{ display:"grid", gridTemplateColumns:"260px 1fr", gap:"3rem", maxWidth:"1140px", margin:"0 auto", padding:"clamp(2.5rem,6vh,5rem) clamp(1.5rem,5vw,4rem)", alignItems:"start" }}>

          {/* TABLE OF CONTENTS */}
          <aside aria-label="Table of contents">
            <nav className="pp-toc" style={{ position:"sticky", top:"88px", background:T.w, border:`1px solid ${T.bdr}`, borderRadius:"16px", padding:"1.6rem", boxShadow:"0 4px 20px rgba(26,61,43,0.07)" }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"0.85rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", color:T.gm, marginBottom:"1rem", display:"flex", alignItems:"center", gap:"8px" }}>
                Contents
                <span style={{ flex:1, height:"1px", background:T.bdr }}/>
              </div>
              <ul role="list" style={{ listStyle:"none", padding:0, display:"flex", flexDirection:"column", gap:"0.2rem" }}>
                {SECTIONS.map(s => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={`toc-link${activeId===s.id?" pp-active":""}`}>
                      <span className="toc-num" style={{ width:"20px", height:"20px", borderRadius:"6px", background:activeId===s.id ? T.gd : T.gp, fontSize:"0.62rem", fontWeight:800, color:activeId===s.id ? T.w : T.gm, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{s.num}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* CONTENT */}
          <main aria-label="Privacy policy content" style={{ minWidth:0 }}>

            {/* Last updated badge */}
            <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", background:T.gp, border:`1px solid rgba(64,145,108,0.2)`, borderRadius:"8px", padding:"8px 14px", fontSize:"0.78rem", fontWeight:600, color:T.gm, marginBottom:"1.6rem" }} role="note">
              🗓️ Last updated: 1 March 2025
            </div>

            {/* Intro highlight */}
            <HighlightBox>
              <strong>Your privacy matters to us.</strong> This Privacy Policy explains how Sunray Global Agro Ltd collects, uses, stores and protects your personal information when you visit our website, submit an enquiry or engage with us in the course of business. By using our website, you agree to the practices described in this policy.
            </HighlightBox>

            {/* Policy sections */}
            {SECTIONS.map((sec, i) => (
              <section
                key={sec.id}
                id={sec.id}
                className="pp-anim pp-sec"
                aria-labelledby={`${sec.id}-title`}
                style={{ background:T.w, border:`1px solid ${T.bdr}`, borderRadius:"18px", padding:"clamp(1.8rem,4vw,2.8rem)", marginBottom:"1.6rem", boxShadow:"0 2px 12px rgba(26,61,43,0.05)", scrollMarginTop:"90px", animationDelay:`${i * 60}ms` }}
              >
                <div style={{ display:"flex", alignItems:"flex-start", gap:"16px", marginBottom:"1.4rem", paddingBottom:"1.2rem", borderBottom:`1px solid ${T.bdr}` }}>
                  <div style={{ width:"44px", height:"44px", borderRadius:"11px", background:T.gp, border:`1px solid rgba(64,145,108,0.2)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem", flexShrink:0 }} aria-hidden="true">
                    {sec.icon}
                  </div>
                  <div>
                    <span style={{ fontSize:"0.68rem", fontWeight:800, letterSpacing:"0.12em", textTransform:"uppercase", color:T.gold, display:"block", marginBottom:"3px" }}>
                      Section {sec.num}
                    </span>
                    <h2 id={`${sec.id}-title`} style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(1.25rem,2.5vw,1.65rem)", fontWeight:400, lineHeight:1.15, color:T.td }}>
                      {sec.title}
                    </h2>
                  </div>
                </div>
                <div style={{ fontSize:"0.92rem", color:T.tb, lineHeight:1.85 }}>
                  {sec.content()}
                </div>
              </section>
            ))}

            {/* CTA */}
            <div className="pp-anim" style={{ background:T.gpa, border:`1px solid rgba(201,168,76,0.25)`, borderRadius:"18px", padding:"2rem", textAlign:"center", marginBottom:"1.6rem" }}>
              <h3 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.4rem", color:T.gd, marginBottom:"0.5rem" }}>Have a Trade Enquiry?</h3>
              <p style={{ fontSize:"0.88rem", color:T.tb, marginBottom:"1.2rem" }}>This page covers data privacy. If you'd like to discuss a product order or export quote, our team is ready to assist.</p>
              <a href="/contact" className="btn-p" style={{ padding:"12px 28px", borderRadius:"8px", background:`linear-gradient(135deg,${T.gd},${T.gf})`, color:T.w, fontWeight:700, fontSize:"0.88rem", letterSpacing:"0.06em", textTransform:"uppercase", textDecoration:"none", display:"inline-block", transition:"all .25s", boxShadow:"0 4px 16px rgba(26,61,43,0.2)" }}>
                Request a Quote →
              </a>
            </div>

          </main>
        </div>

        {/* FOOTER STRIP */}
        <footer>
          <div role="list" aria-label="Certifications" style={{ background:T.gd, padding:"clamp(1.5rem,4vh,2.5rem) clamp(1.5rem,6vw,5rem)", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"2rem" }}>
            {[["🏛️","NAFDAC Compliant"],["🌿","Phytosanitary Certified"],["🤝","Chimert Logistics Partner"],["🛡️","Cargo Insured"]].map(([icon,text]) => (
              <div key={text} role="listitem" style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                <span style={{ fontSize:"1.2rem" }}>{icon}</span>
                <span style={{ fontSize:"0.78rem", fontWeight:600, color:"rgba(255,255,255,0.75)" }}>{text}</span>
              </div>
            ))}
          </div>
          <div style={{ background:"#0d1e14", color:"rgba(255,255,255,0.4)", textAlign:"center", padding:"1.2rem", fontSize:"0.75rem", letterSpacing:"0.06em" }}>
            © 2025 Sunray Global Agro Ltd &nbsp;·&nbsp; All Rights Reserved &nbsp;·&nbsp;
            <a href="/privacy" style={{ color:T.gl2, textDecoration:"none", fontWeight:600 }}>Privacy Policy</a>
            &nbsp;·&nbsp;
            <a href="/contact" style={{ color:T.gl2, textDecoration:"none" }}>Contact Us</a>
          </div>
        </footer>

      </div>
    </>
  );
}

/* ══════════ ERROR BOUNDARY ══════════ */
class PrivacyErrorBoundary extends Component {
  constructor(p) { super(p); this.state = { hasError:false }; }
  static getDerivedStateFromError() { return { hasError:true }; }
  componentDidCatch(e, i) { console.error("[PrivacyPage Error]", e, i); }
  render() {
    if (this.state.hasError) return (
      <div style={{ minHeight:"60vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"1rem", textAlign:"center", padding:"2rem", fontFamily:"'Outfit',sans-serif", background:T.ow }}>
        <span style={{ fontSize:"3rem" }}>🌿</span>
        <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.8rem", color:T.gd }}>Page failed to load</h2>
        <p style={{ color:T.tm, maxWidth:"360px", lineHeight:1.65 }}>Something went wrong. Please refresh the page or contact us.</p>
        <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", justifyContent:"center" }}>
          <button onClick={() => this.setState({ hasError:false })} style={{ padding:"10px 24px", borderRadius:"8px", background:T.gd, color:T.w, fontWeight:700, border:"none", cursor:"pointer" }}>Reload</button>
          <a href="/contact" style={{ padding:"10px 24px", borderRadius:"8px", border:`1.5px solid ${T.gd}`, color:T.gd, fontWeight:600, textDecoration:"none" }}>Contact Us</a>
        </div>
      </div>
    );
    return this.props.children;
  }
}

/* ══════════ EXPORT ══════════ */
export default function PrivacyPage() {
  return <PrivacyErrorBoundary><PrivacyPageInner /></PrivacyErrorBoundary>;
}