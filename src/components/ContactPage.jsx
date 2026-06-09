"use client";

import { useState, useCallback, Component } from "react";
import Link from "next/link";

const T = {
  greenDeep:"#1a3d2b", greenForest:"#2d6a4f", greenMid:"#40916c",
  greenLight:"#74c69d", greenPale:"#e8f5ee", gold:"#c9a84c",
  goldLight:"#e8c97a", goldPale:"#fdf6e3", white:"#ffffff",
  offWhite:"#f7faf8", textDark:"#0f2318", textBody:"#2c4a38",
  textMuted:"#6b8f7a", border:"rgba(45,106,79,0.15)",
  errRed:"#c0392b", errBg:"#fdf0ee",
};

// ─── FIX: contact details as plain data — no JSX inside array literals ────────
// href: string → renders as <a> link | null → renders as plain text
const CONTACT_ITEMS = [
  { icon:"📧", label:"Email",            href:"mailto:exports@agroexportnigeria.com", value:"exports@agroexportnigeria.com" },
  { icon:"📱", label:"WhatsApp / Phone", href:"https://wa.me/2347074715870",          value:"+234 7074715870"               },
  { icon:"📍", label:"Office Address",   href:null, value:"Plot 12, Export Free Trade Zone, Lagos, Nigeria" },
  { icon:"🚢", label:"Port of Loading",  href:null, value:"Apapa Port, Lagos & Tin Can Island"              },
];

const PRODUCTS_LIST = [
  {value:"Sesame Seeds",label:"🌱 Sesame Seeds"},{value:"Cashew Nuts",label:"🥜 Cashew Nuts"},
  {value:"Cocoa Beans",label:"🍫 Cocoa Beans"},{value:"Palm Kernel Oil",label:"🌴 Palm Kernel Oil"},
  {value:"Hibiscus Flower",label:"🌺 Hibiscus Flower"},{value:"Soybean",label:"🫘 Soybean"},
  {value:"Tiger Nuts",label:"🥔 Tiger Nuts"},{value:"Ginger",label:"🫚 Dried Ginger"},
  {value:"Shea Butter",label:"🧴 Shea Butter"},{value:"Sorghum",label:"🌾 Sorghum"},
  {value:"Black-eyed Peas",label:"🫛 Black-eyed Peas"},{value:"Moringa Powder",label:"🌿 Moringa Powder"},
];

const SHIPPING_TERMS = [
  {value:"FOB",label:"FOB",desc:"Free On Board"},{value:"CIF",label:"CIF",desc:"Cost, Insurance & Freight"},
  {value:"EXW",label:"EXW",desc:"Ex-Works"},{value:"DAP",label:"DAP",desc:"Delivered At Place"},
];

const COUNTRIES = [
  {group:"Europe",items:["United Kingdom","Germany","France","Netherlands","Spain","Italy"]},
  {group:"Middle East",items:["United Arab Emirates","Saudi Arabia","Qatar","Kuwait"]},
  {group:"Asia",items:["China","India","Japan","South Korea","Vietnam"]},
  {group:"Americas",items:["United States","Canada","Brazil","Mexico"]},
  {group:"Africa",items:["South Africa","Ghana","Kenya","Egypt"]},
];

const TRUST_ITEMS = [
  "NAFDAC & Phytosanitary Certified","Flexible MOQs from 2 Metric Tons",
  "FOB, CIF, EXW, DAP Terms Available","Sea & Air Freight Options",
  "LC & TT Payment Accepted","Custom Packaging & Labelling","Pre-shipment Inspection Available",
];

