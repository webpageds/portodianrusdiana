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
const nav = [["About","#about"],["Expertise","#expertise"],["Projects","#projects"],["Experience","#journey"],["Achievements","#achievements"],["Publications","#publications"],["Contact","#contact"]];
const bio = [
  "Saya adalah Dian Rusdiana, seorang mahasiswa Akuntansi sekaligus praktisi di bidang Accounting & Finance yang memiliki ketertarikan pada pengembangan teknologi, digitalisasi bisnis, dan inovasi.",
  "Saya percaya bahwa akuntansi bukan sekadar angka dan laporan keuangan, tetapi juga tentang bagaimana data diolah menjadi informasi yang bernilai untuk mendukung pengambilan keputusan.",
  "Memiliki pengalaman dalam pengelolaan keuangan, administrasi, penyusunan laporan, serta pengembangan berbagai proyek digital berbasis teknologi. Saya senang mengeksplorasi hal baru, membangun solusi, dan mengintegrasikan kemampuan akuntansi dengan perkembangan teknologi.",
  "Bagi saya, setiap proses adalah kesempatan untuk berkembang, setiap tantangan adalah ruang untuk belajar, dan setiap karya adalah bentuk nyata dari ide yang diwujudkan."
];

function Reveal({children,delay=0,className=""}) {
  const reduce = useReducedMotion();
  return <motion.div className={className}
    initial={reduce?false:{opacity:0,y:22}}
    whileInView={{opacity:1,y:0}}
    viewport={{once:true,amount:.12,margin:"0px 0px -55px 0px"}}
    transition={{duration:reduce?0:.72,delay:reduce?0:delay,ease:[.2,.75,.25,1]}}>
    {children}
  </motion.div>;
}
function Portrait() {
  const [failed,setFailed] = useState(false);
  return <div className="portrait-frame">
    {!failed
      ? <img className="portrait-image" src="/images/profile.png" alt="Dian Rusdiana" onError={()=>setFailed(true)}/>
      : <div className="portrait-placeholder"><span>D.</span><small>DIAN RUSDIANA</small></div>}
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
        <motion.div className="hero-portrait" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.35,ease:[.22,1,.36,1]}}><Portrait/></motion.div>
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
      <Reveal><div className="section-kicker">04 / PROFESSIONAL EXPERIENCE</div></Reveal>
      <Reveal><h2 className="section-heading">Experience that<br/><span>builds perspective.</span></h2></Reveal>
      <div className="resume-list">
        <Reveal><article className="resume-entry"><div className="resume-date">MAY 2026 — PRESENT</div><div><span className="timeline-label">ACCOUNTING & FINANCE · WORK</span><h3>PT. Maleo Edukasi Teknologi</h3><p>Menjalankan pekerjaan di bidang Accounting & Finance.</p></div></article></Reveal>
        <Reveal delay={.06}><article className="resume-entry"><div className="resume-date">AUG — DEC 2025</div><div><span className="timeline-label">MAGANG BERDAMPAK</span><h3>PT. Maleo Edukasi Teknologi</h3><p>Mengelola kas kecil dan kas besar, melakukan rekap serta pengecekan saldo, dan input data ke Accurate. Menyusun serta menyesuaikan laporan keuangan, memperbarui payment pada sistem Eduschool, dan menyiapkan dokumen seperti invoice, BAST, RAB, serta evidence recheck.</p></div></article></Reveal>
        <Reveal delay={.12}><article className="resume-entry"><div className="resume-date">JAN 2025 — PRESENT</div><div><span className="timeline-label">SOCIAL MEDIA ADMIN</span><h3>Akuntansi UNPAM Serang</h3><p>Mengelola konten Instagram dan TikTok, membuat desain publikasi, memantau insight dan engagement, serta berkoordinasi dengan tim dan dosen untuk publikasi kegiatan program studi.</p></div></article></Reveal>
        <Reveal delay={.18}><article className="resume-entry"><div className="resume-date">FEB 2025</div><div><span className="timeline-label">INSTAGRAM ADMIN</span><h3>Skuyind.id</h3><p>Membuat dan menjadwalkan konten Instagram, mendesain materi promosi dan publikasi kegiatan, serta mengelola interaksi audiens.</p></div></article></Reveal>
        <Reveal delay={.24}><article className="resume-entry"><div className="resume-date">JAN — DEC 2024</div><div><span className="timeline-label">SECRETARY</span><h3>Alang Institute</h3><p>Mengelola surat-menyurat dan dokumen, menyusun notulen rapat, mengoordinasikan komunikasi internal dan eksternal, serta menyiapkan arsip dan laporan administrasi.</p></div></article></Reveal>
        <Reveal delay={.30}><article className="resume-entry"><div className="resume-date">JUL — SEP 2022</div><div><span className="timeline-label">INTERNSHIP · FINANCE DIVISION</span><h3>PT. Krakatau Information Technology</h3><p>Mengarsipkan invoice, nota, dan bukti pembayaran; memeriksa kelengkapan dokumen; berkoordinasi terkait kebutuhan pembayaran; serta membantu proses reimbursement karyawan.</p></div></article></Reveal>
      </div>
    </div></section>

    <section className="content-section section-wrap resume-section" id="achievements">
      <Reveal><div className="section-kicker">05 / EDUCATION, LEADERSHIP & ACHIEVEMENTS</div></Reveal>
      <Reveal><div className="resume-columns">
        <div><h2 className="section-heading">Education &<br/><span>leadership.</span></h2>
          <div className="resume-subsection"><h3>Education</h3>
            <div className="simple-entry"><b>Universitas Pamulang</b><span>2023 — Present</span><p>S1 Akuntansi</p></div>
            <div className="simple-entry"><b>SMKN 8 Pandeglang</b><span>2020 — 2023</span><p>Jurusan Akuntansi</p></div>
            <div className="simple-entry"><b>SMPN 2 Mandalawangi</b><span>2017 — 2020</span></div>
            <div className="simple-entry"><b>MI Darul Huda Pasirkaweni</b><span>2011 — 2017</span></div>
          </div>
          <div className="resume-subsection"><h3>Organization & leadership</h3>
            <div className="simple-entry"><b>Ketua Umum Himpunan Mahasiswa Akuntansi</b><span>2025 — 2026</span></div>
            <div className="simple-entry"><b>Ketua Divisi Humas Himpunan Mahasiswa Akuntansi</b><span>2024 — 2025</span></div>
            <div className="simple-entry"><b>Ketua OSIS SMKN 8 Pandeglang</b><span>2021 — 2022</span></div>
            <div className="simple-entry"><b>Pramuka, Paskibra, dan organisasi sekolah</b><span>2019 — 2022</span><p>Anggota Dewan Penggalang, Dewan Ambalan, Paskibra Wisakra, dan Paskibra Kecamatan Mandalawangi.</p></div>
          </div>
        </div>
        <div><h2 className="section-heading">Recognition &<br/><span>contribution.</span></h2>
          <div className="resume-subsection"><h3>Selected achievements</h3>
            <ul className="achievement-list">
              <li><b>Juara 1</b> — Lomba Film Pendek Tingkat Provinsi <span>2022</span></li>
              <li><b>Penulis Terbaik</b> — Cipta Puisi Tingkat Nasional <span>2022</span></li>
              <li><b>Penerima Manfaat</b> — Beasiswa Aktivis Muda <span>2022</span></li>
              <li><b>10 Besar Finalis</b> — Public Speaking FKUB <span>2022</span></li>
              <li><b>Juara 3</b> — Lomba Cerdas Cermat Andalusia UNPAM Serang <span>2024</span></li>
              <li><b>Pemenang</b> — Challenge Lomba Video Public Speaking <span>2024</span></li>
              <li><b>10 Besar</b> — Lomba Poster Accfest <span>2024</span></li>
            </ul>
          </div>
          <div className="resume-subsection"><h3>Community projects</h3>
            <div className="simple-entry"><b>Pengenalan Green Accounting dan Gaya Hidup Peduli Lingkungan pada Generasi Z</b><span>27 Mei 2024</span><p>PMKM Program Studi Akuntansi — SMAN 1 Tirtayasa.</p></div>
            <div className="simple-entry"><b>Pemberdayaan Masyarakat Pesisir Sawah Luhur melalui Limbah Cangkang Kerang</b><span>2025</span><p>PKM Hibah BIMA — mendorong keberlanjutan ekonomi dan lingkungan.</p></div>
          </div>
        </div>
      </div></Reveal>
    </section>

    <section className="expertise-section" id="publications"><div className="section-wrap content-section">
      <Reveal><div className="section-kicker">06 / PUBLICATIONS & CREATIVE WORKS</div></Reveal>
      <div className="resume-columns">
        <div><h2 className="section-heading">Research &<br/><span>publications.</span></h2>
          <div className="resume-subsection">
            <div className="simple-entry"><b>Pengabdian Mahasiswa kepada Masyarakat: Pengenalan Green Accounting dan Gaya Hidup Peduli Lingkungan pada Generasi Z di SMAN 1 Tirtayasa</b><span>Jurnal · 01 Jan 2025</span></div>
            <div className="simple-entry"><b>Pemberdayaan Masyarakat Pesisir Sawah Luhur melalui Limbah Cangkang Kerang: Upaya Mendorong Keberlanjutan Ekonomi dan Lingkungan</b><span>Jurnal · 29 Apr 2026</span></div>
            <div className="simple-entry"><b>Ketua Pelaksana Pagelaran Bazar dan Seni Mahasiswa Akuntansi UNPAM Serang Sukses Terlaksana</b><span>Berita · 29 Jun 2024</span></div>
            <div className="simple-entry"><b>LPPM UNPAM Gelar Monev Hibah Perdana Bidang PKM</b><span>Berita · 17 Sep 2025</span></div>
          </div>
        </div>
        <div><h2 className="section-heading">Creative<br/><span>works.</span></h2>
          <div className="resume-subsection">
            <div className="simple-entry"><b>History of Wikriya</b><span>Buku · 2021</span><p>Diterbitkan saat menempuh pendidikan di SMKN 8 Pandeglang.</p></div>
            <div className="simple-entry"><b>Pasti Berlalu Pasti Merdeka</b><span>Cipta puisi · 2022</span><p>Diterbitkan oleh Jejak Publisher.</p></div>
            <div className="simple-entry"><b>BSD Berjuang Sampai Dapat</b><span>Buku cetak</span></div>
          </div>
        </div>
      </div>
    </div></section>

    <section className="contact-section section-wrap" id="contact">
      <Reveal><div className="section-kicker">07 / GET IN TOUCH</div></Reveal>
      <Reveal delay={.08}><h2>Have a good<br/>idea? <span>Let&apos;s make<br/>it happen.</span></h2></Reveal>
      <Reveal delay={.16}><div className="contact-bottom"><p>Terbuka untuk kolaborasi, diskusi, dan kesempatan profesional yang bermakna.</p><a className="button button-primary" href={"mailto:"+email}>SAY HELLO <ArrowUpRight size={16}/></a></div></Reveal>
      <div className="contact-socials"><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN <ExternalLink size={12}/></a><a href="https://github.com/webpageds" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ExternalLink size={12}/></a><a href={"mailto:"+email}><Mail size={16}/> {email} <ExternalLink size={12}/></a></div>
    </section>
    <footer className="site-footer section-wrap"><a className="footer-brand" href="#top">D<span>.</span></a><span>© 2027 DIAN RUSDIANA. BUILT WITH INTENTION.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
