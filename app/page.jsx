"use client";

import { useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap, Github, Linkedin, Mail, Menu, X, BarChart3, Layers3, Sparkles, ExternalLink, ScanLine } from "lucide-react";

const email = "dianrusdiana1708@gmail.com";
const linkedin = "https://www.linkedin.com/in/dian-rusdiana-a84b1a279/";
const projects = [
  { no:"01", title:"SIAP", category:"DIGITAL SYSTEM", subtitle:"Sistem Informasi Aset & Prasarana", desc:"Sistem pengelolaan aset dan prasarana yang dirancang untuk mendukung pencatatan inventaris, peminjaman dan pengembalian barang, serta monitoring melalui QR Code.", tags:["Web Application","Asset Management","QR Code"], image:"/images/projects/siap-dashboard.png", tone:"blue" },
  { no:"02", title:"BeyondGreen", category:"SUSTAINABILITY & RESEARCH", subtitle:"Sustainability Information Platform", desc:"Gagasan platform informasi CSR dan lingkungan yang menghubungkan riset, transparansi, dan ruang pelaporan publik terkait praktik keberlanjutan.", tags:["CSR","Sustainability","Research"], image:"/images/projects/beyondgreen.png", tone:"green" },
  { no:"03", title:"Reimbursku", category:"FINANCE WORKFLOW", subtitle:"Reimbursement Management Concept", desc:"Konsep alur reimbursement digital untuk membantu proses pengajuan, unggah bukti transaksi, pemantauan, dan persetujuan menjadi lebih tertata.", tags:["Finance","Workflow","Approval"], image:"/images/projects/reimbursku.png", tone:"violet" },
  { no:"04", title:"Financial Research", category:"ACCOUNTING & ANALYTICS", subtitle:"Accounting • Reporting • Analysis", desc:"Eksplorasi pengolahan data keuangan, penyusunan laporan, analisis kinerja, dan penelitian akuntansi untuk menghasilkan informasi yang mendukung keputusan.", tags:["Accounting","Financial Analysis","EViews"], image:"/images/projects/financial-research.png", tone:"blue" },
  { no:"05", title:"Creative Digital Projects", category:"CREATIVE & DIGITAL", subtitle:"Ideas into digital experiences", desc:"Berbagai eksplorasi desain, komunikasi visual, konten, dan pengalaman digital dengan pendekatan yang fungsional sekaligus menarik.", tags:["Creative Direction","Visual Design","Digital"], image:"/images/projects/creative-digital.png", tone:"amber" },
];
const skills = [
  { title:"Accounting & Finance", detail:"Financial operations, reporting, reconciliation, and administration.", icon:BarChart3 },
  { title:"Data & Research", detail:"Data processing, financial analysis, and academic research.", icon:Layers3 },
  { title:"Digital Development", detail:"Digital systems, process improvement, and product thinking.", icon:Code2 },
  { title:"Creative Communication", detail:"Visual direction, content, presentation, and digital storytelling.", icon:Sparkles },
];
const nav = [["About","#about"],["Expertise","#expertise"],["Projects","#projects"],["Journey","#journey"],["Contact","#contact"]];
const bio = [
  "Saya adalah Dian Rusdiana, seorang mahasiswa Akuntansi sekaligus praktisi di bidang Accounting & Finance yang memiliki ketertarikan pada pengembangan teknologi, digitalisasi bisnis, dan inovasi.",
  "Saya percaya bahwa akuntansi bukan sekadar angka dan laporan keuangan, tetapi juga tentang bagaimana data diolah menjadi informasi yang bernilai untuk mendukung pengambilan keputusan.",
  "Memiliki pengalaman dalam pengelolaan keuangan, administrasi, penyusunan laporan, serta pengembangan berbagai proyek digital berbasis teknologi. Saya senang mengeksplorasi hal baru, membangun solusi, dan mengintegrasikan kemampuan akuntansi dengan perkembangan teknologi.",
  "Bagi saya, setiap proses adalah kesempatan untuk berkembang, setiap tantangan adalah ruang untuk belajar, dan setiap karya adalah bentuk nyata dari ide yang diwujudkan."
];

