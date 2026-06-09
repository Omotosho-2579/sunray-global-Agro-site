"use client";

import { useState, useMemo, useCallback, Component } from "react";
import Link from "next/link";
import Image from "next/image";

/* ═══════════════════════════════════════════════════════════
   BRAND TOKENS
═══════════════════════════════════════════════════════════ */
const T = {
  greenDeep:   "#1a3d2b",
  greenForest: "#2d6a4f",
  greenMid:    "#40916c",
  greenLight:  "#74c69d",
  greenPale:   "#e8f5ee",
  gold:        "#c9a84c",
  goldLight:   "#e8c97a",
  white:       "#ffffff",
  offWhite:    "#f7faf8",
  textDark:    "#0f2318",
  textBody:    "#2c4a38",
  textMuted:   "#6b8f7a",
  border:      "rgba(45,106,79,0.15)",
};

/* ═══════════════════════════════════════════════════════════
   PRODUCT DATA  
═══════════════════════════════════════════════════════════ */
const PRODUCTS = [
  {
    id: 1, name: "White Sesame Seeds", category: "seeds",
    emoji: "🌱", img: "/images/products/white-sesame-seeds.jpg", bgColor: "#f0f7f3",
    origin: "Jigawa, Borno & Yobe States",
    description: "Hulled and natural white sesame seeds with high oil content, sorted and cleaned to international export standards.",
    minOrder: "20 MT", tags: ["Hulled","Natural","High Oil"],
    stock: "available",
    ribbon: { text:"Seeds", color:"#2d6a4f", bg:"rgba(45,106,79,0.12)" },
  },
  {
    id: 2, name: "Raw Cashew Nuts", category: "nuts",
    emoji: "🥜", img: "/images/products/raw-cashew-nuts.jpg", bgColor: "#fdf6e3",
    origin: "Cross River, Kogi & Enugu, Oyo, Ogbomoso & Kwara",
    description: "Grade A raw cashew nuts (RCN) with high outturn rate, sourced from managed farms, ready for shelling or direct export.",
    minOrder: "10 MT", tags: ["Grade A","High Outturn","RCN"],
    stock: "available",
    ribbon: { text:"Nuts", color:"#7a6020", bg:"rgba(201,168,76,0.12)" },
  },
  {
    id: 3, name: "Cocoa Beans", category: "beans",
    emoji: "🍫", img: "/images/products/cocoa-beans.jpg", bgColor: "#f5efe8",
    origin: "Ondo, Osun & Edo States",
    description: "Sun-dried and fermented cocoa beans meeting ICCO standards. Available in main crop and mid crop seasons.",
    minOrder: "25 MT", tags: ["Fermented","Sun-dried","ICCO Grade"],
    stock: "available",
    ribbon: { text:"Beans", color:"#5c3d1e", bg:"rgba(92,61,30,0.1)" },
  },
  {
    id: 4, name: "Palm Kernel Oil", category: "oils",
    emoji: "🌴", img: "/images/products/palm-kernel-oil.jpg", bgColor: "#fffbf0",
    origin: "Rivers, Delta & Akwa Ibom",
    description: "Refined Palm Kernel Oil (RPKO) with low free fatty acid content, packaged in ISO-certified containers for export.",
    minOrder: "15 MT", tags: ["Refined","Low FFA","ISO Packed"],
    stock: "available",
    ribbon: { text:"Oils", color:"#b86a00", bg:"rgba(184,106,0,0.1)" },
  },
  {
    id: 5, name: "Dried Hibiscus Flower", category: "spices",
    emoji: "🌺", img: "/images/products/dried-hibiscus.jpg", bgColor: "#fdf0f5",
    origin: "Kano, Katsina & Zamfara",
    description: "Premium grade dried Zobo flowers, deep red colour, used in beverages, teas and the food industry globally.",
    minOrder: "5 MT", tags: ["Deep Red","Food Grade","Dried"],
    stock: "limited",
    ribbon: { text:"Spices", color:"#8b1a4a", bg:"rgba(139,26,74,0.1)" },
  },
  {
    id: 6, name: "Soybean", category: "beans",
    emoji: "🫘", img: "/images/products/soybeans.jpg", bgColor: "#f3f7e8",
    origin: "Benue, Plateau & Kaduna",
    description: "Non-GMO soybeans with high protein content, moisture tested. Suitable for oil extraction and animal feed export.",
    minOrder: "30 MT", tags: ["Non-GMO","High Protein","Moisture-tested"],
    stock: "available",
    ribbon: { text:"Beans", color:"#4a6e1a", bg:"rgba(74,110,26,0.1)" },
  },
  {
    id: 7, name: "Tiger Nuts", category: "nuts",
    emoji: "🥔", img: "/images/products/tiger-nuts.jpg", bgColor: "#faf5e4",
    origin: "Niger, Kaduna & Kano States",
    description: "Premium dried tiger nuts, naturally sweet, high in fibre. Popular for horchata and health food markets worldwide.",
    minOrder: "5 MT", tags: ["Dried","Natural Sweet","Gluten-free"],
    stock: "available",
    ribbon: { text:"Nuts", color:"#7a6020", bg:"rgba(201,168,76,0.12)" },
  },
  {
    id: 8, name: "Ginger Root (Dried)", category: "spices",
    emoji: "🫚", img: "/images/products/dried-ginger.jpg", bgColor: "#fdf6ec",
    origin: "Kaduna, Nasarawa & FCT",
    description: "Dried split and whole ginger with high gingerol content, hand-sorted. Nigerian ginger is globally prized for its pungency.",
    minOrder: "10 MT", tags: ["High Gingerol","Split/Whole","Premium Grade"],
    stock: "available",
    ribbon: { text:"Spices", color:"#8b5e00", bg:"rgba(139,94,0,0.1)" },
  },
  {
    id: 9, name: "Shea Butter (Raw)", category: "oils",
    emoji: "🧴", img: "/images/products/shea-butter.jpg", bgColor: "#fefaf0",
    origin: "Kogi, Benue & Niger States",
    description: "Unrefined shea butter extracted from hand-picked shea nuts. A and B grade available for cosmetics and food industries.",
    minOrder: "10 MT", tags: ["Unrefined","A & B Grade","Cosmetic Use"],
    stock: "available",
    ribbon: { text:"Oils", color:"#b86a00", bg:"rgba(184,106,0,0.1)" },
  },
  {
    id: 10, name: "Sorghum (Guinea Corn)", category: "beans",
    emoji: "🌾", img: "/images/products/sorghum.jpg", bgColor: "#f7f3ec",
    origin: "Kano, Sokoto & Kebbi",
    description: "White and red sorghum varieties, cleaned, dried and bagged. Used in brewing, food processing and animal feed worldwide.",
    minOrder: "50 MT", tags: ["White & Red","Clean","Bulk Available"],
    stock: "available",
    ribbon: { text:"Grains", color:"#6b4c1e", bg:"rgba(107,76,30,0.1)" },
  },
  {
    id: 11, name: "Black-eyed Peas", category: "beans",
    emoji: "🫛", img: "/images/products/black-eyed-peas.jpg", bgColor: "#f0f5f0",
    origin: "Kano, Sokoto & Zamfara",
    description: "Light-speckled bluff (LSB) cowpeas, machine-sorted, clean, and moisture-controlled for long shelf life.",
    minOrder: "20 MT", tags: ["Machine-sorted","Low Moisture","LSB Grade"],
    stock: "limited",
    ribbon: { text:"Beans", color:"#2d6a4f", bg:"rgba(45,106,79,0.12)" },
  },
  {
    id: 12, name: "Moringa Powder", category: "spices",
    emoji: "🌿", img: "/images/products/moringa-powder.jpg", bgColor: "#eaf5ee",
    origin: "Kebbi, Sokoto & Jigawa",
    description: "Fine-ground moringa leaf powder, air-dried at low temperature. Organic-certified batches available for health food export.",
    minOrder: "2 MT", tags: ["Organic","Air-dried","Health Grade"],
    stock: "available",
    ribbon: { text:"Spices", color:"#1a6040", bg:"rgba(26,96,64,0.1)" },
  },
  {
    id: 13, name: "Garcinia Kola (Bitter Kola)", category: "nuts",
    emoji: "🥔", img: "/images/products/garcinia-kola.jpg", bgColor: "#faf5e4",
    origin: "Niger, Kaduna & Kano States, Oyo",
    description: "Natural bitter kola seeds, traditionally valued for their intense flavor and medicinal benefits. A potent source of antioxidants used globally for respiratory support, weight management, and as a natural stimulant.",
    minOrder: "5 MT", tags: ["Dried", "Whole Seed", "Grade A", "Non-GMO"],
    stock: "available",
    ribbon: { text:"Nuts", color:"#7a6020", bg:"rgba(201,168,76,0.12)" },
  },
  {
    id: 14, name: "Croton Seeds (Miracle Seeds)", category: "seeds",
    emoji: "🌱", img: "/images/products/croton-seeds.jpg", bgColor: "#f0f7f3",
    origin: "Oyo States",
    description: "Premium miracle seeds (Croton penduliflorus), a traditional West African botanical highly regarded for its powerful purgative and cleansing properties. Known for its role in supporting digestive health and weight management, these seeds are a concentrated source of natural bioactive compounds. Note: Due to high potency, professional guidance on traditional preparation and dosage is strictly recommended.",
    minOrder: "10 MT", tags: ["Natural Purgative", "Detox Support", "Digestive Aid", "Weight Management"],
    stock: "available",
    ribbon: { text:"Seeds", color:"#2d6a4f", bg:"rgba(45,106,79,0.12)" },
  },
  {
    id: 15, name: "Cloves", category: "spices",
    emoji: "🫚", img: "/images/products/cloves.jpg", bgColor: "#fdf6ec",
    origin: "Kaduna, Ogun & Ondo, Akwa Ibom & Cross River",
    description: "Premium whole cloves, the aromatic dried flower buds of the tropical evergreen Syzygium aromaticum. Renowned for their intense warmth, pungent flavor, and high eugenol content, they are a staple in global cuisines and traditional wellness for digestive support and oral care.",
    minOrder: "10 MT", tags: ["Whole Cloves", "Hand-picked", "Sun-dried", "Aromatic Buds"],
    stock: "available",
    ribbon: { text:"Spices", color:"#8b5e00", bg:"rgba(139,94,0,0.1)" },
  }
];

