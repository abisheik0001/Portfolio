import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap');

  :root {
    --bg: #080808;
    --surface: #0f0f0f;
    --border: #1e1e1e;
    --accent: #00ff87;
    --accent2: #0ff;
    --text: #f0f0f0;
    --muted: #555;
    --card: #111;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Syne', sans-serif;
    overflow-x: hidden;
  }

  .cursor-dot {
    position: fixed;
    width: 8px; height: 8px;
    background: var(--accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s, background 0.2s;
  }

  .cursor-ring {
    position: fixed;
    width: 36px; height: 36px;
    border: 1.5px solid var(--accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    transition: all 0.15s ease;
    opacity: 0.6;
  }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 20px 48px;
    border-bottom: 1px solid var(--border);
    background: rgba(8,8,8,0.85);
    backdrop-filter: blur(16px);
  }

  .nav-logo {
    font-size: 18px; font-weight: 800;
    letter-spacing: -0.04em;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }

  .nav-links {
    display: flex; gap: 36px; list-style: none;
  }

  .nav-links a {
    font-family: 'DM Mono', monospace;
    font-size: 12px; color: var(--muted);
    text-decoration: none; letter-spacing: 0.1em;
    text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--accent); }

  .nav-status {
    display: flex; align-items: center; gap: 8px;
    font-family: 'DM Mono', monospace; font-size: 11px; color: var(--muted);
  }
  .status-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--accent);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%,100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.7); }
  }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex; flex-direction: column;
    justify-content: center;
    padding: 120px 48px 80px;
    position: relative;
    overflow: hidden;
  }

  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(0,255,135,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,135,0.04) 1px, transparent 1px);
    background-size: 64px 64px;
    animation: gridShift 20s linear infinite;
  }
  @keyframes gridShift {
    from { background-position: 0 0; }
    to { background-position: 64px 64px; }
  }

  .hero-glow {
    position: absolute;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,135,0.08) 0%, transparent 70%);
    top: -100px; right: -100px;
    pointer-events: none;
    animation: floatGlow 6s ease-in-out infinite;
  }
  @keyframes floatGlow {
    0%,100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-30px) scale(1.05); }
  }

  .hero-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 12px; color: var(--accent);
    letter-spacing: 0.2em; text-transform: uppercase;
    margin-bottom: 24px;
    display: flex; align-items: center; gap: 12px;
    animation: fadeUp 0.8s ease both;
  }
  .eyebrow-line {
    width: 40px; height: 1px; background: var(--accent);
  }

  .hero-title {
    font-size: clamp(52px, 8vw, 100px);
    font-weight: 800;
    line-height: 0.92;
    letter-spacing: -0.04em;
    margin-bottom: 32px;
    animation: fadeUp 0.8s 0.1s ease both;
  }

  .hero-title .line-accent {
    display: block;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }

  .hero-desc {
    max-width: 560px;
    font-size: 16px; line-height: 1.7;
    color: #888;
    margin-bottom: 48px;
    animation: fadeUp 0.8s 0.2s ease both;
  }

  .hero-actions {
    display: flex; gap: 16px; flex-wrap: wrap;
    animation: fadeUp 0.8s 0.3s ease both;
  }

  .btn-primary {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 14px 32px;
    background: var(--accent);
    color: #000; font-weight: 700; font-size: 14px;
    border: none; cursor: pointer;
    letter-spacing: 0.02em;
    transition: all 0.2s;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,255,135,0.3); }

  .btn-outline {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 14px 32px;
    background: transparent;
    color: var(--text); font-weight: 600; font-size: 14px;
    border: 1px solid var(--border); cursor: pointer;
    letter-spacing: 0.02em;
    transition: all 0.2s;
  }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }

  .hero-scroll {
    position: absolute; bottom: 40px; left: 48px;
    display: flex; align-items: center; gap: 12px;
    font-family: 'DM Mono', monospace; font-size: 11px;
    color: var(--muted); letter-spacing: 0.1em;
    animation: fadeUp 0.8s 0.5s ease both;
  }
  .scroll-line {
    width: 1px; height: 48px; background: var(--border);
    position: relative; overflow: hidden;
  }
  .scroll-line::after {
    content: '';
    position: absolute; top: -100%; left: 0;
    width: 100%; height: 50%;
    background: var(--accent);
    animation: scrollDown 2s ease infinite;
  }
  @keyframes scrollDown {
    from { top: -50%; } to { top: 150%; }
  }

  .hero-stats {
    position: absolute; right: 48px; bottom: 40px;
    display: flex; gap: 48px;
    animation: fadeUp 0.8s 0.4s ease both;
  }
  .stat { text-align: right; }
  .stat-num {
    font-size: 36px; font-weight: 800; letter-spacing: -0.04em;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .stat-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px; color: var(--muted);
    letter-spacing: 0.15em; text-transform: uppercase;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* SECTION COMMON */
  .section {
    padding: 120px 48px;
    border-top: 1px solid var(--border);
  }

  .section-label {
    font-family: 'DM Mono', monospace;
    font-size: 11px; color: var(--accent);
    letter-spacing: 0.2em; text-transform: uppercase;
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 16px;
  }
  .section-label::before {
    content: '';
    width: 24px; height: 1px; background: var(--accent);
  }

  .section-title {
    font-size: clamp(32px, 4vw, 52px);
    font-weight: 800; letter-spacing: -0.04em;
    margin-bottom: 64px;
    line-height: 1;
  }

  /* SKILLS */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
  }

  .skill-card {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 24px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s, transform 0.3s;
    cursor: default;
    animation: fadeUp 0.6s ease both;
  }
  .skill-card:hover {
    border-color: var(--accent);
    transform: translateY(-4px);
  }
  .skill-card::before {
    content: '';
    position: absolute; top: 0; left: 0;
    width: 3px; height: 100%;
    background: var(--accent);
    transform: scaleY(0);
    transform-origin: bottom;
    transition: transform 0.3s;
  }
  .skill-card:hover::before { transform: scaleY(1); }

  .skill-icon { font-size: 28px; margin-bottom: 12px; }
  .skill-name { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
  .skill-category {
    font-family: 'DM Mono', monospace;
    font-size: 10px; color: var(--muted);
    letter-spacing: 0.1em; text-transform: uppercase;
  }

  .skill-bar {
    margin-top: 16px;
    height: 2px; background: var(--border);
    position: relative;
  }
  .skill-bar-fill {
    position: absolute; top: 0; left: 0;
    height: 100%;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    transition: width 1.2s cubic-bezier(0.16,1,0.3,1);
  }

  /* EXPERIENCE */
  .timeline {
    position: relative;
    padding-left: 32px;
  }
  .timeline::before {
    content: '';
    position: absolute; top: 0; left: 0;
    width: 1px; height: 100%;
    background: var(--border);
  }

  .timeline-item {
    position: relative;
    padding-bottom: 64px;
    animation: fadeUp 0.6s ease both;
  }
  .timeline-item::before {
    content: '';
    position: absolute; top: 6px; left: -36px;
    width: 9px; height: 9px;
    border: 2px solid var(--accent);
    border-radius: 50%;
    background: var(--bg);
  }
  .timeline-item::after {
    content: '';
    position: absolute; top: 10px; left: -28px;
    width: 28px; height: 1px;
    background: var(--border);
  }

  .timeline-date {
    font-family: 'DM Mono', monospace;
    font-size: 11px; color: var(--accent);
    letter-spacing: 0.1em; margin-bottom: 8px;
  }
  .timeline-role { font-size: 22px; font-weight: 800; margin-bottom: 4px; }
  .timeline-company {
    font-size: 14px; color: var(--muted); margin-bottom: 24px;
    font-family: 'DM Mono', monospace;
  }
  .timeline-points { list-style: none; }
  .timeline-points li {
    position: relative; padding-left: 20px;
    font-size: 14px; color: #888; line-height: 1.7;
    margin-bottom: 10px;
  }
  .timeline-points li::before {
    content: '→';
    position: absolute; left: 0;
    color: var(--accent); font-size: 12px;
  }

  /* PROJECTS */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(440px, 1fr));
    gap: 24px;
  }

  .project-card {
    background: var(--card);
    border: 1px solid var(--border);
    overflow: hidden;
    position: relative;
    transition: border-color 0.3s, transform 0.3s;
    animation: fadeUp 0.6s ease both;
  }
  .project-card:hover {
    border-color: var(--accent);
    transform: translateY(-6px);
  }

  .project-header {
    padding: 32px 32px 24px;
    border-bottom: 1px solid var(--border);
    position: relative;
  }
  .project-num {
    font-family: 'DM Mono', monospace;
    font-size: 11px; color: var(--muted);
    letter-spacing: 0.15em; margin-bottom: 12px;
  }
  .project-title { font-size: 22px; font-weight: 800; margin-bottom: 6px; }
  .project-period {
    font-family: 'DM Mono', monospace;
    font-size: 11px; color: var(--muted);
  }

  .project-body { padding: 24px 32px 28px; }

  .project-points { list-style: none; }
  .project-points li {
    position: relative; padding-left: 18px;
    font-size: 13px; color: #777; line-height: 1.7; margin-bottom: 8px;
  }
  .project-points li::before {
    content: '▸';
    position: absolute; left: 0;
    color: var(--accent); font-size: 11px; top: 2px;
  }

  .project-tags {
    display: flex; flex-wrap: wrap; gap: 8px;
    margin-top: 20px;
  }
  .tag {
    font-family: 'DM Mono', monospace;
    font-size: 10px; padding: 5px 12px;
    border: 1px solid var(--border);
    color: var(--muted); letter-spacing: 0.08em;
    transition: all 0.2s;
  }
  .tag:hover { border-color: var(--accent); color: var(--accent); }

  /* EDUCATION */
  .edu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
  }

  .edu-card {
    border: 1px solid var(--border);
    padding: 28px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s;
    animation: fadeUp 0.6s ease both;
  }
  .edu-card:hover { border-color: var(--accent); }
  .edu-year {
    font-family: 'DM Mono', monospace;
    font-size: 11px; color: var(--accent); margin-bottom: 12px;
  }
  .edu-degree { font-size: 16px; font-weight: 700; margin-bottom: 6px; }
  .edu-school { font-size: 13px; color: var(--muted); margin-bottom: 16px; }
  .edu-score {
    font-size: 28px; font-weight: 800;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .edu-score-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px; color: var(--muted);
    letter-spacing: 0.1em;
  }

  /* CONTACT */
  .contact-wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: start;
  }

  .contact-desc {
    font-size: 16px; color: #888; line-height: 1.7; margin-bottom: 40px;
  }

  .contact-items { display: flex; flex-direction: column; gap: 20px; }
  .contact-item {
    display: flex; align-items: center; gap: 16px;
    padding: 16px 20px;
    border: 1px solid var(--border);
    transition: border-color 0.3s;
  }
  .contact-item:hover { border-color: var(--accent); }
  .contact-icon {
    width: 40px; height: 40px;
    background: rgba(0,255,135,0.08);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; flex-shrink: 0;
  }
  .contact-info { display: flex; flex-direction: column; }
  .contact-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px; color: var(--muted);
    letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 4px;
  }
  .contact-value { font-size: 14px; font-weight: 600; }

  .contact-cta {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 20px 48px;
    background: transparent;
    border: 1px solid var(--accent);
    color: var(--accent); font-size: 16px; font-weight: 700;
    cursor: pointer; width: 100%; justify-content: center;
    margin-top: 32px;
    transition: all 0.3s;
    font-family: 'Syne', sans-serif;
  }
  .contact-cta:hover {
    background: var(--accent); color: #000;
    box-shadow: 0 0 48px rgba(0,255,135,0.2);
  }

  /* FOOTER */
  .footer {
    padding: 32px 48px;
    border-top: 1px solid var(--border);
    display: flex; justify-content: space-between; align-items: center;
  }
  .footer-copy {
    font-family: 'DM Mono', monospace;
    font-size: 11px; color: var(--muted);
  }
  .footer-links { display: flex; gap: 24px; }
  .footer-links a {
    font-family: 'DM Mono', monospace; font-size: 11px;
    color: var(--muted); text-decoration: none;
    transition: color 0.2s;
  }
  .footer-links a:hover { color: var(--accent); }

  /* REVEAL */
  .reveal {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1; transform: translateY(0);
  }

  @media (max-width: 768px) {
    .nav { padding: 16px 24px; }
    .nav-links { display: none; }
    .hero { padding: 100px 24px 80px; }
    .hero-stats { display: none; }
    .section { padding: 80px 24px; }
    .projects-grid { grid-template-columns: 1fr; }
    .contact-wrapper { grid-template-columns: 1fr; }
    .footer { flex-direction: column; gap: 16px; }
  }