function Reveal({children,delay=0,className=""}) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:28,filter:"blur(8px)"}} whileInView={{opacity:1,y:0,filter:"blur(0px)"}} viewport={{once:true,amount:.16}} transition={{duration:reduce?0:.85,delay:reduce?0:delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
function Portrait() {
  const [failed,setFailed] = useState(false);
  return <div className="portrait-frame">
    <div className="portrait-glow"/>
    {!failed ? <img className="portrait-image" src="/images/profile.png" alt="Portrait of Dian Rusdiana" onError={()=>setFailed(true)}/> : <div className="portrait-placeholder"><span>D<span>.</span></span><small>YOUR PORTRAIT GOES HERE</small></div>}
    <div className="portrait-caption"><span>DIAN RUSDIANA</span><span>ACCOUNTING / TECHNOLOGY / CREATIVE</span></div>
    <div className="portrait-index">DR — 2027</div>
  </div>;
}
function ProjectVisual({project}) {
  const [failed,setFailed] = useState(false);
  return <div className={"project-visual tone-"+project.tone}>
    <div className="visual-grid"/>
    {!failed && <img src={project.image} alt={project.title+" project preview"} onError={()=>setFailed(true)}/>}
    {failed && <div className="visual-placeholder"><span>{project.title}</span><small>PROJECT PREVIEW</small><ScanLine size={26}/></div>}
    <span className="visual-number">{project.no} / 05</span>
  </div>;
}

export default function Home() {
  const [menuOpen,setMenuOpen] = useState(false);
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress,{stiffness:90,damping:24,restDelta:.001});
  return <main>
    <motion.div className="scroll-progress" style={{scaleX}}/>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Dian Rusdiana home"><span className="brand-mark">D.</span><span>DIAN RUSDIANA<span className="brand-sub">PERSONAL PORTFOLIO</span></span></a>
      <nav className="desktop-nav">{nav.map(([label,href])=><a key={label} href={href}>{label}</a>)}</nav>
      <a className="header-cta" href="#contact">LET&apos;S TALK <ArrowUpRight size={14}/></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
    </header>
    {menuOpen&&<motion.nav className="mobile-nav" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}}>{nav.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</motion.nav>}

    <section className="hero section-wrap" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.15}}><span className="status-dot"/> ACCOUNTING & FINANCE · TECHNOLOGY · CREATIVE</motion.div>
          <motion.h1 initial={{opacity:0,y:34,filter:"blur(9px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} transition={{duration:1,delay:.2,ease:[.22,1,.36,1]}}>Turning ideas<br/>into <span>meaningful</span><br/>digital impact<span className="period">.</span></motion.h1>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8,duration:.9}}>Saya Dian Rusdiana — menghubungkan perspektif Accounting & Finance dengan teknologi, riset, dan kreativitas untuk membangun solusi yang relevan.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:1}}><a className="button button-primary" href="#projects">EXPLORE SELECTED WORK <ArrowUpRight size={16}/></a><a className="text-link" href="#about">DISCOVER MY STORY <ArrowDown size={14}/></a></motion.div>
        </div>
        <motion.div className="hero-portrait" initial={{opacity:0,scale:.94,y:18}} animate={{opacity:1,scale:1,y:0}} transition={{duration:1.15,delay:.35,ease:[.22,1,.36,1]}}><div className="orbit orbit-a"/><div className="orbit orbit-b"/><Portrait/><span className="floating-label label-top">01 / THINK CLEARLY</span><span className="floating-label label-bottom">02 / BUILD WITH PURPOSE</span></motion.div>
      </div>
      <div className="hero-foot"><span>BASED IN INDONESIA</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>PORTFOLIO — 2027</span></div>
    </section>

    <section className="intro-strip"><div className="section-wrap intro-inner"><span className="strip-label">MY HEADLINE</span><p>Accounting & Finance <b> | </b> Technology <b> | </b> Creative</p></div></section>

    <section className="content-section section-wrap" id="about">
      <Reveal><div className="section-kicker">01 / ABOUT ME</div></Reveal>
      <div className="two-col about-layout">
        <Reveal><h2 className="section-heading">Numbers tell a story.<br/><span>Technology</span> moves it<br/>forward.</h2><p className="about-signature">Dian Rusdiana <span>— Personal profile</span></p></Reveal>
        <Reveal delay={.12}><div className="about-copy"><p className="lead">Accounting is more than numbers. It is about turning data into insight.</p>{bio.map((paragraph,i)=><p key={i}>{paragraph}</p>)}<p className="closing-line">Keep Learning. Keep Building. Keep Growing.</p></div></Reveal>
      </div>
    </section>

    <section className="content-section expertise-section" id="expertise"><div className="section-wrap">
      <Reveal><div className="section-kicker">02 / EXPERTISE</div></Reveal>
      <div className="expertise-head"><Reveal><h2 className="section-heading">Different skills.<br/><span>One direction.</span></h2></Reveal><Reveal delay={.1}><p className="muted-copy">Menggabungkan fondasi analitis, pemahaman proses, dan pendekatan kreatif untuk melihat tantangan dari berbagai sudut.</p></Reveal></div>
      <div className="skill-grid">{skills.map((skill,i)=>{const Icon=skill.icon;return <Reveal delay={i*.07} key={skill.title}><article className="skill-card"><div className="skill-top"><Icon size={21} strokeWidth={1.5}/><span>0{i+1}</span></div><h3>{skill.title}</h3><p>{skill.detail}</p><div className="card-line"/></article></Reveal>})}</div>
    </div></section>

    <section className="content-section section-wrap" id="projects">
      <Reveal><div className="section-kicker">03 / SELECTED PROJECTS</div></Reveal>
      <div className="projects-head"><Reveal><h2 className="section-heading">Ideas, shaped<br/><span>into real work.</span></h2></Reveal><Reveal delay={.1}><p className="muted-copy">A selection of projects across digital systems, finance, sustainability, research, and creative communication.</p></Reveal></div>
      <div className="project-list">{projects.map((project,i)=><Reveal key={project.no} delay={i*.045}><article className="project-row"><ProjectVisual project={project}/><div className="project-info"><div className="project-meta"><span>{project.category}</span><span>{project.no}</span></div><h3>{project.title}</h3><h4>{project.subtitle}</h4><p>{project.desc}</p><div className="tag-list">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></article></Reveal>)}</div>
      <p className="projects-note">Selected work and concepts. Detailed case studies can be added as each project is finalized.</p>
    </section>

    <section className="experience-section" id="journey"><div className="section-wrap">
      <Reveal><div className="section-kicker">04 / EXPERIENCE & EDUCATION</div></Reveal>
      <div className="two-col experience-grid"><Reveal><h2 className="section-heading">Learning.<br/><span>Doing.</span><br/>Evolving.</h2></Reveal><div className="timeline">
        <Reveal delay={.08}><div className="timeline-item"><div className="timeline-icon"><BriefcaseBusiness size={17}/></div><div><span className="timeline-label">PROFESSIONAL EXPERIENCE</span><h3>Accounting & Finance</h3><p>Educourse.id</p><small>Finance operations, financial administration, reporting, and process coordination.</small></div></div></Reveal>
        <Reveal delay={.16}><div className="timeline-item"><div className="timeline-icon"><GraduationCap size={18}/></div><div><span className="timeline-label">EDUCATION</span><h3>Bachelor of Accounting</h3><p>Universitas Pamulang — PSDKU Serang</p><small>Accounting, financial analysis, and academic research.</small></div></div></Reveal>
        <Reveal delay={.24}><div className="timeline-item"><div className="timeline-icon"><Sparkles size={17}/></div><div><span className="timeline-label">CONTINUOUS DEVELOPMENT</span><h3>Beyond the Discipline</h3><p>Technology, digital systems, and creative exploration</p><small>Learning through building, testing, and improving.</small></div></div></Reveal>
      </div></div>
    </div></section>

    <section className="contact-section section-wrap" id="contact">
      <Reveal><div className="section-kicker">05 / GET IN TOUCH</div></Reveal>
      <Reveal delay={.08}><h2>Have a good<br/>idea? <span>Let&apos;s make<br/>it happen.</span></h2></Reveal>
      <Reveal delay={.16}><div className="contact-bottom"><p>Terbuka untuk kolaborasi, diskusi, dan kesempatan profesional yang bermakna.</p><a className="button button-primary" href={"mailto:"+email}>SAY HELLO <ArrowUpRight size={16}/></a></div></Reveal>
      <div className="contact-socials"><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN <ExternalLink size={12}/></a><a href="https://github.com/webpageds" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ExternalLink size={12}/></a><a href={"mailto:"+email}><Mail size={16}/> {email} <ExternalLink size={12}/></a></div>
    </section>
    <footer className="site-footer section-wrap"><a className="footer-brand" href="#top">D<span>.</span></a><span>© 2027 DIAN RUSDIANA. BUILT WITH INTENTION.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