const CATEGORIES = [
  { key:"all",    label:"All Products" },
  { key:"seeds",  label:"Seeds"        },
  { key:"nuts",   label:"Nuts"         },
  { key:"beans",  label:"Beans & Grains"},
  { key:"oils",   label:"Oils & Kernels"},
  { key:"spices", label:"Spices"       },
];

/* ═══════════════════════════════════════════════════════════
   STYLES (injected once)
═══════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

@keyframes fade-up {
  from { opacity:0; transform:translateY(20px); }
  to   { opacity:1; transform:translateY(0);    }
}

.prod-card { transition: transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1), border-color 0.3s; }
.prod-card:hover { transform:translateY(-6px); box-shadow:0 20px 60px rgba(26,61,43,0.16); border-color:rgba(64,145,108,0.3) !important; }

.prod-img-wrap { overflow:hidden; }
.prod-img    { transition: transform 0.4s ease; }
.prod-card:hover .prod-img { transform:scale(1.06); }

.prod-quick   { opacity:0; transform:translateY(6px); transition:all 0.25s ease; }
.prod-card:hover .prod-quick { opacity:1; transform:translateY(0); }

.quick-btn:hover  { background:${T.greenForest} !important; }
.quote-btn:hover  { transform:translateY(-1px); box-shadow:0 4px 18px rgba(201,168,76,0.45) !important; }
.chip:hover       { border-color:${T.greenMid} !important; color:${T.greenForest} !important; background:${T.greenPale} !important; }
.cta-primary:hover  { transform:translateY(-2px); box-shadow:0 6px 26px rgba(201,168,76,0.5) !important; }
.cta-secondary:hover{ border-color:rgba(255,255,255,0.6) !important; background:rgba(255,255,255,0.07) !important; }
.nav-cta-btn:hover  { background:${T.gold} !important; color:${T.greenDeep} !important; }

.card-anim { opacity:0; animation: fade-up 0.5s ease forwards; }

@media (max-width:900px) {
  .products-grid { grid-template-columns: repeat(2, 1fr) !important; }
}
@media (max-width:600px) {
  .products-grid { grid-template-columns: 1fr !important; }
  .filter-chips  { gap:0.4rem !important; }
  .banner-pills  { display:none !important; }
}
`;

/* ═══════════════════════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════════════════════════ */

