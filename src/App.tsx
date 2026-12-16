import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, AtSign, BriefcaseBusiness, Check,
  Code2, Cpu, Database, Download, ExternalLink, Github, GraduationCap,
  Linkedin, Mail, MapPin, Menu, Moon, Network, Server, ShieldCheck,
  Sparkles, Sun, Terminal, Workflow, X, Zap,
} from 'lucide-react'
import { profile } from './config'

const navItems = ['About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Contact']

const skills = [
  { title: 'Languages', icon: Code2, items: ['Java', 'SQL', 'Python', 'C++', 'TypeScript', 'HTML', 'CSS'] },
  { title: 'Backend & Messaging', icon: Server, items: ['Spring Boot', 'Spring MVC', 'REST APIs', 'Spring Scheduler', 'IBM MQ', 'ASP.NET MVC'] },
  { title: 'Databases & Search', icon: Database, items: ['Oracle SQL', 'PostgreSQL', 'pgvector', 'MySQL', 'FAISS', 'Vector Search'] },
  { title: 'AI & LLM Engineering', icon: Sparkles, items: ['Ollama', 'Qwen3', 'RAG', 'Prompt Engineering', 'Embeddings', 'GPU VRAM', 'KV Cache'] },
  { title: 'Tools & Quality', icon: Workflow, items: ['Git', 'GitHub', 'Maven', 'Unit Testing', 'Integration Testing', 'Eclipse', 'VS Code'] },
]

const projects = [
  {
    number: '01',
    name: 'Enterprise AI Knowledge Management Platform',
    type: 'Full-stack · RAG · Document intelligence',
    description: 'A multi-user knowledge platform that turns uploaded documents into searchable, cited answers using semantic retrieval and local LLM inference.',
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'Ollama'],
    points: ['Multi-format document ingestion with custom text chunking and vector embeddings.', 'SSE token streaming for a more responsive question-answering experience.', 'Chunk-level source citations and stateless JWT authentication with tenant isolation.'],
    icon: Network,
    status: 'Personal project',
  },
  {
    number: '02',
    name: 'AI-powered Multilingual Website Localization',
    type: 'Applied AI · Developer productivity',
    description: 'Python-based agents integrated with Ollama to automate Angular and HTML localization while preserving application behavior.',
    stack: ['Python', 'Ollama', 'LLMs', 'Prompt Engineering', 'Angular', 'JSON', 'CSV'],
    points: ['Guardrail-driven prompts preserve HTML structure, Angular expressions, and interpolations.', 'Automates translation-key injection, property mapping, and language-specific JSON generation.', 'Adds validation, backups, and error handling to support safer localization workflows.'],
    icon: Sparkles,
    status: 'Engineering initiative',
  },
  {
    number: '03',
    name: 'On-premises LLM Inference Optimization',
    type: 'LLM infrastructure · Performance',
    description: 'Improved local Qwen/Ollama inference performance by tuning model execution and GPU memory behavior for internal developer workflows.',
    stack: ['Ollama', 'Qwen', 'NVIDIA GPU', 'KV Cache', 'LLM Serving'],
    points: ['Reduced inference latency from 5–10 minutes to approximately 5 seconds.', 'Moved model execution away from partial CPU offloading onto dedicated GPU VRAM.', 'Tuned KV cache and context-window settings for internal developer usage.'],
    icon: Cpu,
    status: 'Internal initiative',
  },
]

