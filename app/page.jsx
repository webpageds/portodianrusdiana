"use client";

import { useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, GraduationCap, Folder, Award, BookOpen, Mail, Github, Linkedin, Instagram, Menu, X, Sparkles, Code2, BarChart3, Layers3, Send } from "lucide-react";

const email="dianrusdiana1708@gmail.com";
const socials=[
  {label:"LINKEDIN",url:"https://www.linkedin.com/in/dian-rusdiana-a84b1a279/",icon:Linkedin},
  {label:"GITHUB",url:"https://github.com/webpageds",icon:Github},
  {label:"EMAIL",url:"mailto:"+email,icon:Mail}
];
const nav=[["Home","#home"],["About","#about"],["Journey","#journey"],["Portfolio","#portfolio"],["Contact","#contact"]];
const projects=[
 {no:"01",name:"SIAP",kind:"DIGITAL SYSTEM",desc:"Sistem Informasi Aset & Prasarana untuk pencatatan inventaris, peminjaman dan pengembalian barang, serta monitoring aset berbasis QR Code.",tags:["Web Application","Asset Management","QR Code"]},
 {no:"02",name:"BeyondGreen",kind:"SUSTAINABILITY",desc:"Gagasan platform informasi CSR dan lingkungan yang menghubungkan riset, transparansi, serta ruang pelaporan publik.",tags:["CSR","Sustainability","Research"]},
 {no:"03",name:"Reimbursku",kind:"FINANCE WORKFLOW",desc:"Konsep alur reimbursement digital untuk pengajuan, unggah bukti transaksi, pemantauan, dan persetujuan.",tags:["Finance","Workflow","Approval"]},
 {no:"04",name:"Financial Research",kind:"ACCOUNTING & ANALYTICS",desc:"Pengolahan data keuangan, penyusunan laporan, analisis kinerja, dan penelitian akuntansi untuk mendukung keputusan.",tags:["Accounting","Financial Analysis","EViews"]},
 {no:"05",name:"Creative Digital",kind:"CREATIVE WORK",desc:"Eksplorasi desain, komunikasi visual, konten, dan pengalaman digital dengan pendekatan fungsional.",tags:["Visual Design","Content","Digital"]}
];
const experience=[
 {date:"MAY 2026 — PRESENT",role:"Accounting & Finance",place:"PT. Maleo Edukasi Teknologi",desc:"Menjalankan pekerjaan di bidang Accounting & Finance."},
 {date:"AUG — DEC 2025",role:"Magang Berdampak",place:"PT. Maleo Edukasi Teknologi",desc:"Mengelola kas kecil dan kas besar, rekap serta pengecekan saldo, input data ke Accurate, menyusun laporan keuangan, memperbarui payment pada Eduschool, dan menyiapkan invoice, BAST, RAB, serta evidence recheck."},
 {date:"JAN 2025 — PRESENT",role:"Social Media Admin",place:"Akuntansi UNPAM Serang",desc:"Mengelola konten Instagram dan TikTok, desain publikasi, insight dan engagement, serta koordinasi publikasi kegiatan program studi."},
 {date:"FEB 2025",role:"Instagram Admin",place:"Skuyind.id",desc:"Membuat dan menjadwalkan konten Instagram, mendesain materi promosi, dan mengelola interaksi audiens."},
 {date:"JAN — DEC 2024",role:"Secretary",place:"Alang Institute",desc:"Mengelola surat-menyurat, notulen rapat, komunikasi internal dan eksternal, arsip, serta laporan administrasi."},
 {date:"JUL — SEP 2022",role:"Internship · Finance Division",place:"PT. Krakatau Information Technology",desc:"Mengarsipkan invoice, nota, dan bukti pembayaran; memeriksa dokumen; serta membantu proses reimbursement karyawan."}
];
const education=[
 {date:"2023 — PRESENT",name:"Universitas Pamulang",detail:"S1 Akuntansi"},
 {date:"2020 — 2023",name:"SMKN 8 Pandeglang",detail:"Akuntansi"},
 {date:"2017 — 2020",name:"SMPN 2 Mandalawangi",detail:""},
 {date:"2011 — 2017",name:"MI Darul Huda Pasirkaweni",detail:""}
];
const achievements=[
 ["Juara 1","Lomba Film Pendek Tingkat Provinsi","2022"],
 ["Penulis Terbaik","Cipta Puisi Tingkat Nasional","2022"],
 ["Penerima Manfaat","Beasiswa Aktivis Muda","2022"],
 ["10 Besar Finalis","Public Speaking FKUB","2022"],
 ["Juara 3","Lomba Cerdas Cermat Andalusia UNPAM Serang","2024"],
 ["Pemenang","Challenge Lomba Video Public Speaking","2024"],
 ["10 Besar","Lomba Poster Accfest","2024"]
];
const publications=[
 ["Pengenalan Green Accounting dan Gaya Hidup Peduli Lingkungan pada Generasi Z di SMAN 1 Tirtayasa","Jurnal · 01 Jan 2025"],
 ["Pemberdayaan Masyarakat Pesisir Sawah Luhur melalui Limbah Cangkang Kerang","Jurnal · 29 Apr 2026"],
 ["Pagelaran Bazar dan Seni Mahasiswa Akuntansi UNPAM Serang","Berita · 29 Jun 2024"],
 ["LPPM UNPAM Gelar Monev Hibah Perdana Bidang PKM","Berita · 17 Sep 2025"]
];
const skillGroups=[
 {icon:BarChart3,title:"Accounting & Finance",desc:"Financial operations, reporting, reconciliation, and administration."},
 {icon:Layers3,title:"Data & Research",desc:"Data processing, financial analysis, and academic research."},
 {icon:Code2,title:"Digital Development",desc:"Digital systems, process improvement, and product thinking."},
 {icon:Sparkles,title:"Creative Communication",desc:"Visual direction, content, presentation, and digital storytelling."}
];
function Reveal({children,delay=0,className=""}){
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12,margin:"0px 0px -45px 0px"}} transition={{duration:reduce?0:.7,delay:reduce?0:delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
function Portrait(){const [bad,setBad]=useState(false);return <div className="portrait-cutout">{!bad?<img src="/images/profile.png" alt="Dian Rusdiana" onError={()=>setBad(true)}/>:<div className="portrait-fallback">D.</div>}</div>;}
function FolderCard({project,index}){return <motion.article className="folder-card" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.6,delay:index*.07}} whileHover={{y:-7}}><div className="folder-tab"><Folder size={15}/><span>PROJECT_{project.no}</span></div><div className="folder-preview"><span className="folder-index">{project.no}</span><Folder size={46} strokeWidth={1}/><span className="folder-preview-name">{project.name}</span></div><div className="folder-copy"><span className="micro-label">{project.kind}</span><h3>{project.name}</h3><p>{project.desc}</p><div className="tag-row">{project.tags.map(t=><span key={t}>{t}</span>)}</div></div></motion.article>;}
export default function Home(){
 const [menu,setMenu]=useState(false);
 const [collection,setCollection]=useState("projects");
 const {scrollYProgress}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:100,damping:25,restDelta:.001});
 return <main className="portfolio-root">
  <motion.div className="scroll-progress" style={{scaleX:progress}}/>
  <header className="site-header">
   <a className="brand" href="#home"><span className="brand-mark">D.</span><span>DIAN RUSDIANA<small>PERSONAL PORTFOLIO</small></span></a>
   <nav className="desktop-nav">{nav.map(([n,h])=><a href={h} key={n}>{n}</a>)}</nav>
   <a className="header-cta" href="#contact">LET'S TALK <ArrowUpRight size={14}/></a>
   <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
  </header>
  {menu&&<nav className="mobile-nav">{nav.map(([n,h])=><a href={h} key={n} onClick={()=>setMenu(false)}>{n}</a>)}</nav>}

  <section className="opening-scene" id="home">
   <div className="scene-grain"/><div className="scene-ridge ridge-one"/><div className="scene-ridge ridge-two"/>
   <div className="scene-copy"><motion.span initial={{opacity:0,letterSpacing:".4em"}} animate={{opacity:1,letterSpacing:".24em"}} transition={{duration:1.2}} className="scene-eyebrow">A PERSONAL PORTFOLIO · 2027</motion.span><motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.25}}>WELCOME TO MY<br/><span>PORTFOLIO.</span></motion.h1><motion.a href="#about" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}} className="scene-enter">EXPLORE MY STORY <ArrowDown size={15}/></motion.a></div>
   <div className="scene-bottom"><span>DIAN RUSDIANA</span><span>ACCOUNTING · TECHNOLOGY · CREATIVE</span></div>
  </section>

  <section className="profile-hero contour-bg" id="about">
   <div className="section-wrap profile-layout">
    <Reveal><div className="profile-copy"><span className="micro-label"><i className="live-dot"/> INTRODUCING</span><h2>Hi, I'm<br/><span>Dian Rusdiana.</span></h2><p className="profile-role">Accounting & Finance · Digital Technology · Creative</p><p className="profile-bio">Saya menghubungkan perspektif Accounting & Finance dengan teknologi, riset, dan kreativitas untuk membangun solusi yang relevan. Saya tertarik pada bagaimana data, proses, dan ide dapat dikembangkan menjadi sesuatu yang bermanfaat.</p><div className="profile-actions"><a className="blue-button" href="#journey">DISCOVER MY JOURNEY <ArrowUpRight size={15}/></a><a className="quiet-link" href="#portfolio">VIEW PROJECTS <ArrowDown size={14}/></a></div></div></Reveal>
    <Reveal delay={.15}><div className="profile-visual"><div className="portrait-halo"/><Portrait/><div className="portrait-caption"><b>DIAN RUSDIANA</b><span>ACCOUNTING / TECHNOLOGY / CREATIVE</span></div><div className="portrait-stamp">DR — 2027</div></div></Reveal>
    <div className="profile-side-note">CURIOUS BY NATURE.<br/>BUILT THROUGH EXPERIENCE.</div>
   </div>
  </section>

  <section className="skills-band"><div className="section-wrap skills-band-inner">{skillGroups.map((s,i)=>{const I=s.icon;return <Reveal key={s.title} delay={i*.06}><div className="skill-chip"><I size={19}/><div><b>{s.title}</b><span>{s.desc}</span></div></div></Reveal>})}</div></section>

  <section className="journey-section contour-bg" id="journey">
   <div className="section-wrap"><Reveal><div className="section-intro"><span className="micro-label">01 / THE JOURNEY</span><h2>Where I learned.<br/><span>Where I grew.</span></h2><p>Perjalanan pendidikan dan pengalaman yang membentuk cara saya bekerja, belajar, dan berkolaborasi.</p></div></Reveal>
    <div className="journey-columns">
     <div className="journey-column"><Reveal><div className="column-heading"><GraduationCap/><h3>EDUCATION</h3></div></Reveal>{education.map((e,i)=><Reveal delay={i*.06} key={e.name}><article className="journey-item"><span>{e.date}</span><h4>{e.name}</h4>{e.detail&&<p>{e.detail}</p>}</article></Reveal>)}
      <Reveal><div className="column-heading organization-heading"><Award/><h3>ORGANIZATION</h3></div></Reveal>
      <Reveal><article className="journey-item"><span>2025 — 2026</span><h4>Ketua Umum Himpunan Mahasiswa Akuntansi</h4></article></Reveal>
      <Reveal><article className="journey-item"><span>2024 — 2025</span><h4>Ketua Divisi Humas Himpunan Mahasiswa Akuntansi</h4></article></Reveal>
      <Reveal><article className="journey-item"><span>2021 — 2022</span><h4>Ketua OSIS SMKN 8 Pandeglang</h4></article></Reveal>
     </div>
     <div className="journey-column"><Reveal><div className="column-heading"><BriefcaseBusiness/><h3>EXPERIENCE</h3></div></Reveal>{experience.map((e,i)=><Reveal delay={i*.055} key={e.place+e.date}><article className="journey-item experience-item"><span>{e.date}</span><h4>{e.place}</h4><b>{e.role}</b><p>{e.desc}</p></article></Reveal>)}</div>
    </div>
   </div>
  </section>

  <section className="portfolio-section" id="portfolio"><div className="section-wrap"><Reveal><div className="section-intro portfolio-intro"><span className="micro-label">02 / PORTFOLIO COLLECTION</span><h2>A little bit of<br/><span>what I create.</span></h2><p>Projects, recognition, and creative work collected along the way.</p></div></Reveal>
   <div className="collection-tabs" role="tablist" aria-label="Portfolio collection">
    <button className={collection==="projects"?"active":""} onClick={()=>setCollection("projects")}><Folder size={15}/> Projects <small>05</small></button>
    <button className={collection==="achievements"?"active":""} onClick={()=>setCollection("achievements")}><Award size={15}/> Achievements <small>07</small></button>
    <button className={collection==="publications"?"active":""} onClick={()=>setCollection("publications")}><BookOpen size={15}/> Publications <small>04</small></button>
   </div>
   {collection==="projects"&&<motion.div className="folder-grid" key="projects" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}}>{projects.map((p,i)=><FolderCard key={p.no} project={p} index={i}/>)}</motion.div>}
   {collection==="achievements"&&<motion.div className="achievement-grid" key="achievements" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}}>{achievements.map((a,i)=><article className="achievement-card" key={a[1]}><span>RECOGNITION / 0{i+1}</span><Award size={22}/><h3>{a[0]}</h3><p>{a[1]}</p><small>{a[2]}</small></article>)}</motion.div>}
   {collection==="publications"&&<motion.div className="publication-grid" key="publications" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}}>{publications.map((p,i)=><article className="publication-card" key={p[0]}><span>PUBLICATION / 0{i+1}</span><BookOpen size={22}/><h3>{p[0]}</h3><small>{p[1]}</small></article>)}</motion.div>}
   <p className="collection-note">A selection of work and milestones. Detailed project case studies and certificate scans can be added progressively.</p>
  </div></section>

  <section className="light-gallery"><div className="section-wrap"><Reveal><div className="light-heading"><span className="micro-label">03 / BEYOND THE WORK</span><h2>Learning never<br/>stays in one place.</h2><p>Pengalaman organisasi, kegiatan sosial, dan karya yang menjadi bagian dari perjalanan.</p></div></Reveal>
   <div className="gallery-cards"><Reveal><article className="gallery-card gallery-wide"><span>COMMUNITY PROJECT · 2024</span><h3>Green Accounting & Environmental Awareness</h3><p>Pengenalan Green Accounting dan gaya hidup peduli lingkungan pada Generasi Z di SMAN 1 Tirtayasa.</p><div className="gallery-card-foot">PMKM · PROGRAM STUDI AKUNTANSI</div></article></Reveal><Reveal delay={.1}><article className="gallery-card gallery-dark"><span>COMMUNITY PROJECT · 2025</span><h3>Empowering Coastal Communities</h3><p>Pemberdayaan masyarakat pesisir Sawah Luhur melalui pemanfaatan limbah cangkang kerang.</p><div className="gallery-card-foot">PKM HIBAH BIMA</div></article></Reveal><Reveal delay={.2}><article className="gallery-card gallery-outline"><span>CREATIVE WRITING</span><h3>Stories, words & ideas.</h3><p>History of Wikriya · Pasti Berlalu Pasti Merdeka · BSD Berjuang Sampai Dapat.</p><div className="gallery-card-foot">BOOKS & POETRY</div></article></Reveal></div>
  </div></section>

  <section className="contact-section contour-bg" id="contact"><div className="section-wrap"><Reveal><span className="micro-label">04 / LET'S CONNECT</span><h2>Good things<br/>start with a <span>conversation.</span></h2><p className="contact-lead">Terbuka untuk kolaborasi, diskusi, dan kesempatan profesional yang bermakna.</p></Reveal><div className="contact-layout"><Reveal><div className="contact-find"><h3>FIND ME</h3>{socials.map(s=>{const I=s.icon;return <a href={s.url} key={s.label} target={s.url.startsWith("mailto")?undefined:"_blank"} rel="noreferrer"><I size={17}/><span>{s.label}</span><ArrowUpRight size={14}/></a>})}</div></Reveal><Reveal delay={.12}><div className="contact-card"><span className="micro-label">SAY HELLO</span><h3>Have a project in mind?</h3><p>Reach out directly and let's start a conversation.</p><a className="blue-button" href={"mailto:"+email}>SEND AN EMAIL <Send size={14}/></a><span className="contact-email">{email}</span></div></Reveal></div></div></section>
  <footer className="site-footer section-wrap"><a className="footer-brand" href="#home">D.</a><span>© 2027 DIAN RUSDIANA · BUILT WITH PURPOSE</span><a href="#home">BACK TO TOP ↑</a></footer>
 </main>;
}