`;

const skills = [
  { name: "React.js", icon: "⚛️", category: "Frontend", level: 85 },
  { name: "React Native", icon: "📱", category: "Mobile", level: 80 },
  { name: "Next.js", icon: "▲", category: "Frontend", level: 75 },
  { name: "Node.js", icon: "🟢", category: "Backend", level: 78 },
  { name: "GraphQL", icon: "◈", category: "API", level: 75 },
  { name: "MongoDB", icon: "🍃", category: "Database", level: 72 },
  { name: "PostgreSQL", icon: "🐘", category: "Database", level: 68 },
  { name: "JavaScript", icon: "⚡", category: "Language", level: 88 },
  { name: "Thingsboard", icon: "🌡️", category: "Platform", level: 70 },
  { name: "Git", icon: "⑂", category: "Tools", level: 82 },
];

const projects = [
  {
    num: "01",
    title: "Awesome",
    subtitle: "Social Media Application + Admin Panel",
    period: "Jun 2025 – Aug 2025",
    tags: ["React Native", "React.js", "Node.js", "GraphQL", "MongoDB", "Firebase"],
    points: [
      "Cross-platform mobile app with video content, push notifications, and real-time updates",
      "User auth, OTP verification & push notifications via Firebase",
      "Admin panel for publishing videos, songs, and announcements synced to mobile",
      "Efficient GraphQL + MongoDB backend powering both admin and mobile app",
    ],
  },
  {
    num: "02",
    title: "Semicolon",
    subtitle: "Social Media Management Platform",
    period: "Sep 2025 – Dec 2025 and Mar 2026 - Apr 2026",
    tags: ["Next.js", "Node.js", "PostgreSQL", "SSR", "AI Assistant"],
    points: [
      "Full-stack platform to publish posts, reels, and stories across multiple social accounts",
      "Direct messaging system for follower communication within the platform",
      "Modules: Analytics, Overview, Messages, Comments, Bulk Post, Multi-Post",
      "AI-powered conversational assistant for platform guidance and feature support",
    ],
  },
  {
    num: "03",
    title: "Ankercloud",
    subtitle: "IoT platform",
    period: "Jan 2026 - Feb 2026",
    tags: ["Thingsboard"],
    points: [
      "Developed and customized default and manual widgets to enhance dashboard visualization",
      "Retrieved and processed data from server-side attributes for real-time monitoring",
      "Integrated KPI-based data to provide analytical insights and performance tracking",
      "Designed user-friendly dashboards to improve data interpretation and usability",
    ],
  },
];

export default function Portfolio() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = e.clientX + "px";
        cursorDotRef.current.style.top = e.clientY + "px";
      }
      if (cursorRingRef.current) {
        setTimeout(() => {
          cursorRingRef.current.style.left = e.clientX + "px";
          cursorRingRef.current.style.top = e.clientY + "px";
        }, 80);
      }
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));

    if (skillsRef.current) {
      const skillObs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setSkillsVisible(true); },
        { threshold: 0.2 }
      );
      skillObs.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{style}</style>
      <div ref={cursorDotRef} className="cursor-dot" />
      <div ref={cursorRingRef} className="cursor-ring" />

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">ABISHEIK.DEV</div>
        <ul className="nav-links">
          {["About", "Skills", "Experience", "Projects", "Contact"].map((n) => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} onClick={(e) => { e.preventDefault(); scrollTo(n.toLowerCase()); }}>
                {n}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-status">
          <div className="status-dot" />
          Available for hire
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="about">
        <div className="hero-grid" />
        <div className="hero-glow" />

        <div className="hero-eyebrow">
          <span className="eyebrow-line" />
            Software Engineer · 1+ years XP
        </div>

        <h1 className="hero-title">
          IRAIYARUL<br />
          <span className="line-accent">ABISHEIK A</span>
        </h1>

        <p className="hero-desc">
          Crafting high-performance web and mobile applications with React, React Native, Node.js & GraphQL.
          Passionate about clean architecture and immersive user experiences.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo("projects")}>
            View Work →
          </button>
          <button className="btn-outline" onClick={() => scrollTo("contact")}>
            Let's Talk
          </button>
        </div>

        <div className="hero-scroll">
          <div className="scroll-line" />
          SCROLL
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">1+</div>
            <div className="stat-label">Years XP</div>
          </div>
          <div className="stat">
            <div className="stat-num">3</div>
            <div className="stat-label">Live Projects</div>
          </div>
          <div className="stat">
            <div className="stat-num">10</div>
            <div className="stat-label">Technologies</div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills" ref={skillsRef}>
        <div className="reveal">
          <div className="section-label">Technical Expertise</div>
          <h2 className="section-title">Skills & Stack</h2>
        </div>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div
              className="skill-card reveal"
              key={s.name}
              style={{ animationDelay: `${i * 0.07}s`, transitionDelay: `${i * 0.05}s` }}
            >
              <div className="skill-icon">{s.icon}</div>
              <div className="skill-name">{s.name}</div>
              <div className="skill-category">{s.category}</div>
              <div className="skill-bar">
                <div
                  className="skill-bar-fill"
                  style={{ width: skillsVisible ? `${s.level}%` : "0%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <div className="reveal">
          <div className="section-label">Career Journey</div>
          <h2 className="section-title">Experience</h2>
        </div>
        <div className="timeline">
          <div className="timeline-item reveal">
            <div className="timeline-date">MAR 2025 – APR 2026</div>
            <div className="timeline-role">Software Engineer</div>
            <div className="timeline-company">Mitrahsoft Solutions Private Limited · Madurai, India</div>
            <ul className="timeline-points">
              <li>3-month intensive React.js training — reusable components, state management, responsive UI</li>
              <li>Built mobile app with React Native, Node.js, MongoDB & GraphQL (Jun – Aug 2025)</li>
              <li>Collaborated cross-functionally on mobile UI design and GraphQL data flow</li>
              <li>Joined Next.js + PostgreSQL web project (Sep 2025) — SSR components & dynamic routing</li>
              <li>Improved backend API performance and contributed to GraphQL schema design</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="reveal">
          <div className="section-label">Selected Work</div>
          <h2 className="section-title">Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              className="project-card reveal"
              key={p.num}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-header">
                <div className="project-num">PROJECT {p.num}</div>
                <div className="project-title">{p.title}</div>
                <div className="project-period">{p.subtitle} · {p.period}</div>
              </div>
              <div className="project-body">
                <ul className="project-points">
                  {p.points.map((pt, j) => <li key={j}>{pt}</li>)}
                </ul>
                <div className="project-tags">
                  {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <div className="reveal">
          <div className="section-label">Academic Background</div>
          <h2 className="section-title">Education</h2>
        </div>
        <div className="edu-grid">
          {[
            { year: "2020 – 2024", degree: "B.E. Information Technology", school: "University College of Engineering, BIT Campus · Tiruchirapalli", score: "7.74", label: "CGPA" },
            { year: "Apr 2020", degree: "Higher Secondary Certificate (HSC)", school: "De Britto Hr. Sec. School · Devakottai", score: "76.5%", label: "Percentage" },
            { year: "Apr 2018", degree: "SSLC", school: "Amala Annai Hr. Sec. School · CKarankadu", score: "88.8%", label: "Percentage" },
          ].map((e, i) => (
            <div className="edu-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="edu-year">{e.year}</div>
              <div className="edu-degree">{e.degree}</div>
              <div className="edu-school">{e.school}</div>
              <div className="edu-score">{e.score}</div>
              <div className="edu-score-label">{e.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="contact-wrapper">
          <div className="reveal">
            <div className="section-label">Get In Touch</div>
            <h2 className="section-title">Let's Build<br />Something.</h2>
            <p className="contact-desc">
              Open to full-time roles, freelance projects, and interesting collaborations.
              Reach out — I respond fast.
            </p>
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-info">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">abiashwin198@gmail.com</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📱</div>
                <div className="contact-info">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+91 8610049582</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-info">
                  <span className="contact-label">Location</span>
                  <span className="contact-value">Ramanathapuram, Tamil Nadu - 623 403</span>
                </div>
              </div>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: "0.2s" }}>
            <div style={{
              border: "1px solid var(--border)",
              padding: "40px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "24px",
              background: "var(--card)"
            }}>
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.2 }}>
                Open to<br />
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent2))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  New Opportunities
                </span>
              </div>
              <div style={{ fontSize: 13, color: "#666", lineHeight: 1.7 }}>
                Looking for a role where I can grow as a full-stack developer, contribute to impactful products, and keep pushing my skills further.
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["React / React Native", "Full-Stack Web Apps", "API & Backend Development", "Collaborative Team Environment"].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#888" }}>
                    <span style={{ color: "var(--accent)", fontSize: 10 }}>✦</span> {item}
                  </div>
                ))}
              </div>
              <a href="mailto:abiashwin198@gmail.com" style={{ textDecoration: "none" }}>
                <button className="contact-cta">Send a Message →</button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-copy">© 2025 Iraiyarul Abisheik A. Crafted with intent.</div>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/iraiyarul-abisheik-a-2b848137a/">LinkedIn</a>
          <a href="https://github.com/abisheik0001">GitHub</a>
          <a href="mailto:abiashwin198@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
}