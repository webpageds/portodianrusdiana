"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap,
  Github, Linkedin, Mail, Menu, X, BarChart3, Layers3, Sparkles,
  MoveUpRight, ExternalLink
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "SYSTEM DEVELOPMENT",
    title: "SIAP",
    subtitle: "Sistem Informasi Aset & Prasarana",
    description: "Sistem pengelolaan aset dan prasarana dengan alur peminjaman, pengembalian, QR Code, serta monitoring inventaris.",
    tags: ["Web App", "QR Code", "Inventory"],
    visual: "siap",
  },
  {
    number: "02",
    category: "SUSTAINABILITY & RESEARCH",
    title: "BeyondGreen",
    subtitle: "Sustainability Information Platform",
    description: "Eksplorasi platform informasi CSR dan lingkungan untuk membantu publik memahami praktik keberlanjutan perusahaan.",
    tags: ["CSR", "Research", "Sustainability"],
    visual: "green",
  },
  {
    number: "03",
    category: "ACCOUNTING & FINANCE",
    title: "Financial Projects",
    subtitle: "Accounting • Reporting • Analysis",
    description: "Pengolahan data keuangan, pelaporan, analisis kinerja, dan pengembangan alur administrasi keuangan.",
    tags: ["Accounting", "EViews", "Reporting"],
    visual: "finance",
  },
  {
    number: "04",
    category: "CREATIVE & DIGITAL",
    title: "Creative Works",
    subtitle: "Visual • Content • Digital Experience",
    description: "Eksplorasi desain visual, konten digital, identitas komunikasi, dan pengalaman kreatif berbasis teknologi.",
    tags: ["Design", "Creative", "Digital"],
    visual: "creative",
  },
];

const skills = [
  { title: "Accounting & Finance", detail: "Financial reporting, reconciliation, administration", icon: BarChart3 },
  { title: "Data & Research", detail: "Data processing, analysis, academic research", icon: Layers3 },
  { title: "Digital Development", detail: "Web systems, workflow, product thinking", icon: Code2 },
  { title: "Creative Communication", detail: "Visual direction, content, presentation", icon: Sparkles },
];

