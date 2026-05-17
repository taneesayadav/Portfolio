import { useEffect, useRef, useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const SKILLS = [
  {
    label: "Languages & Databases",
    color: "cyan",
    items: ["Java", "Python", "JavaScript", "SQL", "MySQL"],
  },
  {
    label: "Frontend & Tools",
    color: "teal",
    items: ["HTML5", "CSS3", "React.js", "Git", "GitHub", "VS Code", "Maven"],
  },
  {
    label: "CS Concepts & Soft Skills",
    color: "purple",
    items: ["DSA", "OOP", "DBMS", "MVC", "DAO", "Problem-Solving", "Leadership", "Teamwork"],
  },
];

const PROJECTS = [
  {
    badge: "REACT ECOSYSTEM",
    accentClass: "blue",
    period: "Jan 2026 – Feb 2026",
    title: "Smart Expense Tracker",
    points: [
      "Web app to monitor and map dynamic transaction insights",
      "Expense categorization, budget threshold trackers & UI graphs",
      "Reusable components bound to local storage for fast state sync",
    ],
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Local Storage"],
  },
  {
    badge: "ENTERPRISE JAVA",
    accentClass: "purple",
    period: "Mar 2025 – Jul 2025",
    title: "Real-Time Language Translator",
    points: [
      "Full-stack multilingual site with MVC & DAO architecture",
      "Maven-backed modular builds and structured SQL data bindings",
      "Handles high-frequency translation logs efficiently",
    ],
    tags: ["Java", "SQL", "Maven", "JavaScript", "MVC Pattern", "DAO"],
  },
];

const EDUCATION = [
  {
    dotColor: "#63b3ed",
    glow: "0 0 10px rgba(99,179,237,0.6)",
    years: "2023 – 2027",
    school: "Galgotias University, Greater Noida",
    degree: "B.Tech — Computer Science Engineering",
    badge: "CGPA: 8.61 / 10",
    badgeColor: "#63b3ed",
  },
  {
    dotColor: "#b794f4",
    glow: "none",
    years: "2021 – 2022",
    school: "Ravindra Nath Tagore Inter College",
    degree: "Class XII (UP Board)",
    badge: "Aggregate: 71%",
    badgeColor: "#b794f4",
  },
  {
    dotColor: "#68d391",
    glow: "none",
    years: "2019 – 2020",
    school: "Vaidik Inter College",
    degree: "Class X (UP Board)",
    badge: "Aggregate: 81.5%",
    badgeColor: "#68d391",
  },
];

// ─── PARTICLE CANVAS ─────────────────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const frameRef = useRef(0);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const COLORS = [
      "rgba(99,179,237,",
      "rgba(129,230,217,",
      "rgba(159,122,234,",
      "rgba(66,153,225,",
    ];

    const rand = (a, b) => Math.random() * (b - a) + a;

    const makeParticle = (W, H) => ({
      x: rand(0, W),
      y: rand(0, H),
      vx: rand(-0.25, 0.25),
      vy: rand(-0.25, 0.25),
      r: rand(1, 2.5),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      alpha: rand(0.3, 0.8),
      pulse: rand(0, Math.PI * 2),
      pulseSpeed: rand(0.005, 0.015),
    });

    let W, H;
    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      const count = Math.min(130, Math.floor((W * H) / 11000));
      particlesRef.current = Array.from({ length: count }, () => makeParticle(W, H));
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouse);

    const animate = () => {
      frameRef.current++;
      ctx.clearRect(0, 0, W, H);
      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      for (const p of particles) {
        p.pulse += p.pulseSpeed;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const md = Math.sqrt(dx * dx + dy * dy);
        if (md < 80) { p.x += (dx / md) * 0.5; p.y += (dy / md) * 0.5; }
        const a = Math.min(p.alpha + Math.sin(p.pulse) * 0.2, 1);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + a + ")";
        ctx.fill();
      }

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99,179,237,${(1 - d / 100) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(99,179,237,${(1 - d / 150) * 0.35})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // occasional ripple
      if (frameRef.current % 300 === 0) {
        const cols = ["rgba(99,179,237,", "rgba(159,122,234,", "rgba(129,230,217,"];
        const px = rand(0, W), py = rand(0, H);
        const c = cols[Math.floor(rand(0, cols.length))];
        let r = 0;
        const maxR = rand(60, 120);
        const ripple = () => {
          if (r > maxR) return;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.strokeStyle = c + (0.3 * (1 - r / maxR)) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
          r += 2;
          requestAnimationFrame(ripple);
        };
        ripple();
      }

      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", top: 0, left: 0,
        width: "100%", height: "100%",
        zIndex: 0, pointerEvents: "none",
      }}
    />
  );
}