const experience = [
  {
    role: 'Software Developer – Java',
    company: 'Tata Consultancy Services (TCS)',
    location: 'Mumbai, India',
    period: 'Oct 2024 – Present',
    description: 'Enterprise backend and messaging systems',
    bullets: [
      <>Engineered and maintained Java and Spring MVC backend components supporting <strong>100+ daily asynchronous IBM MQ message flows</strong>, with 99.9% transaction reliability across enterprise workflows.</>,
      <>Built and tuned Spring Boot scheduler components that automated <strong>8–10 recurring business operations</strong>, reducing manual operational intervention by more than 70%.</>,
      <>Designed idempotency checks and used Oracle SQL root-cause analysis to prevent duplicate transaction processing and protect database consistency across concurrent workflows.</>,
      <>Improved cross-team defect resolution by 20–30% through reproducible integration tests and messaging bottleneck analysis.</>,
    ],
  },
]

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const roles = ['Java Backend Developer', 'Spring Boot Engineer', 'AI & LLM Enthusiast']

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, roles.length])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Mahesh Dudhe home" onClick={closeMenu}>
          <span className="brand-mark">MRD<span>.</span></span>
          <span className="brand-caption">Backend Engineer</span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="mobile-resume" href={profile.resume} download>Download CV <Download size={15} /></a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="button button-small button-outline desktop-resume" href={profile.resume} download>Resume <Download size={15} /></a>
          <button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
              <span className="status-dot" /> HELLO, I'M
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .08 }}>
              Mahesh R.<br /><span>Dudhe<span className="accent-dot">.</span></span>
            </motion.h1>
            <div className="role-line"><span className="role-prefix">I work as a</span> <motion.span key={roleIndex} className="animated-role" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}>{roles[roleIndex]}</motion.span></div>
            <p className="hero-lead">Building reliable backend systems and intelligent AI-powered applications.</p>
            <p className="hero-description">Java developer focused on enterprise backend engineering, asynchronous messaging, database-driven applications, and practical Generative AI solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href={profile.resume} download><Download size={16} /> Download resume</a>
            </div>
            <div className="social-row">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a>
              <a href={profile.geeksforgeeks} target="_blank" rel="noreferrer"><Code2 size={16} /> GeeksforGeeks <ArrowUpRight size={12} /></a>
              <a href={`mailto:${profile.email}`}><Mail size={16} /> Email <ArrowUpRight size={12} /></a>
            </div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .2 }}>
            <div className="visual-grid" />
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="code-window">
              <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>backend-engineer.java</span><span className="window-lock"><ShieldCheck size={13} /></span></div>
              <div className="code-content">
                <div><span className="line-no">01</span><span className="syntax-purple">public class</span> <span className="syntax-blue">Engineer</span> {'{'}</div>
                <div><span className="line-no">02</span>&nbsp;&nbsp;<span className="syntax-purple">private final</span> <span className="syntax-green">String</span> focus =</div>
                <div><span className="line-no">03</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-yellow">"Backend & AI"</span>;</div>
                <div><span className="line-no">04</span></div>
                <div><span className="line-no">05</span>&nbsp;&nbsp;<span className="syntax-purple">void</span> <span className="syntax-blue">build</span>() {'{'}</div>
                <div><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;reliability.<span className="syntax-blue">ensure</span>();</div>
                <div><span className="line-no">07</span>&nbsp;&nbsp;&nbsp;&nbsp;ideas.<span className="syntax-blue">ship</span>();</div>
                <div><span className="line-no">08</span>&nbsp;&nbsp;{'}'}</div>
                <div><span className="line-no">09</span>{'}'}</div>
                <div className="terminal-cursor"><span /> Ready to build something meaningful.</div>
              </div>
            </div>
            <div className="floating-chip chip-java"><span className="chip-symbol">☕</span> Java · Spring</div>
            <div className="floating-chip chip-ai"><Sparkles size={15} /> Applied AI</div>
            <div className="visual-caption"><span className="caption-line" /> ENGINEERING WITH PURPOSE</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Engineering dependable" accent="software." />
          <div className="about-grid">
            <div className="about-main">
              <p className="about-statement">I enjoy working where <span>solid engineering</span> meets meaningful problem-solving.</p>
              <p className="body-copy">I'm a Java Backend Developer at Tata Consultancy Services, passionate about building reliable enterprise applications, scalable backend systems, and AI-powered solutions.</p>
              <p className="body-copy">My experience spans Java, Spring MVC, Spring Boot, IBM MQ, Oracle SQL, and asynchronous messaging systems. Alongside backend development, I explore Generative AI, local LLM infrastructure, Retrieval-Augmented Generation, and intelligent automation.</p>
              <p className="body-copy">I value clean design, dependable systems, thoughtful problem-solving, and turning complex requirements into practical software.</p>
              <div className="location-line"><MapPin size={16} /> {profile.location}</div>
            </div>
            <div className="about-aside">
              <div className="fact-card"><span className="fact-icon"><BriefcaseBusiness size={18} /></span><div><strong>Enterprise engineering</strong><span>Production backend systems & messaging</span></div></div>
              <div className="fact-card"><span className="fact-icon"><Zap size={18} /></span><div><strong>Performance mindset</strong><span>Reliability, concurrency & optimization</span></div></div>
              <div className="fact-card"><span className="fact-icon"><Sparkles size={18} /></span><div><strong>AI as a differentiator</strong><span>RAG, local LLMs & intelligent automation</span></div></div>
              <div className="education-card"><div className="education-title"><GraduationCap size={17} /> EDUCATION</div><strong>Bachelor of Engineering</strong><span>Jayawantrao Sawant College of Engineering, Pune</span><b>2020 – 2024 <i>·</i> 89.80%</b></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading number="02" eyebrow="WHERE I'VE MADE AN IMPACT" title="Professional" accent="experience." />
          <div className="timeline">
            {experience.map((job) => <div className="timeline-item" key={job.company}>
              <div className="timeline-rail"><span /></div>
              <div className="experience-card">
                <div className="experience-top"><div><span className="eyebrow small-eyebrow">CURRENT ROLE</span><h3>{job.role}</h3><div className="company-name">{job.company}</div></div><span className="period">{job.period}</span></div>
                <div className="job-meta"><span><MapPin size={13} /> {job.location}</span><span><Server size={13} /> {job.description}</span></div>
                <ul className="impact-list">{job.bullets.map((bullet, i) => <li key={i}><Check size={15} /> <span>{bullet}</span></li>)}</ul>
                <div className="experience-tags"><span>Java</span><span>Spring MVC</span><span>Spring Boot</span><span>IBM MQ</span><span>Oracle SQL</span></div>
              </div>
            </div>)}
          </div>
          <div className="experience-note"><Terminal size={16} /><span>Also contributed to internal AI initiatives involving on-premises LLM infrastructure and multilingual website localization.</span></div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading number="03" eyebrow="MY ENGINEERING TOOLKIT" title="Tools for building" accent="what matters." />
          <p className="section-intro">A practical toolkit across backend development, data, messaging, and applied AI — grounded in hands-on project and enterprise work.</p>
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon
              return <motion.div className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .07 }}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><span className="skill-index">0{i + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.div>
            })}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading number="04" eyebrow="SELECTED WORK & INITIATIVES" title="Turning ideas into" accent="working systems." />
          <p className="section-intro">A selection of engineering work across enterprise systems, AI-assisted workflows, and full-stack application development.</p>
          <div className="projects-list">
            {projects.map((project, i) => {
              const Icon = project.icon
              return <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: i * .08 }}>
                <div className="project-number">{project.number}</div>
                <div className="project-content">
                  <div className="project-kicker"><Icon size={15} /> {project.type}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                </div>
                <div className="project-side"><span>{project.status}</span><ArrowUpRight size={22} /></div>
              </motion.article>
            })}
          </div>
          <div className="project-footnote"><span className="status-dot" /> Project details describe implemented capabilities; public source links can be added when repositories are ready.</div>
        </section>

        <section className="section-wrap section-block" id="achievements">
          <SectionHeading number="05" eyebrow="MILESTONES & LEARNING" title="Progress built through" accent="curiosity." />
          <div className="achievement-grid">
            <div className="achievement-card featured-achievement"><div className="achievement-icon"><Sparkles size={20} /></div><span className="achievement-label">GENERATIVE AI · TCS</span><h3>Regional Finale</h3><p>Advanced to the regional finale of the TCS Generative AI Hackathon, progressing from the initial stage with a ticket-categorization solution using RAG, LLM APIs, and FAISS.</p><span className="achievement-detail">25+ teams in the competition</span></div>
            <div className="achievement-card"><div className="achievement-icon"><Code2 size={20} /></div><span className="achievement-label">PROBLEM SOLVING</span><h3>150+ problems solved</h3><p>Practiced data structures and algorithms through GeeksforGeeks problem solving.</p><a href={profile.geeksforgeeks} target="_blank" rel="noreferrer">View profile <ExternalLink size={13} /></a></div>
            <div className="achievement-card"><div className="achievement-icon"><Github size={20} /></div><span className="achievement-label">OPEN SOURCE</span><h3>Hacktoberfest 2022</h3><p>Participated in Hacktoberfest and Scaler Learning Events, continuing to build through community learning.</p></div>
          </div>
          <div className="certification-strip"><span>CERTIFICATIONS & TRAINING</span><p>Java & SQL Development <i>·</i> Spring Boot & Microservices Fundamentals <i>·</i> C++ OOP/STL <i>·</i> Ethical Cyber Hacking</p></div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-orb" />
          <div className="contact-content">
            <span className="eyebrow"><span className="status-dot" /> HAVE A ROLE OR IDEA IN MIND?</span>
            <h2>Let's build something<br /><span>that makes an impact.</span></h2>
            <p>I'm interested in backend engineering opportunities and conversations around reliable systems, Java, and practical AI.</p>
            <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=Let's%20connect`}>Get in touch <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><AtSign size={15} /> {profile.email}</a>
              <span><MapPin size={15} /> {profile.location}</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">MRD<span>.</span></span></a>
        <span>Designed & built with care by Mahesh R. Dudhe.</span>
        <a href="#home" className="back-top">Back to top <ArrowUpRight size={14} /></a>
        <span className="copyright">© {new Date().getFullYear()} · All rights reserved</span>
      </footer>
    </div>
  )
}

function SectionHeading({ number, eyebrow, title, accent }: { number: string; eyebrow: string; title: string; accent: string }) {
  return <div className="section-heading">
    <span className="section-number">{number}</span>
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}<br /><span>{accent}</span></h2></div>
  </div>
}

export default App