const nav = [
  ["About", "#about"], ["Expertise", "#expertise"], ["Projects", "#projects"],
  ["Experience", "#experience"], ["Contact", "#contact"],
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26, filter: "blur(7px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [year, setYear] = useState("2027");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => setYear(String(new Date().getFullYear())), []);

  return (
    <main>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Dian Rusdiana home">
          <span className="brand-mark">D.</span>
          <span>DIAN RUSDIANA<span className="brand-sub">PERSONAL PORTFOLIO</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">LET&apos;S TALK <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      {menuOpen && (
        <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </motion.nav>
      )}

      <section className="hero section-wrap" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
              <span className="status-dot" /> OPEN TO MEANINGFUL OPPORTUNITIES
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .25, ease: [.22, 1, .36, 1] }}>
              Building with<br /><span>clarity.</span><br />Growing with<br /><em>purpose.</em>
            </motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75, duration: .8 }}>
              Saya Dian Rusdiana — menghubungkan perspektif Accounting & Finance dengan teknologi, riset, dan kreativitas untuk menciptakan solusi yang relevan.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 }}>
              <a className="button button-primary" href="#projects">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
              <a className="text-link" href="#about">MORE ABOUT ME <ArrowDown size={14} /></a>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: .35, ease: [.22, 1, .36, 1] }}>
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-glow" />
            <div className="art-core">
              <span className="core-caption">A MINDSET IN MOTION</span>
              <div className="core-monogram">D<span>.</span></div>
              <span className="core-bottom">ACCOUNTING / TECHNOLOGY / CREATIVE</span>
            </div>
            <div className="floating-note note-top"><span>01 /</span> THINK CLEARLY</div>
            <div className="floating-note note-bottom"><span>02 /</span> MAKE IT MATTER</div>
            <div className="art-cross">✳</div>
          </motion.div>
        </div>
        <div className="hero-foot">
          <span>BASED IN INDONESIA</span><span>SCROLL TO DISCOVER <ArrowDown size={13} /></span><span>01 — 05</span>
        </div>
      </section>

      <section className="intro-strip"><div className="section-wrap intro-inner">
        <span className="strip-label">MY APPROACH</span>
        <p>Curious by nature. <strong>Structured by thinking.</strong> Driven to turn ideas into useful outcomes.</p>
      </div></section>

      <section className="content-section section-wrap" id="about">
        <Reveal><div className="section-kicker">01 / ABOUT ME</div></Reveal>
        <div className="two-col">
          <Reveal><h2 className="section-heading">A versatile mind<br />for <span>real-world</span><br />challenges.</h2></Reveal>
          <Reveal delay={.12}><div className="about-copy">
            <p className="lead">Saya percaya kemampuan terbaik lahir ketika ketelitian bertemu rasa ingin tahu.</p>
            <p>Dengan latar belakang Akuntansi, saya terbiasa melihat persoalan melalui data, proses, dan tanggung jawab. Di sisi lain, ketertarikan pada teknologi dan dunia kreatif mendorong saya untuk terus mengeksplorasi cara kerja yang lebih efektif dan pengalaman digital yang lebih baik.</p>
            <p>Portofolio ini menjadi ruang untuk mendokumentasikan proses, karya, dan perjalanan pengembangan diri — dari pekerjaan profesional hingga proyek personal.</p>
            <a className="underlined-link" href="#contact">GET TO KNOW ME <ArrowUpRight size={14} /></a>
          </div></Reveal>
        </div>
      </section>

      <section className="content-section expertise-section" id="expertise"><div className="section-wrap">
        <Reveal><div className="section-kicker">02 / EXPERTISE</div></Reveal>
        <div className="expertise-head">
          <Reveal><h2 className="section-heading">Different skills.<br /><span>One direction.</span></h2></Reveal>
          <Reveal delay={.1}><p className="muted-copy">Menggabungkan fondasi analitis, pemahaman proses, dan pendekatan kreatif untuk melihat tantangan dari berbagai sudut.</p></Reveal>
        </div>
        <div className="skill-grid">{skills.map((skill, i) => {
          const Icon = skill.icon;
          return <Reveal delay={i * .08} key={skill.title}><article className="skill-card">
            <div className="skill-top"><Icon size={21} strokeWidth={1.5} /><span>0{i + 1}</span></div>
            <h3>{skill.title}</h3><p>{skill.detail}</p><div className="card-line" />
          </article></Reveal>;
        })}</div>
      </div></section>

      <section className="content-section section-wrap" id="projects">
        <Reveal><div className="section-kicker">03 / SELECTED PROJECTS</div></Reveal>
        <div className="projects-head">
          <Reveal><h2 className="section-heading">Work that<br /><span>moves ideas forward.</span></h2></Reveal>
          <Reveal delay={.1}><p className="muted-copy">Beberapa ruang eksplorasi yang mempertemukan sistem, data, keberlanjutan, dan kreativitas.</p></Reveal>
        </div>
        <div className="project-list">{projects.map((project, i) => (
          <Reveal key={project.number} delay={i * .04}>
            <article className="project-row">
              <div className={`project-visual visual-${project.visual}`}>
                <div className="visual-grid" /><div className="visual-window">
                  <div className="window-bar"><i /><i /><i /></div>
                  {project.visual === "siap" && <div className="mock-dashboard"><div className="mock-side" /><div className="mock-content"><b /><b /><div className="mock-chart"><i /><i /><i /><i /><i /></div></div></div>}
                  {project.visual === "green" && <div className="green-shape"><span>BEYOND<br />GREEN</span><i /></div>}
                  {project.visual === "finance" && <div className="finance-shape"><span>FINANCIAL<br />INSIGHT</span><div><i /><i /><i /><i /></div></div>}
                  {project.visual === "creative" && <div className="creative-shape"><span>CREATE<br />WITH<br />INTENT.</span><i /></div>}
                </div><span className="visual-index">{project.number} / 04</span>
              </div>
              <div className="project-info">
                <div className="project-meta"><span>{project.category}</span><span>{project.number}</span></div>
                <h3>{project.title}<ArrowUpRight size={22} /></h3><h4>{project.subtitle}</h4>
                <p>{project.description}</p>
                <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <span className="project-discover">PROJECT OVERVIEW <MoveUpRight size={14} /></span>
              </div>
            </article>
          </Reveal>
        ))}</div>
      </section>

      <section className="experience-section" id="experience"><div className="section-wrap">
        <Reveal><div className="section-kicker">04 / EXPERIENCE & EDUCATION</div></Reveal>
        <div className="two-col experience-grid">
          <Reveal><h2 className="section-heading">Learning.<br /><span>Doing.</span><br />Evolving.</h2></Reveal>
          <div className="timeline">
            <Reveal delay={.1}><div className="timeline-item"><div className="timeline-icon"><BriefcaseBusiness size={17} /></div><div>
              <span className="timeline-label">PROFESSIONAL EXPERIENCE</span><h3>Accounting & Finance</h3><p>Educourse.id</p><small>Finance operations, reporting, and administrative processes.</small>
            </div></div></Reveal>
            <Reveal delay={.2}><div className="timeline-item"><div className="timeline-icon"><GraduationCap size={18} /></div><div>
              <span className="timeline-label">EDUCATION</span><h3>Bachelor of Accounting</h3><p>Universitas Pamulang — PSDKU Serang</p><small>Accounting, financial analysis, and academic research.</small>
            </div></div></Reveal>
            <Reveal delay={.3}><div className="timeline-item"><div className="timeline-icon"><Sparkles size={17} /></div><div>
              <span className="timeline-label">CONTINUOUS DEVELOPMENT</span><h3>Beyond the Discipline</h3><p>Technology, digital systems, and creative exploration</p><small>Learning through building, testing, and improving.</small>
            </div></div></Reveal>
          </div>
        </div>
      </div></section>

      <section className="contact-section section-wrap" id="contact">
        <Reveal><div className="section-kicker">05 / GET IN TOUCH</div></Reveal>
        <Reveal delay={.1}><h2>Have a good<br />idea? <span>Let&apos;s make<br />it happen.</span></h2></Reveal>
        <Reveal delay={.2}><div className="contact-bottom">
          <p>Terbuka untuk kolaborasi, diskusi, dan kesempatan profesional yang bermakna.</p>
          <a className="button button-primary" href="mailto:hello@dianrusdiana.com">SAY HELLO <ArrowUpRight size={16} /></a>
        </div></Reveal>
        <div className="contact-socials">
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LINKEDIN <ExternalLink size={12} /></a>
          <a href="https://github.com/webpageds" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB <ExternalLink size={12} /></a>
          <a href="mailto:hello@dianrusdiana.com"><Mail size={16} /> EMAIL <ExternalLink size={12} /></a>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href="#top">D<span>.</span></a>
        <span>© {year} DIAN RUSDIANA. BUILT WITH INTENTION.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