// ─── TERMINAL CARD ────────────────────────────────────────────────────────────
function TerminalCard() {
  const [cursor, setCursor] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setCursor((c) => !c), 530);
    return () => clearInterval(t);
  }, []);

  const kv = (k, v, isNum = false) => (
    <div style={{ marginBottom: 6, fontFamily: "monospace", fontSize: 12 }}>
      <span style={{ color: "#63b3ed" }}>"{k}"</span>:{" "}
      <span style={{ color: isNum ? "#fbbf24" : "#86efac" }}>{isNum ? v : `"${v}"`}</span>,
    </div>
  );

  return (
    <div style={{
      background: "rgba(9,13,22,0.9)", border: "1px solid rgba(99,179,237,0.18)",
      borderRadius: 18, padding: 22,
    }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid rgba(100,116,139,0.15)" }}>
        {[["#ef4444", 0.7], ["#eab308", 0.7], ["#22c55e", 0.7]].map(([c], i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c, opacity: 0.7 }} />
        ))}
        <span style={{ fontSize: 10, color: "#475569", marginLeft: 8, fontFamily: "monospace" }}>profile.json</span>
      </div>
      {kv("status", "Active Explorer")}
      <div style={{ marginBottom: 6, fontFamily: "monospace", fontSize: 12 }}>
        <span style={{ color: "#63b3ed" }}>"solved"</span>:{" "}
        <span style={{ color: "#fbbf24" }}>300</span>
        <span style={{ color: "#94a3b8" }}>+ problems,</span>
      </div>
      {kv("languages", "Java, Python, JS")}
      {kv("frameworks", "React.js, MySQL")}
      {kv("arch", "MVC, DAO")}
      <div style={{ fontFamily: "monospace", fontSize: 12 }}>
        <span style={{ color: "#63b3ed" }}>"cgpa"</span>:{" "}
        <span style={{ color: "#fbbf24" }}>8.61</span>
        <span style={{ color: "#94a3b8" }}> / 10</span>
        <span style={{
          display: "inline-block", width: 2, height: 13,
          background: cursor ? "#63b3ed" : "transparent",
          marginLeft: 3, verticalAlign: "middle",
          transition: "background 0.1s",
        }} />
      </div>
    </div>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────