/** Single product card */
function ProductCard({ product, index }) {
  const isAvailable = product.stock === "available";

  return (
    <article
      className="prod-card card-anim"
      role="listitem"
      aria-label={product.name}
      style={{
        background: T.white, borderRadius:"18px", overflow:"hidden",
        border:`1px solid ${T.border}`,
        boxShadow:"0 2px 12px rgba(26,61,43,0.08)",
        display:"flex", flexDirection:"column",
        position:"relative", cursor:"default",
        animationDelay:`${index * 70}ms`,
      }}
    >
      {/* Image area */}
      <div className="prod-img-wrap" style={{ position:"relative", height:"200px" }}>
        <div
          className="prod-img"
          aria-hidden="true"
          style={{
            width:"100%", height:"100%",
            background: product.bgColor,
            display:"flex", alignItems:"center", justifyContent:"center",
            position: "relative",
          }}
        >
          <Image
            src={product.img}
            alt={product.name}
            fill
            style={{ objectFit:"cover" }}
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          />
        </div>

        {/* Category ribbon */}
        <span style={{
          position:"absolute", top:"14px", left:"14px",
          padding:"4px 12px", borderRadius:"20px",
          fontSize:"0.65rem", fontWeight:700,
          letterSpacing:"0.1em", textTransform:"uppercase",
          color: product.ribbon.color,
          background: product.ribbon.bg,
          border:`1px solid ${product.ribbon.color}33`,
          backdropFilter:"blur(8px)",
        }}>
          {product.ribbon.text}
        </span>

        {/* Stock badge */}
        <span style={{
          position:"absolute", top:"14px", right:"14px",
          padding:"4px 10px", borderRadius:"20px",
          fontSize:"0.62rem", fontWeight:700,
          letterSpacing:"0.08em", textTransform:"uppercase",
          background: isAvailable ? "rgba(116,198,157,0.2)" : "rgba(201,168,76,0.15)",
          color:       isAvailable ? "#2d6a4f"               : "#7a6020",
          border:      isAvailable ? "1px solid rgba(64,145,108,0.3)" : "1px solid rgba(201,168,76,0.35)",
        }}>
          {isAvailable ? "● Available" : "◑ Limited"}
        </span>

        {/* Hover quick-enquire */}
        <div className="prod-quick" style={{ position:"absolute", bottom:"14px", right:"14px" }}>
          <a
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="quick-btn"
            aria-label={`Enquire about ${product.name}`}
            style={{
              display:"flex", alignItems:"center", gap:"6px",
              padding:"8px 14px", borderRadius:"8px",
              background: T.greenDeep, color: T.white,
              fontSize:"0.75rem", fontWeight:600,
              letterSpacing:"0.06em", textTransform:"uppercase",
              textDecoration:"none",
              boxShadow:"0 4px 14px rgba(26,61,43,0.3)",
            }}
          >
            Enquire ↗
          </a>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding:"1.4rem", flex:1, display:"flex", flexDirection:"column", gap:"0.5rem" }}>
        <h2 style={{
          fontFamily:"'Cormorant Garamond',serif",
          fontSize:"1.35rem", fontWeight:700,
          color: T.textDark, lineHeight:1.2,
        }}>
          {product.name}
        </h2>

        <p style={{ display:"flex", alignItems:"center", gap:"5px", fontSize:"0.72rem", fontWeight:500, color:T.textMuted }}>
          📍 {product.origin}
        </p>

        <p style={{ fontSize:"0.84rem", lineHeight:1.65, color:T.textBody, marginTop:"0.3rem" }}>
          {product.description}
        </p>

        <div aria-label="Product tags" style={{ display:"flex", flexWrap:"wrap", gap:"0.4rem", marginTop:"0.5rem" }}>
          {product.tags.map(tag => (
            <span key={tag} style={{
              padding:"3px 10px", borderRadius:"12px",
              fontSize:"0.65rem", fontWeight:600, letterSpacing:"0.06em",
              background: T.greenPale, color: T.greenForest,
              border:`1px solid rgba(64,145,108,0.2)`,
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding:"1rem 1.4rem",
        borderTop:`1px solid ${T.border}`,
        display:"flex", alignItems:"center",
        justifyContent:"space-between", gap:"1rem",
        background: T.offWhite,
      }}>
        <div style={{ display:"flex", flexDirection:"column", gap:"1px" }}>
          <span style={{ fontSize:"0.62rem", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:T.textMuted }}>
            Min. Order
          </span>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1rem", fontWeight:700, color:T.greenDeep }}>
            {product.minOrder}
          </span>
        </div>
        <a
          href={`/contact?product=${encodeURIComponent(product.name)}`}
          className="quote-btn"
          style={{
            padding:"8px 18px", borderRadius:"7px",
            background:`linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
            color: T.greenDeep,
            fontSize:"0.75rem", fontWeight:700,
            letterSpacing:"0.06em", textTransform:"uppercase",
            textDecoration:"none",
            boxShadow:"0 2px 10px rgba(201,168,76,0.3)",
            transition:"all 0.22s ease",
            whiteSpace:"nowrap",
          }}
        >
          Get Quote
        </a>
      </div>
    </article>
  );
}

/** No-results empty state */
function NoResults({ onReset }) {
  return (
    <div role="status" aria-live="polite" style={{
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      textAlign:"center", padding:"5rem 2rem", gap:"1rem",
    }}>
      <span style={{ fontSize:"3.5rem", opacity:0.5 }} aria-hidden="true">🌾</span>
      <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.6rem", fontWeight:700, color:T.textDark }}>
        No products found
      </h3>
      <p style={{ color:T.textMuted, maxWidth:"340px", fontSize:"0.92rem", lineHeight:1.65 }}>
        No products match your search or filter. Try a different keyword or category.
      </p>
      <button onClick={onReset} style={{
        padding:"10px 24px", borderRadius:"8px",
        background: T.greenDeep, color: T.white,
        fontWeight:600, fontSize:"0.88rem",
        border:"none", cursor:"pointer", fontFamily:"'Outfit',sans-serif",
      }}>
        Clear Filters
      </button>
    </div>
  );
}

/** Error state */
function ErrorState({ onRetry }) {
  return (
    <div role="alert" aria-live="assertive" style={{
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      textAlign:"center", padding:"5rem 2rem", gap:"1rem",
    }}>
      <div style={{
        width:"64px", height:"64px", borderRadius:"50%",
        background:"rgba(201,76,76,0.1)", border:"1px solid rgba(201,76,76,0.25)",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:"1.5rem",
      }} aria-hidden="true">
        ⚠️
      </div>
      <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.5rem", fontWeight:700, color:T.textDark }}>
        Something went wrong
      </h3>
      <p style={{ color:T.textMuted, maxWidth:"340px", fontSize:"0.88rem", lineHeight:1.65 }}>
        We couldn&apos;t load the products. Please check your connection and try again.
      </p>
      <button onClick={onRetry} style={{
        padding:"10px 24px", borderRadius:"8px",
        background: T.greenDeep, color: T.white,
        fontWeight:600, fontSize:"0.88rem",
        border:"none", cursor:"pointer", fontFamily:"'Outfit',sans-serif",
      }}>
        Try Again
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PRODUCTS PAGE INNER
═══════════════════════════════════════════════════════════ */
function ProductsPageInner() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery,  setSearchQuery]  = useState("");
  const [hasError,     setHasError]     = useState(false);

  /* Filtered products */
  const filtered = useMemo(() => {
    try {
      const q = searchQuery.toLowerCase().trim();
      return PRODUCTS.filter(p => {
        const matchFilter = activeFilter === "all" || p.category === activeFilter;
        const matchSearch = !q
          || p.name.toLowerCase().includes(q)
          || p.description.toLowerCase().includes(q)
          || p.tags.some(t => t.toLowerCase().includes(q))
          || p.origin.toLowerCase().includes(q);
        return matchFilter && matchSearch;
      });
    } catch (err) {
      console.error("[Filter Error]", err);
      return [];
    }
  }, [activeFilter, searchQuery]);

  const resetFilters = useCallback(() => {
    setActiveFilter("all");
    setSearchQuery("");
    setHasError(false);
  }, []);

  return (
    <>
      <style>{CSS}</style>

      <div style={{ fontFamily:"'Outfit', sans-serif", background:T.offWhite, minHeight:"100vh", color:T.textDark }}>

        {/* ── PAGE BANNER ── */}
        <section
          aria-labelledby="products-title"
          style={{
            position:"relative", background:T.greenDeep,
            overflow:"hidden",
            padding:"clamp(3rem,8vh,5rem) clamp(1.5rem,6vw,5rem) clamp(2.5rem,6vh,4rem)",
          }}
        >
          {/* BG glow */}
          <div aria-hidden="true" style={{
            position:"absolute", inset:0, pointerEvents:"none",
            background:`
              radial-gradient(ellipse 60% 80% at 5% 50%, rgba(64,145,108,0.3) 0%, transparent 55%),
              radial-gradient(ellipse 40% 60% at 90% 20%, rgba(201,168,76,0.1) 0%, transparent 50%)
            `,
          }}/>
          {/* Diagonal lines */}
          <div aria-hidden="true" style={{
            position:"absolute", inset:0, pointerEvents:"none", opacity:0.05,
            backgroundImage:"repeating-linear-gradient(-55deg, transparent, transparent 40px, rgba(201,168,76,1) 40px, rgba(201,168,76,1) 41px)",
          }}/>

          <div style={{ position:"relative", zIndex:2, display:"flex", alignItems:"flex-end", justifyContent:"space-between", flexWrap:"wrap", gap:"1.5rem" }}>
            <div>
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" style={{ display:"flex", alignItems:"center", gap:"8px", fontSize:"0.72rem", fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.5)", marginBottom:"1rem" }}>
                <Link href="/" style={{ color:T.gold, textDecoration:"none" }}>Home</Link>
                <span aria-hidden="true" style={{ color:"rgba(255,255,255,0.3)" }}>›</span>
                <span aria-current="page">Products</span>
              </nav>
              <h1 id="products-title" style={{
                fontFamily:"'Cormorant Garamond',serif",
                fontSize:"clamp(2.2rem,5vw,4rem)",
                fontWeight:700, lineHeight:1.05, color:T.white,
              }}>
                Our <em style={{ fontStyle:"italic", color:T.goldLight }}>Premium</em><br/>Export Products
              </h1>
              <p style={{ fontSize:"clamp(0.88rem,1.4vw,1rem)", color:"rgba(255,255,255,0.7)", maxWidth:"440px", lineHeight:1.7, marginTop:"0.8rem" }}>
                Certified, export-ready agro-products sourced from Nigeria&apos;s finest farms.
                Available for global buyers with flexible shipping terms.
              </p>
            </div>

            <div className="banner-pills" style={{ display:"flex", flexWrap:"wrap", gap:"0.8rem", alignSelf:"flex-end" }}>
              {["12 Product Lines","50+ Countries","NAFDAC Certified"].map(pill => (
                <div key={pill} style={{
                  padding:"8px 16px", borderRadius:"30px",
                  border:"1px solid rgba(201,168,76,0.3)",
                  background:"rgba(201,168,76,0.08)",
                  display:"flex", alignItems:"center", gap:"7px",
                  fontSize:"0.78rem", fontWeight:600, color:T.goldLight, whiteSpace:"nowrap",
                }}>
                  <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:T.gold, boxShadow:`0 0 6px ${T.gold}` }}/>
                  {pill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FILTER BAR ── */}
        <div
          role="search"
          aria-label="Filter and search products"
          style={{
            background: T.white,
            borderBottom:`1px solid ${T.border}`,
            padding:"1rem clamp(1.5rem,6vw,5rem)",
            display:"flex", alignItems:"center",
            flexWrap:"wrap", gap:"1rem",
            position:"sticky", top:0, zIndex:90,
            boxShadow:"0 2px 12px rgba(26,61,43,0.08)",
          }}
        >
          {/* Search */}
          <div style={{ position:"relative", flex:1, minWidth:"200px", maxWidth:"320px" }}>
            <span aria-hidden="true" style={{ position:"absolute", left:"12px", top:"50%", transform:"translateY(-50%)", color:T.textMuted, fontSize:"0.9rem" }}>
              🔍
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              style={{
                width:"100%", padding:"9px 12px 9px 36px",
                border:`1.5px solid ${T.border}`, borderRadius:"8px",
                fontFamily:"'Outfit',sans-serif",
                fontSize:"0.88rem", color:T.textDark, background:T.offWhite,
                outline:"none", transition:"border-color 0.2s, box-shadow 0.2s",
              }}
              onFocus={e => { e.target.style.borderColor=T.greenMid; e.target.style.boxShadow="0 0 0 3px rgba(64,145,108,0.12)"; }}
              onBlur={e  => { e.target.style.borderColor=T.border;    e.target.style.boxShadow="none"; }}
            />
          </div>

          {/* Category chips */}
          <div
            role="group"
            aria-label="Filter by category"
            className="filter-chips"
            style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem", flex:1 }}
          >
            {CATEGORIES.map(cat => (
              <button
                key={cat.key}
                className="chip"
                onClick={() => setActiveFilter(cat.key)}
                aria-pressed={activeFilter === cat.key}
                style={{
                  padding:"7px 16px", borderRadius:"30px",
                  border:`1.5px solid ${activeFilter === cat.key ? T.greenDeep : T.border}`,
                  background: activeFilter === cat.key ? T.greenDeep : "transparent",
                  fontFamily:"'Outfit',sans-serif",
                  fontSize:"0.78rem", fontWeight:600,
                  color: activeFilter === cat.key ? T.white : T.textBody,
                  cursor:"pointer", transition:"all 0.2s ease", whiteSpace:"nowrap",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Count */}
          <span aria-live="polite" style={{ fontSize:"0.78rem", fontWeight:600, color:T.textMuted, whiteSpace:"nowrap", marginLeft:"auto" }}>
            Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* ── PRODUCTS GRID ── */}
        <main id="main-content" style={{ padding:"clamp(2rem,5vh,4rem) clamp(1.5rem,6vw,5rem)" }}>

          {hasError ? (
            <ErrorState onRetry={() => setHasError(false)} />
          ) : filtered.length === 0 ? (
            <NoResults onReset={resetFilters} />
          ) : (
            <div
              className="products-grid"
              role="list"
              aria-label="Product catalogue"
              style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:"2rem" }}
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </main>

        {/* ── CTA BANNER ── */}
        <div
          aria-label="Contact us for a quote"
          style={{
            position:"relative", overflow:"hidden",
            background: T.greenDeep,
            margin:"0 clamp(1.5rem,6vw,5rem) clamp(2rem,5vh,4rem)",
            borderRadius:"20px",
            padding:"clamp(2rem,5vh,3.5rem) clamp(2rem,5vw,4rem)",
            display:"flex", alignItems:"center",
            justifyContent:"space-between", flexWrap:"wrap", gap:"2rem",
          }}
        >
          <div aria-hidden="true" style={{ position:"absolute", inset:0, pointerEvents:"none", background:"radial-gradient(ellipse 60% 100% at 0% 50%, rgba(64,145,108,0.3) 0%, transparent 55%)" }}/>
          <div aria-hidden="true" style={{ position:"absolute", inset:0, pointerEvents:"none", opacity:0.04, backgroundImage:"repeating-linear-gradient(-55deg, transparent, transparent 30px, rgba(201,168,76,1) 30px, rgba(201,168,76,1) 31px)" }}/>

          <div style={{ position:"relative", zIndex:1 }}>
            <p style={{ fontSize:"0.7rem", fontWeight:600, letterSpacing:"0.14em", textTransform:"uppercase", color:T.gold, marginBottom:"0.6rem" }}>
              Ready to Order?
            </p>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.6rem,3vw,2.4rem)", fontWeight:700, color:T.white, lineHeight:1.2 }}>
              Let&apos;s Talk Export Terms
            </h2>
            <p style={{ fontSize:"0.92rem", color:"rgba(255,255,255,0.7)", marginTop:"0.5rem", maxWidth:"400px", lineHeight:1.65 }}>
              Our export team is ready to assist with FOB, CIF, and custom shipping
              arrangements for any quantity. Minimum orders from 5 metric tons.
            </p>
          </div>

          <div style={{ position:"relative", zIndex:1, display:"flex", flexWrap:"wrap", gap:"1rem" }}>
            <a href="/contact" className="cta-primary" style={{
              padding:"13px 28px", borderRadius:"8px",
              background:`linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
              color: T.greenDeep, fontWeight:700,
              fontSize:"0.88rem", letterSpacing:"0.06em",
              textTransform:"uppercase", textDecoration:"none",
              boxShadow:"0 4px 18px rgba(201,168,76,0.35)",
              transition:"all 0.25s", whiteSpace:"nowrap",
            }}>
              Request a Quote →
            </a>
            <a href="/certifications" className="cta-secondary" style={{
              padding:"13px 28px", borderRadius:"8px",
              border:"1.5px solid rgba(255,255,255,0.25)",
              color: T.white, fontWeight:600,
              fontSize:"0.88rem", textDecoration:"none",
              transition:"all 0.25s", whiteSpace:"nowrap",
            }}>
              View Certifications
            </a>
          </div>
        </div>

      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   ERROR BOUNDARY
═══════════════════════════════════════════════════════════ */
class ProductsErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() { return { hasError: true }; }

  componentDidCatch(error, info) {
    console.error("[ProductsPage Error]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight:"100vh", display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          textAlign:"center", padding:"2rem",
          background: T.offWhite, fontFamily:"'Outfit',sans-serif",
          gap:"1rem",
        }}>
          <span style={{ fontSize:"3rem" }}>🌿</span>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.8rem", color:T.greenDeep }}>
            Page failed to load
          </h2>
          <p style={{ color:T.textMuted, maxWidth:"360px", lineHeight:1.65 }}>
            Something went wrong loading our products. Please refresh the page or contact us directly.
          </p>
          <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", justifyContent:"center" }}>
            <button
              onClick={() => this.setState({ hasError: false })}
              style={{ padding:"10px 24px", borderRadius:"8px", background:T.greenDeep, color:T.white, fontWeight:700, border:"none", cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}
            >
              Reload Page
            </button>
            <a href="/contact" style={{ padding:"10px 24px", borderRadius:"8px", border:`1.5px solid ${T.greenDeep}`, color:T.greenDeep, fontWeight:600, textDecoration:"none" }}>
              Contact Us
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ═══════════════════════════════════════════════════════════
   DEFAULT EXPORT
═══════════════════════════════════════════════════════════ */
export default function ProductsPage() {
  return (
    <ProductsErrorBoundary>
      <ProductsPageInner />
    </ProductsErrorBoundary>
  );
}