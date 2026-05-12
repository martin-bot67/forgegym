import { useState } from "react";
import {
  Zap, Dumbbell, Target, Flame, Check, X,
  Phone, Mail, MapPin, Instagram, Twitter, Youtube, Facebook,
  Menu, ArrowRight, Clock, Users, ChevronRight, Shield, Trophy, Star
} from "lucide-react";

const Y = "#FACC15";
const BG = "#0A0A0A";

const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@400;600;700;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    html{scroll-behavior:smooth;}
    .bb{font-family:'Bebas Neue',cursive;letter-spacing:.05em;}

    @keyframes glitch{
      0%,82%,100%{transform:translate(0);text-shadow:3px 0 ${Y},-3px 0 #FF0080;}
      83%{transform:translate(-5px,0);text-shadow:-3px 0 #00FFFF,3px 0 ${Y};}
      85%{transform:translate(5px,0);text-shadow:3px 0 #FF0080,-3px 0 #00FFFF;}
      87%{transform:translate(-2px,0);text-shadow:2px 0 ${Y},-2px 0 #FF0080;}
      89%{transform:translate(0);}
    }
    @keyframes fadeUp{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}
    @keyframes scanY{0%{top:-2px}100%{top:100%}}
    @keyframes pulseGlow{
      0%,100%{box-shadow:0 0 18px rgba(250,204,21,.4),0 0 36px rgba(250,204,21,.1);}
      50%{box-shadow:0 0 36px rgba(250,204,21,.9),0 0 72px rgba(250,204,21,.35),0 0 108px rgba(250,204,21,.1);}
    }
    @keyframes borderPulse{0%,100%{border-color:rgba(250,204,21,.25)}50%{border-color:rgba(250,204,21,.8)}}

    .glitch{animation:glitch 7s infinite;}
    .fu1{animation:fadeUp .7s ease both .1s;}
    .fu2{animation:fadeUp .8s ease both .3s;}
    .fu3{animation:fadeUp .8s ease both .5s;}
    .fu4{animation:fadeUp .8s ease both .7s;}
    .pulse-glow{animation:pulseGlow 2.5s ease-in-out infinite;}

    .grid-bg{
      background-image:linear-gradient(rgba(250,204,21,.038) 1px,transparent 1px),linear-gradient(90deg,rgba(250,204,21,.038) 1px,transparent 1px);
      background-size:68px 68px;
    }
    .stripe-bg{
      background-image:repeating-linear-gradient(
        -45deg,transparent,transparent 12px,rgba(250,204,21,.025) 12px,rgba(250,204,21,.025) 24px
      );
    }

    .card{background:#0E0E0E;border:1px solid #1d1d1d;transition:all .3s ease;border-radius:3px;}
    .card:hover{border-color:${Y};transform:translateY(-7px);box-shadow:0 28px 64px rgba(250,204,21,.13);}

    .btn-y{
      background:${Y};color:${BG};font-family:'Bebas Neue',cursive;letter-spacing:.1em;
      cursor:pointer;border:none;transition:all .22s ease;border-radius:2px;display:inline-flex;align-items:center;justify-content:center;gap:8px;
    }
    .btn-y:hover{background:#fde047;box-shadow:0 0 36px rgba(250,204,21,.55);transform:scale(1.035);}
    .btn-o{
      background:transparent;color:${Y};border:2px solid ${Y};font-family:'Bebas Neue',cursive;
      letter-spacing:.1em;cursor:pointer;transition:all .22s ease;border-radius:2px;display:inline-flex;align-items:center;justify-content:center;gap:8px;
    }
    .btn-o:hover{background:${Y};color:${BG};box-shadow:0 0 36px rgba(250,204,21,.45);}

    .prog-card{background:#0C0C0C;border:1px solid #1c1c1c;border-radius:4px;overflow:hidden;transition:all .3s;}
    .prog-card:hover{border-color:${Y};transform:translateY(-6px);box-shadow:0 24px 60px rgba(250,204,21,.12);}

    .plan-card{background:#0E0E0E;border:1px solid #1e1e1e;border-radius:4px;overflow:hidden;transition:all .28s;}
    .plan-card:hover{border-color:rgba(250,204,21,.5);}
    .plan-hot{border:2px solid ${Y} !important;background:#0F0F0F;box-shadow:0 0 56px rgba(250,204,21,.18);}

    .nav-a{color:#777;text-transform:uppercase;font-size:.77rem;font-weight:700;letter-spacing:.14em;text-decoration:none;transition:color .2s;position:relative;}
    .nav-a::after{content:'';position:absolute;bottom:-5px;left:0;right:100%;height:2px;background:${Y};transition:right .28s;}
    .nav-a:hover{color:${Y};}
    .nav-a:hover::after{right:0;}

    .social-a{color:#444;transition:all .2s;display:inline-flex;}
    .social-a:hover{color:${Y};transform:translateY(-3px) scale(1.1);}

    .fl{transition:color .2s;text-decoration:none;}
    .fl:hover{color:${Y} !important;}

    input,textarea{
      background:#090909 !important;border:1px solid #222 !important;color:#fff !important;
      font-family:'Barlow',sans-serif !important;transition:border-color .2s,box-shadow .2s;
    }
    input:focus,textarea:focus{border-color:${Y} !important;box-shadow:0 0 0 3px rgba(250,204,21,.14) !important;outline:none !important;}
    input::placeholder,textarea::placeholder{color:#3a3a3a !important;}

    ::-webkit-scrollbar{width:3px;}
    ::-webkit-scrollbar-track{background:${BG};}
    ::-webkit-scrollbar-thumb{background:${Y};border-radius:2px;}

    @media(max-width:900px){
      .desktop-only{display:none !important;}
      .mobile-show{display:flex !important;}
      .programs-grid{grid-template-columns:1fr !important;}
      .pricing-grid{grid-template-columns:1fr !important;}
      .contact-grid{grid-template-columns:1fr !important;}
      .footer-grid{grid-template-columns:1fr 1fr !important;}
      .stats-grid{grid-template-columns:repeat(2,1fr) !important;}
      .hero-h1{font-size:clamp(3.5rem,14vw,7rem) !important;}
      .plan-hot{transform:none !important;}
    }
    @media(max-width:480px){
      .footer-grid{grid-template-columns:1fr !important;}
      .stats-grid{grid-template-columns:1fr 1fr !important;}
    }
  `}</style>
);

const programs = [
  {
    Icon: Dumbbell, name: "STRENGTH FORGE", tag: "POWERLIFTING",
    desc: "Build raw, functional strength with progressive overload protocols crafted by world-class coaches.",
    features: ["Barbell fundamentals", "Powerlifting programming", "Monthly strength tests", "Recovery protocols"],
    freq: "5× / week", accentColor: Y
  },
  {
    Icon: Flame, name: "HIIT PROTOCOL", tag: "FAT BURN",
    desc: "High-intensity intervals engineered to incinerate fat and maximize cardiovascular performance.",
    features: ["45-minute sessions", "Heart rate zone training", "Circuit conditioning", "Metabolic tracking"],
    freq: "4× / week", accentColor: "#FF6B00"
  },
  {
    Icon: Target, name: "1-ON-1 COACHING", tag: "PERSONAL",
    desc: "Dedicated coaching tailored exactly to your goals, schedule, and physical capabilities.",
    features: ["Custom programming", "Nutrition guidance", "Weekly check-ins", "Priority booking"],
    freq: "Flexible schedule", accentColor: Y
  }
];

const tiers = [
  {
    name: "BASIC", price: 29,
    sub: "Start your journey",
    features: [
      { t: "Gym floor access", on: true },
      { t: "Group classes (2/week)", on: true },
      { t: "Locker access", on: true },
      { t: "Nutrition guide PDF", on: true },
      { t: "Personal trainer sessions", on: false },
      { t: "Recovery suite access", on: false },
      { t: "Priority booking", on: false },
    ],
    cta: "START BASIC", hot: false
  },
  {
    name: "PRO", price: 69,
    sub: "Most popular",
    features: [
      { t: "Unlimited gym access", on: true },
      { t: "All group classes", on: true },
      { t: "Locker + towel service", on: true },
      { t: "Nutrition consultation", on: true },
      { t: "2 PT sessions / month", on: true },
      { t: "Recovery suite access", on: true },
      { t: "Priority booking", on: false },
    ],
    cta: "GO PRO", hot: true
  },
  {
    name: "ELITE", price: 149,
    sub: "Maximum performance",
    features: [
      { t: "24/7 gym access", on: true },
      { t: "All group classes", on: true },
      { t: "Premium locker suite", on: true },
      { t: "Weekly nutrition coaching", on: true },
      { t: "8 PT sessions / month", on: true },
      { t: "Full recovery suite", on: true },
      { t: "Priority booking", on: true },
    ],
    cta: "GO ELITE", hot: false
  }
];

export default function ForgeGym() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (form.name && form.email && form.message) {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      setForm({ name: "", email: "", subject: "", message: "" });
    }
  };

  const u = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div style={{ background: BG, color: "#fff", fontFamily: "'Barlow', sans-serif", minHeight: "100vh" }}>
      <GS />

      {/* ── NAVBAR ── */}
      <nav style={{ background: "rgba(10,10,10,.96)", borderBottom: "1px solid #181818", backdropFilter: "blur(24px)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, background: Y, display: "flex", alignItems: "center", justifyContent: "center", clipPath: "polygon(0 0,82% 0,100% 100%,18% 100%)" }}>
              <Zap size={20} color={BG} strokeWidth={2.5} />
            </div>
            <span className="bb" style={{ fontSize: "1.85rem", color: Y }}>FORGE<span style={{ color: "#fff" }}>GYM</span></span>
          </div>

          <div className="desktop-only" style={{ display: "flex", gap: 36 }}>
            {["Programs", "Pricing", "Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-a">{l}</a>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button className="btn-y desktop-only" style={{ padding: "10px 32px", fontSize: "1.05rem" }}>JOIN NOW</button>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", display: "none", padding: 4 }} className="mobile-show">
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div style={{ background: "#0C0C0C", borderTop: "1px solid #1e1e1e", padding: "16px 28px 24px" }}>
            {["Programs", "Pricing", "Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                style={{ display: "block", padding: "13px 0", color: "#bbb", textDecoration: "none", borderBottom: "1px solid #1a1a1a", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", fontSize: ".9rem" }}>
                {l}
              </a>
            ))}
            <button className="btn-y" style={{ width: "100%", padding: "14px", fontSize: "1.1rem", marginTop: 18 }}>JOIN NOW</button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="grid-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden", padding: "80px 28px 64px" }}>
        {/* Scanline */}
        <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,rgba(250,204,21,.5),transparent)`, animation: "scanY 4s linear infinite", pointerEvents: "none" }} />
        {/* Left bar */}
        <div style={{ position: "absolute", left: 0, top: "15%", bottom: "15%", width: 4, background: `linear-gradient(180deg,transparent,${Y},transparent)` }} />
        {/* Right glow */}
        <div style={{ position: "absolute", right: -100, top: "50%", transform: "translateY(-50%)", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(250,204,21,.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        {/* Corner tag */}
        <div style={{ position: "absolute", top: 28, right: 28, borderTop: `2px solid ${Y}`, borderRight: `2px solid ${Y}`, width: 32, height: 32 }} />
        <div style={{ position: "absolute", bottom: 90, left: 28, borderBottom: `2px solid rgba(250,204,21,.3)`, borderLeft: `2px solid rgba(250,204,21,.3)`, width: 24, height: 24 }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%" }}>
          <div className="fu1" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(250,204,21,.06)", border: "1px solid rgba(250,204,21,.18)", padding: "6px 16px", borderRadius: 2, marginBottom: 28 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: Y, boxShadow: `0 0 8px ${Y}` }} />
            <span style={{ color: Y, fontSize: ".74rem", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>Now Enrolling — Limited Spots Available</span>
          </div>

          <h1 className="bb glitch fu2 hero-h1" style={{ fontSize: "clamp(4.5rem, 11vw, 9rem)", lineHeight: .9, marginBottom: 28, letterSpacing: ".02em" }}>
            FORGE<br />
            <span style={{ color: Y }}>YOUR</span><br />
            LIMITS
          </h1>

          <p className="fu3" style={{ fontSize: "1.1rem", color: "#888", maxWidth: 460, lineHeight: 1.8, marginBottom: 44, fontWeight: 400 }}>
            Elite training programs engineered for those who refuse to settle. Real coaches. Real results. Zero excuses.
          </p>

          <div className="fu4" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button className="btn-y pulse-glow" style={{ padding: "16px 48px", fontSize: "1.35rem" }}>
              JOIN NOW <ArrowRight size={18} />
            </button>
            <button className="btn-o" style={{ padding: "16px 48px", fontSize: "1.35rem" }}>
              VIEW PROGRAMS
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ maxWidth: 1280, margin: "68px auto 0", width: "100%" }}>
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "#161616", border: "1px solid #161616", borderRadius: 3, overflow: "hidden" }}>
            {[{ n: "2,400+", l: "Active Members" }, { n: "15+", l: "Expert Coaches" }, { n: "98%", l: "Success Rate" }, { n: "8 Yrs", l: "In Business" }].map(({ n, l }) => (
              <div key={l} style={{ background: "#0C0C0C", padding: "26px 16px", textAlign: "center" }}>
                <div className="bb" style={{ fontSize: "2.6rem", color: Y, textShadow: `0 0 20px rgba(250,204,21,.4)` }}>{n}</div>
                <div style={{ color: "#555", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" className="stripe-bg" style={{ padding: "100px 28px", background: "#060606" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 60 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 28, height: 3, background: Y }} />
              <span style={{ color: Y, fontSize: ".73rem", fontWeight: 700, letterSpacing: ".17em", textTransform: "uppercase" }}>Training Programs</span>
            </div>
            <h2 className="bb" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)", lineHeight: .95, letterSpacing: ".03em" }}>
              CHOOSE YOUR<br /><span style={{ color: Y }}>BATTLEGROUND</span>
            </h2>
          </div>

          <div className="programs-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {programs.map(({ Icon, name, tag, desc, features, freq, accentColor }) => (
              <div key={name} className="prog-card">
                <div style={{ padding: "30px 26px 0", background: "linear-gradient(135deg,#111,#0C0C0C)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                    <div style={{ width: 52, height: 52, background: `rgba(250,204,21,.07)`, border: `1px solid rgba(250,204,21,.18)`, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 3 }}>
                      <Icon size={26} color={accentColor} />
                    </div>
                    <span style={{ background: `rgba(250,204,21,.08)`, color: Y, fontSize: ".63rem", fontWeight: 700, letterSpacing: ".16em", padding: "4px 10px", border: `1px solid rgba(250,204,21,.2)`, borderRadius: 2 }}>
                      {tag}
                    </span>
                  </div>
                  <h3 className="bb" style={{ fontSize: "2rem", letterSpacing: ".04em", marginBottom: 10 }}>{name}</h3>
                  <p style={{ color: "#666", fontSize: ".88rem", lineHeight: 1.75, marginBottom: 26 }}>{desc}</p>
                </div>

                <div style={{ padding: "22px 26px 24px", borderTop: "1px solid #1a1a1a" }}>
                  {features.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <Check size={13} color={Y} strokeWidth={3} style={{ flexShrink: 0 }} />
                      <span style={{ color: "#aaa", fontSize: ".86rem" }}>{f}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 18, paddingTop: 14, borderTop: "1px solid #181818" }}>
                    <Clock size={13} color="#444" />
                    <span style={{ color: "#444", fontSize: ".75rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>{freq}</span>
                  </div>
                </div>

                <div style={{ padding: "0 26px 26px" }}>
                  <button className="btn-y" style={{ width: "100%", padding: "12px", fontSize: ".98rem" }}>
                    LEARN MORE <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="grid-bg" style={{ padding: "100px 28px", background: BG }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 68 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 28, height: 3, background: Y }} />
              <span style={{ color: Y, fontSize: ".73rem", fontWeight: 700, letterSpacing: ".17em", textTransform: "uppercase" }}>Membership Plans</span>
              <div style={{ width: 28, height: 3, background: Y }} />
            </div>
            <h2 className="bb" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)", lineHeight: .95, letterSpacing: ".03em" }}>
              PICK YOUR<br /><span style={{ color: Y }}>WEAPON</span>
            </h2>
            <p style={{ color: "#555", marginTop: 16, fontSize: ".95rem", maxWidth: 440, margin: "16px auto 0" }}>No hidden fees. Cancel anytime. Built for athletes and beginners alike.</p>
          </div>

          <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, alignItems: "start" }}>
            {tiers.map(({ name, price, sub, features, cta, hot }) => (
              <div key={name} className={hot ? "plan-hot" : "plan-card"} style={{ borderRadius: 4, overflow: "hidden", ...(hot ? { transform: "scale(1.04)" } : {}) }}>
                {hot && (
                  <div style={{ background: Y, padding: "8px 20px", textAlign: "center" }}>
                    <span className="bb" style={{ color: BG, fontSize: "1rem", letterSpacing: ".1em" }}>★ MOST POPULAR ★</span>
                  </div>
                )}
                <div style={{ padding: "28px 24px" }}>
                  <span style={{ color: "#444", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase" }}>{sub}</span>
                  <h3 className="bb" style={{ fontSize: "2.1rem", color: hot ? Y : "#fff", letterSpacing: ".07em", marginTop: 4 }}>{name}</h3>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "8px 0 24px" }}>
                    <span className="bb" style={{ fontSize: "3.6rem", lineHeight: 1, color: hot ? Y : "#fff" }}>${price}</span>
                    <span style={{ color: "#444", fontSize: ".88rem" }}>/month</span>
                  </div>

                  <div style={{ marginBottom: 26 }}>
                    {features.map(({ t, on }) => (
                      <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 11, opacity: on ? 1 : 0.3 }}>
                        {on ? <Check size={15} color={Y} strokeWidth={2.5} style={{ flexShrink: 0 }} /> : <X size={15} color="#555" strokeWidth={2} style={{ flexShrink: 0 }} />}
                        <span style={{ color: on ? "#ccc" : "#555", fontSize: ".86rem" }}>{t}</span>
                      </div>
                    ))}
                  </div>

                  <button className={hot ? "btn-y" : "btn-o"} style={{ width: "100%", padding: "14px", fontSize: "1.05rem" }}>
                    {cta}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 56, flexWrap: "wrap" }}>
            {[
              { Icon: Shield, label: "No contracts" },
              { Icon: Trophy, label: "Results guaranteed" },
              { Icon: Star, label: "5-star rated" },
              { Icon: Users, label: "Expert community" },
            ].map(({ Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, color: "#555" }}>
                <Icon size={16} color={Y} />
                <span style={{ fontSize: ".82rem", fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="stripe-bg" style={{ padding: "100px 28px", background: "#050505" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 60 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 28, height: 3, background: Y }} />
              <span style={{ color: Y, fontSize: ".73rem", fontWeight: 700, letterSpacing: ".17em", textTransform: "uppercase" }}>Get In Touch</span>
            </div>
            <h2 className="bb" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)", lineHeight: .95, letterSpacing: ".03em" }}>
              READY TO<br /><span style={{ color: Y }}>COMMIT?</span>
            </h2>
          </div>

          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.45fr", gap: 52 }}>
            {/* Info */}
            <div>
              <p style={{ color: "#666", lineHeight: 1.85, marginBottom: 40, fontSize: ".95rem" }}>
                Drop us a message or visit our facility. Our team responds within 24 hours. No spam. Just gains.
              </p>

              {[
                { Icon: Phone, label: "Phone", val: "+1 (555) 823-FORGE" },
                { Icon: Mail, label: "Email", val: "train@forgegym.io" },
                { Icon: MapPin, label: "Location", val: "1847 Industrial Blvd, Unit 4\nSteel City, TX 77002" },
              ].map(({ Icon, label, val }) => (
                <div key={label} style={{ display: "flex", gap: 16, marginBottom: 26 }}>
                  <div style={{ width: 50, height: 50, minWidth: 50, background: "rgba(250,204,21,.05)", border: "1px solid rgba(250,204,21,.14)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 3 }}>
                    <Icon size={20} color={Y} />
                  </div>
                  <div>
                    <div style={{ color: "#444", fontSize: ".68rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                    <div style={{ color: "#ccc", fontSize: ".92rem", whiteSpace: "pre-line", lineHeight: 1.6 }}>{val}</div>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 32, padding: "22px 20px", background: "#0A0A0A", border: "1px solid #1d1d1d", borderRadius: 3, animation: "borderPulse 3s ease-in-out infinite" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <Clock size={14} color={Y} />
                  <span style={{ color: Y, fontSize: ".7rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase" }}>Opening Hours</span>
                </div>
                {[{ d: "Mon – Fri", t: "5:00 AM – 11:00 PM" }, { d: "Saturday", t: "6:00 AM – 10:00 PM" }, { d: "Sunday", t: "7:00 AM – 8:00 PM" }].map(({ d, t }) => (
                  <div key={d} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #181818" }}>
                    <span style={{ color: "#777", fontSize: ".84rem" }}>{d}</span>
                    <span style={{ color: "#ddd", fontSize: ".84rem", fontWeight: 600 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div style={{ background: "#0C0C0C", border: "1px solid #1e1e1e", borderRadius: 4, padding: "38px 34px" }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ width: 68, height: 68, background: "rgba(250,204,21,.08)", border: `2px solid ${Y}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 22px", animation: "pulseGlow 2s ease-in-out infinite" }}>
                    <Check size={32} color={Y} />
                  </div>
                  <h3 className="bb" style={{ fontSize: "2.2rem", color: Y, marginBottom: 8 }}>MESSAGE SENT</h3>
                  <p style={{ color: "#666" }}>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h3 className="bb" style={{ fontSize: "1.9rem", marginBottom: 26, letterSpacing: ".04em" }}>SEND A MESSAGE</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    {[["name", "Your Name", "Alex Johnson"], ["email", "Email", "alex@example.com"]].map(([k, label, ph]) => (
                      <div key={k}>
                        <label style={{ display: "block", color: "#555", fontSize: ".68rem", fontWeight: 700, letterSpacing: ".13em", textTransform: "uppercase", marginBottom: 7 }}>{label}</label>
                        <input value={form[k]} onChange={u(k)} placeholder={ph} style={{ width: "100%", padding: "12px 14px", borderRadius: 3, fontSize: ".92rem" }} />
                      </div>
                    ))}
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: "block", color: "#555", fontSize: ".68rem", fontWeight: 700, letterSpacing: ".13em", textTransform: "uppercase", marginBottom: 7 }}>Subject</label>
                    <input value={form.subject} onChange={u("subject")} placeholder="I want to join..." style={{ width: "100%", padding: "12px 14px", borderRadius: 3, fontSize: ".92rem" }} />
                  </div>
                  <div style={{ marginBottom: 26 }}>
                    <label style={{ display: "block", color: "#555", fontSize: ".68rem", fontWeight: 700, letterSpacing: ".13em", textTransform: "uppercase", marginBottom: 7 }}>Message</label>
                    <textarea value={form.message} onChange={u("message")} placeholder="Tell us about your goals and current fitness level..." rows={5} style={{ width: "100%", padding: "12px 14px", borderRadius: 3, fontSize: ".92rem", resize: "vertical" }} />
                  </div>
                  <button onClick={handleSend} className="btn-y" style={{ width: "100%", padding: "16px", fontSize: "1.2rem" }}>
                    SEND MESSAGE <ArrowRight size={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#000", borderTop: "1px solid #161616", padding: "64px 28px 28px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 52 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, background: Y, display: "flex", alignItems: "center", justifyContent: "center", clipPath: "polygon(0 0,82% 0,100% 100%,18% 100%)" }}>
                  <Zap size={18} color={BG} strokeWidth={2.5} />
                </div>
                <span className="bb" style={{ fontSize: "1.75rem", color: Y }}>FORGE<span style={{ color: "#fff" }}>GYM</span></span>
              </div>
              <p style={{ color: "#3e3e3e", fontSize: ".88rem", lineHeight: 1.85, maxWidth: 270, marginBottom: 24 }}>
                Where ordinary people build extraordinary bodies. Est. 2016. Steel City's premier training facility.
              </p>
              <div style={{ display: "flex", gap: 18 }}>
                {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="social-a"><Icon size={20} /></a>
                ))}
              </div>
            </div>

            {[
              { title: "Programs", links: ["Strength Forge", "HIIT Protocol", "1-on-1 Coaching", "Group Classes", "Nutrition Plans"] },
              { title: "Membership", links: ["Basic Plan", "Pro Plan", "Elite Plan", "Corporate", "Student Discount"] },
              { title: "Company", links: ["About Us", "Our Coaches", "Careers", "Blog", "Contact"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="bb" style={{ fontSize: "1.1rem", color: Y, letterSpacing: ".1em", marginBottom: 18 }}>{title}</h4>
                {links.map(l => (
                  <a key={l} href="#" className="fl" style={{ display: "flex", alignItems: "center", gap: 4, color: "#3e3e3e", fontSize: ".86rem", marginBottom: 10 }}>
                    <ChevronRight size={11} style={{ flexShrink: 0 }} />{l}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid #131313", paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ color: "#333", fontSize: ".78rem" }}>© 2025 ForgeGym. All rights reserved.</span>
            <div style={{ display: "flex", gap: 28 }}>
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
                <a key={l} href="#" className="fl" style={{ color: "#333", fontSize: ".78rem", textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