function SectionHeader({ label, title }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <span style={{ fontFamily: "monospace", fontSize: 11, color: "#63b3ed", letterSpacing: 3, textTransform: "uppercase", display: "block", marginBottom: 6 }}>
        {label}
      </span>
      <h2 style={{ fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 800, color: "#fff", margin: 0 }}>{title}</h2>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const navLinks = [
    { href: "#skills", label: ".skills()" },
    { href: "#projects", label: ".projects()" },
    { href: "#experience", label: ".exp()" },
    { href: "#education", label: ".edu()" },
  ];

  const s = {
    page: { minHeight: "100vh", background: "#020812", color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif", overflowX: "hidden" },
    nav: {
      position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)",
      width: "92%", maxWidth: 900, zIndex: 100,
      background: "rgba(8,13,25,0.75)", backdropFilter: "blur(20px)",
      border: "1px solid rgba(99,179,237,0.18)", borderRadius: 16,
      padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center",
    },
    logo: { fontFamily: "monospace", fontWeight: 900, fontSize: 15, color: "#fff", letterSpacing: 3 },
    navLinks: { display: "flex", gap: 28 },
    navA: { color: "#94a3b8", textDecoration: "none", fontSize: 12, fontFamily: "monospace" },
    hero: {
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "100px 24px 60px", maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 10,
    },
    heroGrid: { display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "center", width: "100%" },
    badge: {
      display: "inline-flex", alignItems: "center", gap: 8,
      background: "rgba(99,179,237,0.08)", border: "1px solid rgba(99,179,237,0.3)",
      color: "#63b3ed", fontSize: 11, fontFamily: "monospace", padding: "6px 14px", borderRadius: 50, marginBottom: 20,
    },
    h1: { fontSize: "clamp(40px,7vw,68px)", fontWeight: 900, lineHeight: 1.05, color: "#fff", margin: "0 0 6px" },
    tagline: { fontFamily: "monospace", color: "#64748b", fontSize: 14, marginBottom: 16 },
    bio: { color: "#94a3b8", fontSize: 14, lineHeight: 1.8, maxWidth: 460, marginBottom: 24 },
    contactRow: { display: "flex", gap: 20, flexWrap: "wrap", fontSize: 11, fontFamily: "monospace", color: "#64748b", marginBottom: 28 },
    ctaRow: { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" },
    btnPrimary: {
      background: "linear-gradient(135deg,#63b3ed,#4299e1)", color: "#020812",
      fontWeight: 800, padding: "12px 24px", borderRadius: 12, textDecoration: "none",
      fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6,
    },
    iconLinks: { display: "flex", gap: 8 },
    iconBtn: {
      width: 44, height: 44, background: "rgba(15,23,42,0.8)",
      border: "1px solid rgba(100,116,139,0.3)", borderRadius: 12,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#64748b", textDecoration: "none", fontSize: 13, fontFamily: "monospace", fontWeight: 700,
    },
    wrap: { maxWidth: 960, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 10 },
    sec: { marginBottom: 90, scrollMarginTop: 90 },
    skillsGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 },
    skillCard: {
      background: "rgba(9,13,22,0.5)", border: "1px solid rgba(100,116,139,0.2)",
      borderRadius: 16, padding: 22, backdropFilter: "blur(8px)",
    },
    skillTitle: { fontWeight: 700, fontSize: 13, marginBottom: 14, paddingBottom: 10, borderBottom: "1px solid rgba(100,116,139,0.15)" },
    tags: { display: "flex", flexWrap: "wrap", gap: 7 },
    tag: { background: "rgba(15,23,42,0.9)", color: "#94a3b8", fontSize: 11, padding: "5px 10px", borderRadius: 8, border: "1px solid rgba(100,116,139,0.2)", fontFamily: "monospace" },
    projGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
    projCard: {
      background: "linear-gradient(145deg,rgba(9,13,22,0.95),rgba(9,13,22,0.6))",
      border: "1px solid rgba(100,116,139,0.2)", borderRadius: 20, padding: 26,
      display: "flex", flexDirection: "column",
    },
    projMeta: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
    projBadge: { fontSize: 10, fontFamily: "monospace", fontWeight: 700, padding: "3px 10px", borderRadius: 6 },
    projDate: { fontSize: 11, fontFamily: "monospace", color: "#475569" },
    projTitle: { fontSize: 18, fontWeight: 800, color: "#fff", marginBottom: 12 },
    projPoints: { listStyle: "disc", listStylePosition: "inside", color: "#94a3b8", fontSize: 13, lineHeight: 1.7, marginBottom: 16, flex: 1, paddingLeft: 0 },
    projTags: { display: "flex", flexWrap: "wrap", gap: 6, paddingTop: 14, borderTop: "1px solid rgba(100,116,139,0.15)" },
    ptag: { fontSize: 10, fontFamily: "monospace", background: "rgba(2,8,18,0.8)", color: "#64748b", padding: "3px 8px", borderRadius: 6, border: "1px solid rgba(100,116,139,0.2)" },
    expCard: {
      background: "rgba(9,13,22,0.4)", border: "1px solid rgba(100,116,139,0.2)",
      borderLeft: "3px solid #63b3ed", borderRadius: 18, padding: 26,
    },
    expTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, flexWrap: "wrap", gap: 10 },
    expTitle: { fontSize: 17, fontWeight: 800, color: "#fff" },
    expCompany: { color: "#63b3ed", fontSize: 12, fontFamily: "monospace", marginTop: 3 },
    expPeriod: { fontSize: 11, fontFamily: "monospace", color: "#475569", background: "rgba(15,23,42,0.8)", padding: "5px 12px", borderRadius: 8, border: "1px solid rgba(100,116,139,0.2)" },
    expPoints: { listStyle: "disc", listStylePosition: "inside", color: "#94a3b8", fontSize: 13, lineHeight: 1.8, paddingLeft: 0 },
    eduTimeline: { borderLeft: "1px solid rgba(100,116,139,0.25)", paddingLeft: 28, marginLeft: 8, display: "flex", flexDirection: "column", gap: 36 },
    eduItem: { position: "relative" },
    eduYear: { fontSize: 11, fontFamily: "monospace", color: "#475569", marginBottom: 4 },
    eduSchool: { fontSize: 16, fontWeight: 800, color: "#fff" },
    eduDegree: { color: "#94a3b8", fontSize: 13, marginTop: 4 },
    bottomGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
    bottomCard: { background: "rgba(9,13,22,0.4)", border: "1px solid rgba(100,116,139,0.2)", borderRadius: 18, padding: 24 },
    bottomTitle: { fontSize: 15, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", gap: 8, paddingBottom: 14, borderBottom: "1px solid rgba(100,116,139,0.15)", marginBottom: 16 },
    achItem: { display: "flex", alignItems: "flex-start", gap: 8, color: "#94a3b8", fontSize: 13, lineHeight: 1.6, marginBottom: 12 },
    achDot: { width: 6, height: 6, borderRadius: "50%", background: "#63b3ed", marginTop: 7, flexShrink: 0 },
    certItem: { display: "flex", alignItems: "center", gap: 12, background: "rgba(15,23,42,0.6)", border: "1px solid rgba(100,116,139,0.2)", borderRadius: 12, padding: "12px 14px", marginBottom: 10 },
    certName: { fontSize: 13, fontWeight: 700, color: "#fff" },
    certBy: { fontSize: 11, fontFamily: "monospace", color: "#475569", marginTop: 2 },
    footer: {
      position: "relative", zIndex: 10, borderTop: "1px solid rgba(100,116,139,0.12)",
      background: "rgba(2,5,12,0.95)", padding: "40px 24px", textAlign: "center",
    },
    footLinks: { display: "flex", justifyContent: "center", gap: 32, marginBottom: 16, flexWrap: "wrap" },
    footLink: { color: "#94a3b8", textDecoration: "none", fontSize: 13, display: "flex", alignItems: "center", gap: 6 },
    footCopy: { fontFamily: "monospace", fontSize: 10, color: "#334155" },
  };

  const skillTitleColor = { cyan: "#63b3ed", teal: "#81e6d9", purple: "#b794f4" };
  const projBadgeStyle = {
    blue: { background: "rgba(99,179,237,0.1)", color: "#63b3ed", border: "1px solid rgba(99,179,237,0.25)" },
    purple: { background: "rgba(159,122,234,0.1)", color: "#b794f4", border: "1px solid rgba(159,122,234,0.25)" },
  };

  return (
    <div style={s.page}>
      <ParticleCanvas />

      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.logo}>
          <span style={{ color: "#63b3ed" }}>&lt;</span>TY<span style={{ color: "#63b3ed" }}>/&gt;</span>
        </div>
        <div style={s.navLinks}>
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} style={s.navA}
              onMouseEnter={e => (e.target.style.color = "#63b3ed")}
              onMouseLeave={e => (e.target.style.color = "#94a3b8")}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <header style={s.hero}>
        <div style={s.heroGrid}>
          <div>
            <div style={s.badge}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#63b3ed", animation: "ping 1.5s infinite" }} />
              Ready to Contribute & Innovate
            </div>
            <h1 style={s.h1}>
              Taneesa<br />
              <span style={{ background: "linear-gradient(135deg,#63b3ed,#81e6d9,#9f7aea)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Yadav
              </span>
            </h1>
            <p style={s.tagline}>// B.Tech Computer Science Engineering Student</p>
            <p style={s.bio}>
              Results-driven student at Galgotias University with deep foundations in Data Structures & Algorithms, OOP, and Web Development. Strong history of writing clean backend scripts and prototyping frontend systems.
            </p>
            <div style={s.contactRow}>
              <span>📞 +91 9555696683</span>
              <span>📍 Greater Noida, UP</span>
            </div>
            <div style={s.ctaRow}>
              <a href="mailto:taneesayadav@gmail.com" style={s.btnPrimary}>Hire Me Now →</a>
              <div style={s.iconLinks}>
                {[["GH", "https://github.com"], ["in", "https://linkedin.com"], ["LC", "https://leetcode.com"]].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" style={s.iconBtn}
                    onMouseEnter={e => { e.currentTarget.style.color = "#63b3ed"; e.currentTarget.style.borderColor = "rgba(99,179,237,0.4)"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "#64748b"; e.currentTarget.style.borderColor = "rgba(100,116,139,0.3)"; }}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <TerminalCard />
        </div>
      </header>

      <div style={s.wrap}>

        {/* SKILLS */}
        <section id="skills" style={s.sec}>
          <SectionHeader label="// Technical Assets" title="Skills & Frameworks" />
          <div style={s.skillsGrid}>
            {SKILLS.map(({ label, color, items }) => (
              <div key={label} style={s.skillCard}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(99,179,237,0.35)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(100,116,139,0.2)"; e.currentTarget.style.transform = "none"; }}>
                <div style={{ ...s.skillTitle, color: skillTitleColor[color] }}>{label}</div>
                <div style={s.tags}>
                  {items.map(t => <span key={t} style={s.tag}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={s.sec}>
          <SectionHeader label="// Extensive Repositories" title="Academic Projects" />
          <div style={s.projGrid}>
            {PROJECTS.map(({ badge, accentClass, period, title, points, tags }) => (
              <div key={title} style={s.projCard}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(99,179,237,0.3)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(100,116,139,0.2)"; e.currentTarget.style.transform = "none"; }}>
                <div style={s.projMeta}>
                  <span style={{ ...s.projBadge, ...projBadgeStyle[accentClass] }}>{badge}</span>
                  <span style={s.projDate}>{period}</span>
                </div>
                <div style={s.projTitle}>{title}</div>
                <ul style={s.projPoints}>
                  {points.map(p => <li key={p}>{p}</li>)}
                </ul>
                <div style={s.projTags}>
                  {tags.map(t => <span key={t} style={s.ptag}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" style={s.sec}>
          <SectionHeader label="// Field Exposure" title="Internship Experience" />
          <div style={s.expCard}>
            <div style={s.expTop}>
              <div>
                <div style={s.expTitle}>Android Developer Virtual Intern</div>
                <div style={s.expCompany}>EduSkills Platform</div>
              </div>
              <span style={s.expPeriod}>Aug 2025 – Oct 2025</span>
            </div>
            <ul style={s.expPoints}>
              <li>Engineered mobile deployment components using fundamental Android framework patterns</li>
              <li>Immersive testing workflows covering SDLC, defect tracking, and Git branch pipelines</li>
            </ul>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" style={s.sec}>
          <SectionHeader label="// Academic Timeline" title="Education History" />
          <div style={s.eduTimeline}>
            {EDUCATION.map(({ dotColor, glow, years, school, degree, badge, badgeColor }) => (
              <div key={school} style={s.eduItem}>
                <div style={{ position: "absolute", width: 10, height: 10, borderRadius: "50%", background: dotColor, boxShadow: glow, left: -34, top: 6 }} />
                <div style={s.eduYear}>{years}</div>
                <div style={s.eduSchool}>{school}</div>
                <div style={s.eduDegree}>{degree}</div>
                <span style={{ display: "inline-block", fontSize: 10, fontFamily: "monospace", fontWeight: 700, padding: "3px 10px", borderRadius: 6, marginTop: 6, border: `1px solid ${badgeColor}44`, background: `${badgeColor}14`, color: badgeColor }}>
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS + CERTS */}
        <section style={{ ...s.sec }}>
          <div style={s.bottomGrid}>
            <div style={s.bottomCard}>
              <div style={s.bottomTitle}><span>🏆</span> Honors & Achievements</div>
              {["Pre-qualified participant for Smart India Hackathon (SIH) 2025.", "Solved 300+ rigorous programming problems across LeetCode & HackerRank.", "Received Appreciation Certificate for technical volunteering at CodeAstra."].map(a => (
                <div key={a} style={s.achItem}><div style={s.achDot} /><span>{a}</span></div>
              ))}
            </div>
            <div style={s.bottomCard}>
              <div style={{ ...s.bottomTitle }}><span style={{ color: "#b794f4" }}>🎓</span> Verified Certifications</div>
              {[["📱", "Android Developer Internship Cert", "Issued by: EduSkills"], ["✅", "Volunteer Appreciation Certificate", "Issued by: CodeAstra Committee"]].map(([icon, name, by]) => (
                <div key={name} style={s.certItem}>
                  <div style={{ fontSize: 20 }}>{icon}</div>
                  <div><div style={s.certName}>{name}</div><div style={s.certBy}>{by}</div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* FOOTER */}
      <footer style={s.footer}>
        <div style={s.footLinks}>
          <a href="mailto:taneesayadav@gmail.com" style={s.footLink}>📧 taneesayadav@gmail.com</a>
          <span style={{ ...s.footLink, cursor: "default" }}>📍 Greater Noida, Uttar Pradesh</span>
        </div>
        <div style={s.footCopy}>© {new Date().getFullYear()} Taneesa Yadav. All components are responsive.</div>
      </footer>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #020812; }
        @keyframes ping {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.4); }
        }
        @media (max-width: 680px) {
          .hero-grid, .skills-grid, .proj-grid, .bottom-grid { grid-template-columns: 1fr !important; }
        }
        ul { padding-left: 0; }
      `}</style>
    </div>
  );
}