const RESPONSE_TIMES = [
  {label:"Quote Response",value:"Within 24 hrs"},{label:"Sample Dispatch",value:"3–5 Business Days"},
  {label:"Order Lead Time",value:"7–14 Days"},{label:"Sea Freight Transit",value:"14–28 Days"},
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');
@keyframes fade-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes pop-in{from{transform:scale(0.5);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse-dot{0%,100%{box-shadow:0 0 4px #c9a84c}50%{box-shadow:0 0 12px #e8c97a}}
@keyframes pulse-grn{0%,100%{box-shadow:0 0 0 3px rgba(52,199,89,0.2)}50%{box-shadow:0 0 0 6px rgba(52,199,89,0.1)}}
.cf-inp:focus,.cf-sel:focus,.cf-txa:focus{border-color:#40916c!important;box-shadow:0 0 0 3px rgba(64,145,108,0.12)!important;background:#fff!important}
.cf-inp.cf-err,.cf-sel.cf-err,.cf-txa.cf-err{border-color:#c0392b!important;box-shadow:0 0 0 3px rgba(192,57,43,0.1)!important}
.cf-inp.cf-ok,.cf-sel.cf-ok{border-color:#40916c!important}
.rcard:has(input:checked){border-color:#40916c!important;background:#e8f5ee!important;box-shadow:0 0 0 3px rgba(64,145,108,0.12)!important}
.rcard:hover{border-color:#40916c!important;background:#e8f5ee!important}
.sub-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 28px rgba(26,61,43,0.4)!important}
.suc-btn:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(201,168,76,0.45)!important}
@media(max-width:960px){.cf-layout{grid-template-columns:1fr!important}.cf-sidebar{order:-1}}
@media(max-width:768px){.cf-row2{grid-template-columns:1fr!important}.cf-radios{flex-direction:column!important}.cf-checks{grid-template-columns:1fr 1fr!important}}
@media(max-width:420px){.cf-checks{grid-template-columns:1fr!important}}
`;

function Field({id,label,required,error,hint,children}){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
      <label htmlFor={id} style={{fontSize:"0.78rem",fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase",color:T.textBody}}>
        {label}{required&&<span style={{color:T.errRed,marginLeft:"3px"}} aria-label="required">*</span>}
      </label>
      {children}
      {hint&&<span style={{fontSize:"0.72rem",color:T.textMuted}}>{hint}</span>}
      {error&&<span role="alert" aria-live="polite" style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"0.72rem",color:T.errRed}}><span aria-hidden="true">⚠</span>{error}</span>}
    </div>
  );
}

const inputSty=(hasErr,hasOk)=>({
  width:"100%",padding:"11px 14px",
  border:`1.5px solid ${hasErr?T.errRed:hasOk?T.greenMid:T.border}`,
  borderRadius:"10px",fontFamily:"'Outfit',sans-serif",
  fontSize:"0.9rem",color:T.textDark,background:T.offWhite,
  outline:"none",appearance:"none",
  transition:"border-color 0.2s,box-shadow 0.2s,background 0.2s",
});

const selSty=(hasErr,hasOk)=>({
  ...inputSty(hasErr,hasOk),cursor:"pointer",
  backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b8f7a' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
  backgroundRepeat:"no-repeat",backgroundPosition:"right 14px center",paddingRight:"36px",
});

function SuccessScreen({refNo}){
  return(
    <div role="status" aria-live="polite" style={{display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",padding:"4rem 2rem",gap:"1rem"}}>
      <div style={{width:"80px",height:"80px",borderRadius:"50%",background:T.greenPale,border:"2px solid rgba(45,106,79,0.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",animation:"pop-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both"}} aria-hidden="true">✅</div>
      <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.8rem",fontWeight:700,color:T.textDark}}>Quote Request Sent!</h3>
      <p style={{fontSize:"0.92rem",color:T.textMuted,maxWidth:"340px",lineHeight:1.65}}>Our export team will review your request and respond within 24 business hours with a detailed quote.</p>
      <div style={{padding:"10px 20px",borderRadius:"8px",background:T.greenPale,border:"1px solid rgba(64,145,108,0.25)",fontSize:"0.82rem",fontWeight:700,color:T.greenForest,letterSpacing:"0.06em"}}>REF: {refNo}</div>
      <a href="/products" className="suc-btn" style={{padding:"11px 28px",borderRadius:"8px",background:`linear-gradient(135deg,${T.gold},${T.goldLight})`,color:T.greenDeep,fontWeight:700,fontSize:"0.88rem",textDecoration:"none",boxShadow:"0 3px 14px rgba(201,168,76,0.3)",transition:"all 0.22s"}}>Browse More Products</a>
    </div>
  );
}

function ContactFormInner(){
  const[fields,setFields]=useState({fullName:"",company:"",email:"",phone:"",country:"",enquiryType:"quote",products:[],qty:"",unit:"MT",shippingTerms:"FOB",message:""});
  const[errors,setErrors]=useState({});
  const[touched,setTouched]=useState({});
  const[status,setStatus]=useState("idle");
  const[refNo,setRefNo]=useState("");
  const[submitErrMsg,setSubmitErrMsg]=useState("Please correct the errors below before submitting.");
  const set=useCallback((k,v)=>setFields(f=>({...f,[k]:v})),[]);
  const touch=useCallback(k=>setTouched(t=>({...t,[k]:true})),[]);
  function toggleProduct(val){setFields(f=>({...f,products:f.products.includes(val)?f.products.filter(p=>p!==val):[...f.products,val]}));}
  function genRef(){return`AGX-${new Date().getFullYear()}-${Math.floor(Math.random()*9000)+1000}`;}
  const validate=useCallback(()=>{
    const e={};
    if(!fields.fullName.trim()||fields.fullName.trim().length<2)e.fullName="Please enter your full name.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))e.email="Please enter a valid email address.";
    const ph=fields.phone.replace(/[\s\-\(\)]/g,"");
    if(!/^\+?[0-9]{7,15}$/.test(ph))e.phone="Please enter a valid phone number.";
    if(!fields.country)e.country="Please select your country.";
    if(fields.products.length===0)e.products="Please select at least one product.";
    const qty=parseFloat(fields.qty);
    if(!fields.qty||isNaN(qty)||qty<=0)e.qty="Please enter a quantity greater than 0.";
    return e;
  },[fields]);
  function fieldErr(k){return touched[k]?errors[k]:undefined;}
  function fieldOk(k){return touched[k]&&!errors[k];}
  async function handleSubmit(e){
    e.preventDefault();
    const allTouched=Object.keys(fields).reduce((a,k)=>({...a,[k]:true}),{});
    setTouched(allTouched);
    const errs=validate();setErrors(errs);
    if(Object.keys(errs).length>0){setSubmitErrMsg("Please correct the errors below before submitting.");setStatus("error-form");return;}
    setStatus("loading");
    try{
      // ── REPLACE WITH YOUR API CALL ──
      // Formspree: await fetch('https://formspree.io/f/YOUR_ID',{method:'POST',body:JSON.stringify(fields),headers:{'Content-Type':'application/json','Accept':'application/json'}})
      // EmailJS:   await emailjs.send('SERVICE_ID','TEMPLATE_ID',fields)
      // Resend:    await fetch('/api/contact',{method:'POST',body:JSON.stringify(fields)})
      await new Promise(r=>setTimeout(r,1800));
      setRefNo(genRef());setStatus("success");
    }catch(err){
      console.error("[Contact Form Error]",err);
      setSubmitErrMsg("Network error. Please try again or email us at exports@agroexportnigeria.com");
      setStatus("error-form");
    }
  }
  const sharedInput=(k,extra={})=>({
    className:`cf-inp ${touched[k]&&errors[k]?"cf-err":""} ${fieldOk(k)?"cf-ok":""}`,
    style:inputSty(touched[k]&&!!errors[k],fieldOk(k)),
    value:fields[k],"aria-invalid":touched[k]&&!!errors[k]?"true":"false",...extra,
  });

  return(
    <>
      <style>{CSS}</style>
      <div style={{fontFamily:"'Outfit',sans-serif",background:T.offWhite,minHeight:"100vh",color:T.textDark}}>

        {/* ── BANNER ── */}
        <section aria-labelledby="pg-title" style={{position:"relative",background:T.greenDeep,overflow:"hidden",padding:"clamp(3rem,8vh,5rem) clamp(1.5rem,6vw,5rem) clamp(2.5rem,6vh,4rem)"}}>
          <div aria-hidden="true" style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 80% at 5% 50%,rgba(64,145,108,0.3) 0%,transparent 55%),radial-gradient(ellipse 40% 60% at 90% 20%,rgba(201,168,76,0.1) 0%,transparent 50%)"}}/>
          <div aria-hidden="true" style={{position:"absolute",inset:0,opacity:0.05,backgroundImage:"repeating-linear-gradient(-55deg,transparent,transparent 40px,rgba(201,168,76,1) 40px,rgba(201,168,76,1) 41px)"}}/>
          <div style={{position:"relative",zIndex:2}}>
            {/* ── FIX 1: breadcrumb — plain JSX, & escaped as &amp; ── */}
            <nav aria-label="Breadcrumb" style={{display:"flex",alignItems:"center",gap:"8px",fontSize:"0.72rem",fontWeight:500,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.5)",marginBottom:"1rem"}}>
              <Link href="/" style={{color:T.gold,textDecoration:"none"}}>Home</Link>
              <span aria-hidden="true" style={{color:"rgba(255,255,255,0.3)"}}>›</span>
              <span aria-current="page">Contact &amp; Quote</span>
            </nav>

            <h1 id="pg-title" style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(2.2rem,5vw,4rem)",fontWeight:700,lineHeight:1.05,color:T.white}}>
              Request a <em style={{fontStyle:"italic",color:T.goldLight}}>Quote</em><br/>or Get in Touch
            </h1>
            <p style={{fontSize:"clamp(0.88rem,1.4vw,1rem)",color:"rgba(255,255,255,0.7)",maxWidth:"500px",lineHeight:1.7,marginTop:"0.8rem"}}>
              Fill in the form and our export team will respond within 24 hours with pricing, availability and shipping options tailored to your requirements.
            </p>
          </div>
        </section>

        {/* ── LAYOUT ── */}
        <main>
          <div className="cf-layout" style={{display:"grid",gridTemplateColumns:"1fr 400px",gap:"3rem",padding:"clamp(2.5rem,6vh,4rem) clamp(1.5rem,6vw,5rem)",maxWidth:"1280px",margin:"0 auto"}}>

            {/* FORM CARD */}
            <div style={{background:T.white,borderRadius:"20px",border:`1px solid ${T.border}`,boxShadow:"0 8px 32px rgba(26,61,43,0.09)",overflow:"hidden",animation:"fade-up 0.6s 0.1s both"}}>
              <div style={{padding:"2rem 2rem 1.5rem",borderBottom:`1px solid ${T.border}`,background:"linear-gradient(135deg,rgba(26,61,43,0.03),rgba(201,168,76,0.04))"}}>
                <div style={{display:"inline-flex",alignItems:"center",gap:"7px",padding:"4px 14px",borderRadius:"20px",border:"1px solid rgba(201,168,76,0.35)",background:"rgba(201,168,76,0.08)",fontSize:"0.68rem",fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:T.gold,marginBottom:"0.8rem"}}>
                  <span style={{width:"6px",height:"6px",borderRadius:"50%",background:T.gold,animation:"pulse-dot 2s infinite"}}/>Export Enquiry Form
                </div>
                <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.8rem",fontWeight:700,color:T.textDark,lineHeight:1.15}}>Tell Us What You Need</h2>
                <p style={{fontSize:"0.88rem",color:T.textMuted,marginTop:"0.4rem",lineHeight:1.6}}>Fields marked <span style={{color:T.errRed}}>*</span> are required.</p>
              </div>
              <div style={{padding:"2rem"}}>
                {status==="success"?<SuccessScreen refNo={refNo}/>:(
                  <form onSubmit={handleSubmit} noValidate aria-label="Quote request form">
                    {status==="error-form"&&(
                      <div role="alert" aria-live="assertive" style={{display:"flex",alignItems:"flex-start",gap:"10px",padding:"14px 18px",borderRadius:"10px",marginBottom:"1.4rem",background:T.errBg,color:T.errRed,border:"1px solid rgba(192,57,43,0.25)",fontSize:"0.88rem",fontWeight:500,lineHeight:1.5}}>
                        <span aria-hidden="true" style={{fontSize:"1.1rem",flexShrink:0}}>⚠️</span><span>{submitErrMsg}</span>
                      </div>
                    )}
                    {/* Name + Company */}
                    <div className="cf-row2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.2rem",marginBottom:"1.2rem"}}>
                      <Field id="fullName" label="Full Name" required error={fieldErr("fullName")}>
                        <input id="fullName" type="text" autoComplete="name" placeholder="e.g. John Adeyemi" aria-required="true"
                          {...sharedInput("fullName",{onChange:e=>{set("fullName",e.target.value);if(touched.fullName)setErrors(v=>({...v,...validate()}));},onBlur:()=>{touch("fullName");setErrors(v=>({...v,...validate()}));}})}/>
                      </Field>
                      <Field id="company" label="Company / Organisation">
                        <input id="company" type="text" autoComplete="organization" placeholder="e.g. Global Spice Ltd" className="cf-inp" style={inputSty(false,false)} value={fields.company} onChange={e=>set("company",e.target.value)}/>
                      </Field>
                    </div>
                    {/* Email + Phone */}
                    <div className="cf-row2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.2rem",marginBottom:"1.2rem"}}>
                      <Field id="email" label="Email Address" required error={fieldErr("email")}>
                        <input id="email" type="email" autoComplete="email" placeholder="you@company.com" aria-required="true"
                          {...sharedInput("email",{onChange:e=>set("email",e.target.value),onBlur:()=>{touch("email");setErrors(v=>({...v,...validate()}));}})}/>
                      </Field>
                      <Field id="phone" label="Phone / WhatsApp" required error={fieldErr("phone")}>
                        <input id="phone" type="tel" autoComplete="tel" placeholder="+44 7700 900000" aria-required="true"
                          {...sharedInput("phone",{onChange:e=>set("phone",e.target.value),onBlur:()=>{touch("phone");setErrors(v=>({...v,...validate()}));}})}/>
                      </Field>
                    </div>
                    {/* Country + Type */}
                    <div className="cf-row2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.2rem",marginBottom:"1.2rem"}}>
                      <Field id="country" label="Your Country" required error={fieldErr("country")}>
                        <select id="country" className={`cf-sel ${touched.country&&errors.country?"cf-err":""} ${fieldOk("country")?"cf-ok":""}`}
                          style={selSty(touched.country&&!!errors.country,fieldOk("country"))} value={fields.country} aria-required="true"
                          onChange={e=>{set("country",e.target.value);touch("country");setErrors(v=>({...v,...validate()}));}}>
                          <option value="">— Select country —</option>
                          {COUNTRIES.map(g=><optgroup key={g.group} label={g.group}>{g.items.map(c=><option key={c}>{c}</option>)}</optgroup>)}
                          <option>Other</option>
                        </select>
                      </Field>
                      <Field id="enquiryType" label="Enquiry Type">
                        <select id="enquiryType" className="cf-sel" style={selSty(false,false)} value={fields.enquiryType} onChange={e=>set("enquiryType",e.target.value)}>
                          <option value="quote">Price Quote</option><option value="sample">Product Samples</option>
                          <option value="partnership">Long-term Partnership</option><option value="shipping">Shipping Information</option>
                          <option value="general">General Enquiry</option>
                        </select>
                      </Field>
                    </div>
                    {/* Products */}
                    <div style={{marginBottom:"1.2rem"}}>
                      <div style={{fontSize:"0.78rem",fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase",color:T.textBody,marginBottom:"6px"}}>
                        Products of Interest <span style={{color:T.errRed}} aria-label="required">*</span>
                      </div>
                      <div className="cf-checks" role="group" aria-label="Select products" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))",gap:"0.6rem"}}>
                        {PRODUCTS_LIST.map(p=>(
                          <label key={p.value} style={{display:"flex",alignItems:"center",gap:"8px",cursor:"pointer"}}>
                            <input type="checkbox" checked={fields.products.includes(p.value)} onChange={()=>{toggleProduct(p.value);touch("products");setErrors(v=>({...v,...validate()}));}} style={{width:"16px",height:"16px",accentColor:T.greenMid,cursor:"pointer",flexShrink:0}}/>
                            <span style={{fontSize:"0.84rem",color:T.textBody}}>{p.label}</span>
                          </label>
                        ))}
                      </div>
                      {touched.products&&errors.products&&<span role="alert" aria-live="polite" style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"0.72rem",color:T.errRed,marginTop:"6px"}}><span aria-hidden="true">⚠</span>{errors.products}</span>}
                    </div>
                    {/* Qty + Unit */}
                    <div className="cf-row2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.2rem",marginBottom:"1.2rem"}}>
                      <Field id="qty" label="Quantity Required" required error={fieldErr("qty")} hint="Minimum order varies by product (2–50 MT)">
                        <input id="qty" type="number" min="1" placeholder="e.g. 20" aria-required="true"
                          {...sharedInput("qty",{onChange:e=>set("qty",e.target.value),onBlur:()=>{touch("qty");setErrors(v=>({...v,...validate()}));}})}/>
                      </Field>
                      <Field id="unit" label="Unit">
                        <select id="unit" className="cf-sel" style={selSty(false,false)} value={fields.unit} onChange={e=>set("unit",e.target.value)}>
                          <option value="MT">Metric Tons (MT)</option><option value="KG">Kilograms (KG)</option><option value="Containers">Containers (20ft / 40ft)</option>
                        </select>
                      </Field>
                    </div>
                    {/* Shipping terms */}
                    <div style={{marginBottom:"1.2rem"}}>
                      <div style={{fontSize:"0.78rem",fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase",color:T.textBody,marginBottom:"8px"}}>Preferred Shipping Terms</div>
                      <div className="cf-radios" role="group" aria-label="Shipping terms" style={{display:"flex",flexWrap:"wrap",gap:"0.7rem"}}>
                        {SHIPPING_TERMS.map(t=>(
                          <label key={t.value} className="rcard" style={{display:"flex",flexDirection:"column",gap:"2px",padding:"10px 16px",borderRadius:"10px",border:`1.5px solid ${fields.shippingTerms===t.value?T.greenMid:T.border}`,cursor:"pointer",transition:"all 0.2s",flex:1,minWidth:"90px",background:fields.shippingTerms===t.value?T.greenPale:"transparent",position:"relative"}}>
                            <input type="radio" name="shippingTerms" value={t.value} checked={fields.shippingTerms===t.value} onChange={()=>set("shippingTerms",t.value)} style={{position:"absolute",opacity:0,pointerEvents:"none"}}/>
                            <span style={{fontSize:"0.84rem",fontWeight:600,color:T.textBody}}>{t.label}</span>
                            <span style={{fontSize:"0.7rem",color:T.textMuted}}>{t.desc}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    {/* Message */}
                    <div style={{marginBottom:"1.2rem"}}>
                      <Field id="msg" label="Additional Requirements / Message">
                        <textarea id="msg" className="cf-txa" rows={4} style={{...inputSty(false,false),resize:"vertical",minHeight:"110px",lineHeight:1.6}} placeholder="Special packaging, delivery timeline, certifications needed, etc." value={fields.message} onChange={e=>set("message",e.target.value)}/>
                      </Field>
                    </div>
                    <p style={{fontSize:"0.75rem",color:T.textMuted,lineHeight:1.6,marginBottom:"1.2rem"}}>
                      By submitting, you agree to our <a href="/privacy" style={{color:T.greenMid}}>Privacy Policy</a>.
                    </p>
                    <button type="submit" className="sub-btn" disabled={status==="loading"} style={{width:"100%",padding:"15px",borderRadius:"10px",background:`linear-gradient(135deg,${T.greenDeep},${T.greenForest})`,color:T.white,fontFamily:"'Outfit',sans-serif",fontSize:"0.95rem",fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",border:"none",cursor:status==="loading"?"not-allowed":"pointer",opacity:status==="loading"?0.7:1,boxShadow:"0 4px 18px rgba(26,61,43,0.3)",transition:"all 0.25s",display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"}}>
                      {status==="loading"?<span style={{width:"18px",height:"18px",border:"2px solid rgba(255,255,255,0.35)",borderTopColor:T.white,borderRadius:"50%",animation:"spin 0.7s linear infinite",display:"inline-block"}} aria-label="Loading…"/>:"Send Quote Request →"}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* ── SIDEBAR ── */}
            <aside className="cf-sidebar" aria-label="Contact information" style={{display:"flex",flexDirection:"column",gap:"1.5rem"}}>

              {/* Contact info card */}
              <div style={{background:T.greenDeep,borderRadius:"18px",overflow:"hidden",position:"relative",animation:"fade-up 0.6s 0.2s both"}}>
                <div aria-hidden="true" style={{position:"absolute",inset:0,pointerEvents:"none",background:"radial-gradient(ellipse 70% 80% at 10% 30%,rgba(64,145,108,0.35) 0%,transparent 55%)"}}/>
                <div style={{position:"relative",zIndex:1,padding:"1.8rem 1.8rem 0"}}>
                  <div style={{display:"inline-flex",alignItems:"center",gap:"7px",padding:"4px 12px",borderRadius:"20px",border:"1px solid rgba(201,168,76,0.3)",background:"rgba(201,168,76,0.08)",fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:T.goldLight,marginBottom:"0.8rem"}}>🌍 Direct Contact</div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.5rem",fontWeight:700,color:T.white,lineHeight:1.2,marginBottom:"0.5rem"}}>Reach Us Directly</h3>
                  <p style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.6)",lineHeight:1.65}}>Mon–Fri, 8am–6pm WAT.</p>
                  <div style={{height:"1px",background:"rgba(255,255,255,0.08)",margin:"1.4rem 0"}}/>
                </div>

                {/* ── FIX 2: map CONTACT_ITEMS — <a> rendered in JSX, never inside [...] ── */}
                <div style={{position:"relative",zIndex:1,padding:"0 1.8rem 1.8rem",display:"flex",flexDirection:"column",gap:"1rem"}}>
                  {CONTACT_ITEMS.map(({icon,label,href,value})=>(
                    <div key={label} style={{display:"flex",alignItems:"flex-start",gap:"12px"}}>
                      <div style={{width:"36px",height:"36px",borderRadius:"9px",background:"rgba(201,168,76,0.12)",border:"1px solid rgba(201,168,76,0.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.9rem",flexShrink:0}}>
                        {icon}
                      </div>
                      <div>
                        <div style={{fontSize:"0.65rem",fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.45)"}}>
                          {label}
                        </div>
                        <div style={{fontSize:"0.88rem",color:"rgba(255,255,255,0.9)",fontWeight:500}}>
                          {href
                            ? <a href={href} style={{color:T.goldLight,textDecoration:"none"}}>{value}</a>
                            : value
                          }
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response times */}
              <div style={{background:T.white,borderRadius:"16px",padding:"1.4rem",border:`1px solid ${T.border}`,boxShadow:"0 4px 16px rgba(26,61,43,0.07)",animation:"fade-up 0.6s 0.32s both"}}>
                <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"1rem"}}>
                  <span style={{width:"8px",height:"8px",borderRadius:"50%",background:"#34c759",animation:"pulse-grn 2s infinite",flexShrink:0}} aria-hidden="true"/>
                  <span style={{fontWeight:700,fontSize:"0.88rem",color:T.textDark}}>Our Response Commitment</span>
                </div>
                {RESPONSE_TIMES.map(r=>(
                  <div key={r.label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:`1px solid ${T.border}`,fontSize:"0.82rem"}}>
                    <span style={{color:T.textMuted}}>{r.label}</span>
                    <span style={{fontWeight:700,color:T.textDark}}>{r.value}</span>
                  </div>
                ))}
              </div>

              {/* Why buy */}
              <div style={{background:T.goldPale,borderRadius:"16px",padding:"1.4rem",border:"1px solid rgba(201,168,76,0.25)",animation:"fade-up 0.6s 0.42s both"}}>
                <h4 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.1rem",fontWeight:700,color:T.textDark,marginBottom:"0.9rem"}}>🌟 Why Buy From Us?</h4>
                {TRUST_ITEMS.map(item=>(
                  <div key={item} style={{display:"flex",alignItems:"center",gap:"9px",fontSize:"0.82rem",color:T.textBody,marginBottom:"0.65rem"}}>
                    <div style={{width:"18px",height:"18px",borderRadius:"50%",background:"rgba(45,106,79,0.12)",border:"1px solid rgba(45,106,79,0.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.65rem",color:T.greenForest,flexShrink:0}}>✓</div>
                    {item}
                  </div>
                ))}
              </div>

            </aside>
          </div>
        </main>

        {/* ── FOOTER ── */}
        <footer>
          <div style={{background:T.greenDeep,padding:"clamp(1.5rem,4vh,2.5rem) clamp(1.5rem,6vw,5rem)",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"center",gap:"2rem"}}>
            {[["🏛️","NAFDAC Certified"],["🌿","Phytosanitary Approved"],["📦","ISO Packaging"],["🚢","Port of Lagos Licensed"],["🛡️","Export Insured"]].map(([icon,text])=>(
              <div key={text} style={{display:"flex",alignItems:"center",gap:"8px"}}>
                <span style={{fontSize:"1.2rem"}}>{icon}</span>
                <span style={{fontSize:"0.78rem",fontWeight:600,color:"rgba(255,255,255,0.75)"}}>{text}</span>
              </div>
            ))}
          </div>
          <div style={{background:"#0d1e14",color:"rgba(255,255,255,0.4)",textAlign:"center",padding:"1.2rem",fontSize:"0.75rem"}}>
            © 2025 Sunray Global Agro Ltd &nbsp;·&nbsp;
            <a href="/privacy" style={{color:T.goldLight,textDecoration:"none"}}>Privacy Policy</a>
          </div>
        </footer>

      </div>
    </>
  );
}

class ContactErrorBoundary extends Component{
  constructor(p){super(p);this.state={hasError:false};}
  static getDerivedStateFromError(){return{hasError:true};}
  componentDidCatch(e,i){console.error("[ContactPage Error]",e,i);}
  render(){
    if(this.state.hasError)return(
      <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"1rem",textAlign:"center",padding:"2rem",background:T.offWhite,fontFamily:"'Outfit',sans-serif"}}>
        <span style={{fontSize:"3rem"}}>🌿</span>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.8rem",color:T.greenDeep}}>Page failed to load</h2>
        <p style={{color:T.textMuted,maxWidth:"360px",lineHeight:1.65}}>Something went wrong. Please refresh or contact us directly.</p>
        <div style={{display:"flex",gap:"1rem",flexWrap:"wrap",justifyContent:"center"}}>
          <button onClick={()=>this.setState({hasError:false})} style={{padding:"10px 24px",borderRadius:"8px",background:T.greenDeep,color:T.white,fontWeight:700,border:"none",cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>Reload</button>
          <a href="mailto:exports@agroexportnigeria.com" style={{padding:"10px 24px",borderRadius:"8px",border:`1.5px solid ${T.greenDeep}`,color:T.greenDeep,fontWeight:600,textDecoration:"none"}}>Email Us Directly</a>
        </div>
      </div>
    );
    return this.props.children;
  }
}

export default function ContactPage(){
  return <ContactErrorBoundary><ContactFormInner/></ContactErrorBoundary>;
}