import { useEffect, useState } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import {
  Activity, ArrowDown, ArrowUpRight, AtSign, Award, BriefcaseBusiness,
  Check, Code2, Cpu, Database, Download, ExternalLink, FileCode2,
  GitBranch, Github, Globe2, GraduationCap, Layers, Linkedin, Mail,
  MapPin, Menu, Moon, Network, Server, ShieldCheck, Sparkles, Sun,
  Terminal, Workflow, X, Zap,
} from 'lucide-react'
import { profile } from './config'

const navItems = ['About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Contact']

const heroMetrics = [
  { value: '1,000+', label: 'Daily concurrent requests handled' },
  { value: '99.9%', label: 'Reduction in MQ reprocessing' },
  { value: '98.3%', label: 'LLM inference latency cut (~5s)' },
  { value: '20+ hrs', label: 'Weekly manual toil automated' },
]

const skills = [
  {
    title: 'Languages',
    icon: Code2,
    items: ['Java (Streams, Multithreading, Concurrency)', 'SQL', 'Python', 'C++', 'TypeScript'],
  },
  {
    title: 'Backend & Distributed Systems',
    icon: Server,
    items: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'Spring Security', 'Spring Scheduler', 'RESTful APIs', 'Microservices', 'JWT', 'Server-Sent Events (SSE)', 'ASP.NET MVC'],
  },
  {
    title: 'Messaging & Data Pipelines',
    icon: Workflow,
    items: ['IBM MQ (Queues, Channels, Topic Routing)', 'Asynchronous Messaging', 'Batch Processing', 'CSV/JSON Data Pipelines', 'Linux Cron & Shell'],
  },
  {
    title: 'Databases & Persistence',
    icon: Database,
    items: ['PostgreSQL', 'Oracle SQL', 'MySQL', 'pgvector', 'Database Indexing', 'Query Optimization', 'ACID Transactions', 'Idempotency & Concurrency Control'],
  },
  {
    title: 'AI & LLM Engineering',
    icon: Sparkles,
    items: ['RAG Architecture', 'Ollama', 'Qwen3', 'Vector Search', 'Embeddings', 'GPU VRAM & KV Cache Tuning', 'Prompt Engineering'],
  },
  {
    title: 'Testing, Build & DevOps',
    icon: Terminal,
    items: ['Git', 'GitHub', 'Maven', 'Unit & Integration Testing', 'Postman', 'Linux', 'Agile / Scrum', 'SDLC'],
  },
]

const workstreams = [
  {
    id: 'distributed',
    tag: 'CORE ARCHITECTURE',
    title: 'Distributed Backend Architecture, Concurrency & Messaging Systems',
    metric: '1,000+ daily reqs · 99.9% reliability',
    bullets: [
      <>Eliminated duplicate transactions across distributed servers handling <strong>1,000+ daily concurrent requests</strong> via database-level idempotency controls and Oracle SQL unique constraints.</>,
      <>Cut manual operational toil by <strong>&gt;70% (20+ hrs/week saved)</strong> across 8–10 recurring workflows by building fault-tolerant Spring Boot schedulers with automated retry and error handling.</>,
      <>Prevented processing failures during the 12 AM–6 AM maintenance window and cut manual message reprocessing by <strong>99.9%</strong> by automating IBM MQ channel scheduling via Linux cron jobs.</>,
      <>Accelerated cross-team defect resolution by <strong>20%–30%</strong> through reproducible integration test suites, Oracle SQL execution plan analysis, and isolating messaging bottlenecks across services.</>,
      <>Restored message processing across <strong>10+ production incidents within 30–40 minutes</strong> via root-cause analysis on IBM MQ queue/channel configurations and cross-team infrastructure fixes.</>,
    ],
  },
  {
    id: 'localization',
    tag: 'DATA & AUTOMATION',
    title: 'Automated Multilingual Localization & Data Processing Pipeline',
    metric: '7 Indian languages · 80% faster turnaround',
    bullets: [
      <>Automated multilingual content extraction and translation across <strong>7 Indian languages and 10,000+ dynamic keys</strong> (reducing turnaround time by 80%) using Python scripts and rule-based validation.</>,
      <>Engineered automated key injection, CSV-driven property mapping, and language-specific JSON generation with schema validation, rollback backups, and zero syntax regressions.</>,
    ],
  },
  {
    id: 'inference',
    tag: 'AI INFRASTRUCTURE',
    title: 'Internal Developer Tooling & Inference Server Optimization',
    metric: '5–10 mins → ~5 secs · 50+ developers',
    bullets: [
      <>Reduced internal inference service latency by <strong>98.3%–99.2% (from 5–10 mins to ~5 secs)</strong> for 50+ developers by optimizing GPU VRAM allocation, memory caching, and local IDE service integrations.</>,
    ],
  },
]

const projects = [
  {
    number: '01',
    name: 'Enterprise Knowledge Management & Semantic Search Backend',
    type: 'Distributed RAG · Vector Search · Streaming APIs',
    highlight: '300–400ms vector search · Zero cross-tenant leaks',
    description: 'A multi-tenant Java & Spring Boot backend that ingests multi-format documents, builds semantic vector indexes, and streams verifiable, cited LLM answers in real time.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'pgvector', 'RESTful APIs', 'SSE', 'JWT'],
    points: [
      'RESTful API & Semantic Search Architecture: Supports multi-format document ingestion, custom chunking pipelines, and 300–400ms vector search across 100+ files via PostgreSQL and pgvector.',
      'Real-Time Server-Sent Events (SSE) Streaming: Streams live LLM tokens with verifiable chunk-level citations for progressive rendering and source traceability.',
      'Multi-Tenant Security & Stateless Auth: Enforces strict multi-user data isolation and zero cross-tenant access across all REST endpoints using Spring Security and JWT.',
    ],
    icon: Network,
    status: 'Flagship Architecture',
  },
  {
    number: '02',
    name: 'Automated Multilingual Localization & Data Pipeline',
    type: 'Applied AI · Developer Productivity · Schema Validation',
    highlight: '10,000+ keys · 7 Indian languages · 80% faster',
    description: 'End-to-end Python automation engine and CSV/JSON data pipeline built to localize large web applications safely without breaking UI templates or expressions.',
    stack: ['Python', 'Ollama', 'CSV/JSON Pipelines', 'Schema Validation', 'Rule-Based Guardrails', 'Angular/HTML'],
    points: [
      'Automates content extraction and translation across 7 Indian languages and 10,000+ dynamic keys, cutting manual turnaround time by 80%.',
      'Performs automated key injection, CSV-driven property mapping, and language-specific JSON generation with schema checks and rollback backups.',
      'Preserves application integrity with zero syntax regressions across dynamic front-end templates.',
    ],
    icon: Globe2,
    status: 'Production Initiative',
  },
  {
    number: '03',
    name: 'On-Premises LLM Inference Server Optimization',
    type: 'LLM Infrastructure · GPU Memory & Latency Tuning',
    highlight: '98.3%–99.2% latency reduction (5–10m → ~5s)',
    description: 'Systems-level performance engineering on local Ollama/Qwen inference servers to deliver sub-5-second responses for 50+ internal developers.',
    stack: ['Ollama', 'Qwen3', 'NVIDIA GPU VRAM', 'KV Cache', 'Memory Caching', 'IDE Integration'],
    points: [
      'Slashed inference latency from 5–10 minutes down to ~5 seconds by eliminating partial CPU offloading and pinning model layers to GPU VRAM.',
      'Tuned KV cache and memory allocation parameters to sustain high throughput across concurrent developer IDE requests.',
      'Integrated local inference endpoints directly into developer workflows for fast, private code and document assistance.',
    ],
    icon: Cpu,
    status: 'Infrastructure Tuning',
  },
]

const education = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    institution: 'Jayawantrao Sawant College of Engineering, Pune',
    period: '2020 – 2024',
    score: '89.80% · First Class with Distinction',
    featured: true,
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Jawahar Navodaya Vidyalaya, Solapur',
    period: '2019 – 2020',
    score: '94.60% · First Class with Distinction',
    featured: false,
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'Jawahar Navodaya Vidyalaya, Solapur',
    period: '2017 – 2018',
    score: '93.00% · First Class with Distinction',
    featured: false,
  },
]

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [activeStream, setActiveStream] = useState('all')
  const reduceMotion = useReducedMotion()

  const roles = [
    'Software Engineer – Backend (Java)',
    'Spring Boot & Distributed Systems Engineer',
    'Enterprise Messaging & AI Systems Builder',
  ]

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, roles.length])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const closeMenu = () => setMenuOpen(false)
  const visibleStreams = activeStream === 'all' ? workstreams : workstreams.filter((w) => w.id === activeStream)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Mahesh R. Dudhe home" onClick={closeMenu}>
          <span className="brand-mark">MRD<span>.</span></span>
          <span className="brand-caption">Backend &amp; Distributed Systems</span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="mobile-resume" href={profile.resume} download="Mahesh_R_Dudhe_Resume.pdf">
            Download CV <Download size={15} />
          </a>
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={() => setDark(!dark)}
            aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            className="button button-small button-outline desktop-resume"
            href={profile.resume}
            download="Mahesh_R_Dudhe_Resume.pdf"
          >
            Resume <Download size={15} />
          </a>
          <button
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="status-dot" /> JAVA · SPRING BOOT · DISTRIBUTED SYSTEMS
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Mahesh R.<br />
              <span>Dudhe<span className="accent-dot">.</span></span>
            </motion.h1>
            <div className="role-line">
              <span className="role-prefix">Role:</span>{' '}
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  className="animated-role"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="hero-lead">
              Architecting fault-tolerant distributed backends, high-throughput messaging pipelines, and real-time semantic search systems.
            </p>
            <p className="hero-description">
              Backend Software Engineer at Tata Consultancy Services specializing in Java, Spring Boot, IBM MQ, Oracle SQL concurrency control, and low-latency RAG / LLM infrastructure.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">
                View engineering impact <ArrowUpRight size={17} />
              </a>
              <a className="button button-ghost" href={profile.resume} download="Mahesh_R_Dudhe_Resume.pdf">
                <Download size={16} /> Download resume
              </a>
            </div>
            <div className="social-row">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={12} />
              </a>
              <a href={profile.geeksforgeeks} target="_blank" rel="noreferrer">
                <Code2 size={16} /> GeeksforGeeks <ArrowUpRight size={12} />
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={16} /> Email <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="visual-grid" />
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots"><i /><i /><i /></div>
                <span>IdempotentPipeline.java</span>
                <span className="window-lock"><ShieldCheck size={13} /></span>
              </div>
              <div className="code-content">
                <div><span className="line-no">01</span><span className="syntax-purple">@Transactional</span>(isolation = <span className="syntax-yellow">SERIALIZABLE</span>)</div>
                <div><span className="line-no">02</span><span className="syntax-purple">public</span> Ack <span className="syntax-blue">processEvent</span>(Message msg) {'{'}</div>
                <div><span className="line-no">03</span>&nbsp;&nbsp;<span className="syntax-purple">if</span> (idempotencyRepo.<span className="syntax-blue">exists</span>(msg.id())) {'{'}</div>
                <div><span className="line-no">04</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-purple">return</span> Ack.<span className="syntax-green">DEDUPLICATED</span>;</div>
                <div><span className="line-no">05</span>&nbsp;&nbsp;{'}'}</div>
                <div><span className="line-no">06</span>&nbsp;&nbsp;mqBroker.<span className="syntax-blue">dispatch</span>(msg); <span className="syntax-green">// 99.9% uptime</span></div>
                <div><span className="line-no">07</span>&nbsp;&nbsp;<span className="syntax-purple">return</span> Ack.<span className="syntax-green">COMMITTED</span>;</div>
                <div><span className="line-no">08</span>{'}'}</div>
                <div className="terminal-cursor"><span /> 1,000+ concurrent reqs/day · 0 duplicates</div>
              </div>
            </div>
            <div className="floating-chip chip-java"><span className="chip-symbol">☕</span> Java · Spring Boot · IBM MQ</div>
            <div className="floating-chip chip-ai"><Sparkles size={15} /> pgvector · SSE · RAG</div>
            <div className="visual-caption"><span className="caption-line" /> BUILT FOR RESILIENCE &amp; SCALE</div>
          </motion.div>

          {/* IMPACT METRICS STRIP */}
          <div className="hero-metrics-strip" style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
            {heroMetrics.map((m) => (
              <div key={m.label} className="fact-card" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}>
                <strong style={{ fontSize: '1.5rem', letterSpacing: '-0.02em' }}>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
        </section>

        {/* ABOUT & EDUCATION SECTION */}
        <section className="section-wrap section-block" id="about">
          <SectionHeading number="01" eyebrow="ENGINEERING PROFILE" title="Resilient backends," accent="measurable scale." />
          <div className="about-grid">
            <div className="about-main">
              <p className="about-statement">
                I build systems where <span>ACID-grade reliability</span> meets low-latency automation and applied AI.
              </p>
              <p className="body-copy">
                As a Backend Software Engineer at Tata Consultancy Services in Mumbai, I design and operate distributed Java and Spring Boot services handling 1,000+ daily concurrent requests, asynchronous IBM MQ channels, and Oracle SQL transaction pipelines.
              </p>
              <p className="body-copy">
                Beyond core backend engineering, I architect full-stack semantic search backends using PostgreSQL, pgvector, and Server-Sent Events (SSE), build automated multilingual localization pipelines, and tune on-premises GPU inference servers for developer productivity.
              </p>
              <p className="body-copy">
                From eliminating duplicate distributed writes to diagnosing production MQ incidents under tight SLAs, I focus on clean architecture, observability, and repeatable automation.
              </p>
              <div className="location-line"><MapPin size={16} /> {profile.location}</div>
            </div>

            <div className="about-aside">
              <div className="fact-card">
                <span className="fact-icon"><Server size={18} /></span>
                <div>
                  <strong>Distributed Concurrency</strong>
                  <span>Idempotency controls, Oracle SQL tuning &amp; IBM MQ</span>
                </div>
              </div>
              <div className="fact-card">
                <span className="fact-icon"><Activity size={18} /></span>
                <div>
                  <strong>Production Reliability</strong>
                  <span>30–40 min incident RCA &amp; 99.9% MQ automation</span>
                </div>
              </div>
              <div className="fact-card">
                <span className="fact-icon"><Sparkles size={18} /></span>
                <div>
                  <strong>Applied AI &amp; Vector Search</strong>
                  <span>pgvector RAG, SSE streaming &amp; GPU VRAM tuning</span>
                </div>
              </div>

              <div className="education-card">
                <div className="education-title"><GraduationCap size={17} /> ACADEMIC TRACK RECORD</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
                  {education.map((edu) => (
                    <div key={edu.degree} style={{ borderLeft: edu.featured ? '2px solid currentColor' : '1px solid rgba(128,128,128,0.3)', paddingLeft: '0.75rem' }}>
                      <strong style={{ display: 'block' }}>{edu.degree}</strong>
                      <span style={{ display: 'block', fontSize: '0.88rem' }}>{edu.institution}</span>
                      <b style={{ fontSize: '0.82rem' }}>{edu.period} <i>·</i> {edu.score}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section-wrap section-block" id="experience">
          <SectionHeading number="02" eyebrow="PRODUCTION EXPERIENCE" title="Engineering impact at" accent="enterprise scale." />

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-rail"><span /></div>
              <div className="experience-card">
                <div className="experience-top">
                  <div>
                    <span className="eyebrow small-eyebrow">OCT 2024 – PRESENT</span>
                    <h3>Software Engineer – Backend (Java)</h3>
                    <div className="company-name">Tata Consultancy Services (TCS)</div>
                  </div>
                  <span className="period">Mumbai, India</span>
                </div>

                <div className="job-meta">
                  <span><MapPin size={13} /> Mumbai, Maharashtra</span>
                  <span><Layers size={13} /> Distributed Systems · Messaging · AI Tooling</span>
                </div>

                {/* INTERACTIVE WORKSTREAM FILTER */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1.25rem 0' }}>
                  {[
                    { id: 'all', label: 'All Workstreams (8)' },
                    { id: 'distributed', label: 'Distributed & IBM MQ' },
                    { id: 'localization', label: 'Localization Pipeline' },
                    { id: 'inference', label: 'LLM Server Tuning' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveStream(tab.id)}
                      className={`button button-small ${activeStream === tab.id ? 'button-primary' : 'button-outline'}`}
                      style={{ cursor: 'pointer' }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {visibleStreams.map((stream) => (
                    <div key={stream.id} style={{ paddingTop: '0.75rem', borderTop: '1px solid rgba(128,128,128,0.2)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
                        <div>
                          <span className="eyebrow small-eyebrow" style={{ display: 'block', marginBottom: '0.2rem' }}>{stream.tag}</span>
                          <h4 style={{ margin: 0, fontSize: '1.08rem' }}>{stream.title}</h4>
                        </div>
                        <span className="period" style={{ fontSize: '0.82rem' }}>{stream.metric}</span>
                      </div>
                      <ul className="impact-list">
                        {stream.bullets.map((bullet, idx) => (
                          <li key={`${stream.id}-${idx}`}>
                            <Check size={15} /> <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="experience-tags" style={{ marginTop: '1.25rem' }}>
                  <span>Java</span>
                  <span>Spring Boot</span>
                  <span>IBM MQ</span>
                  <span>Oracle SQL</span>
                  <span>Linux Cron</span>
                  <span>Python</span>
                  <span>GPU VRAM Tuning</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section-wrap section-block" id="skills">
          <SectionHeading number="03" eyebrow="TECHNICAL ARSENAL" title="Full-lifecycle backend" accent="&amp; data stack." />
          <p className="section-intro">
            Production-tested technologies across concurrent Java microservices, enterprise message brokers, relational &amp; vector databases, and local LLM serving.
          </p>
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon
              return (
                <motion.div
                  className="skill-card"
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div className="skill-card-head">
                    <span className="skill-icon"><Icon size={19} /></span>
                    <span className="skill-index">0{i + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-pills">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section-wrap section-block" id="projects">
          <SectionHeading number="04" eyebrow="SYSTEMS & ARCHITECTURE" title="Selected technical" accent="implementations." />
          <p className="section-intro">
            End-to-end engineering work spanning multi-tenant semantic search backends, automated localization data pipelines, and GPU inference optimization.
          </p>
          <div className="projects-list">
            {projects.map((project, i) => {
              const Icon = project.icon
              return (
                <motion.article
                  className="project-card"
                  key={project.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <div className="project-number">{project.number}</div>
                  <div className="project-content">
                    <div className="project-kicker">
                      <Icon size={15} /> {project.type}
                    </div>
                    <h3>{project.name}</h3>
                    <div className="eyebrow small-eyebrow" style={{ margin: '0.35rem 0 0.65rem' }}>
                      {project.highlight}
                    </div>
                    <p>{project.description}</p>
                    <ul>
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="project-stack">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-side">
                    <span>{project.status}</span>
                    <ArrowUpRight size={22} />
                  </div>
                </motion.article>
              )
            })}
          </div>
        </section>

        {/* ACHIEVEMENTS & CERTIFICATIONS SECTION */}
        <section className="section-wrap section-block" id="achievements">
          <SectionHeading number="05" eyebrow="RECOGNITION & CREDENTIALS" title="Continuous problem" accent="solving." />
          <div className="achievement-grid">
            <div className="achievement-card featured-achievement">
              <div className="achievement-icon"><Award size={20} /></div>
              <span className="achievement-label">TCS REGIONAL HACKATHON</span>
              <h3>Regional Finalist</h3>
              <p>
                Advanced to the regional finale out of 25+ competing teams by architecting an automated ticket-categorization and document retrieval backend service.
              </p>
              <span className="achievement-detail">Top finalist · 25+ teams</span>
            </div>

            <div className="achievement-card">
              <div className="achievement-icon"><Code2 size={20} /></div>
              <span className="achievement-label">ALGORITHMIC PROBLEM SOLVING</span>
              <h3>150+ DSA Problems Solved</h3>
              <p>
                Solved 150+ Data Structures &amp; Algorithms challenges on GeeksforGeeks covering Arrays, Trees, Graphs, Linked Lists, Stacks, Queues, BFS, and DFS.
              </p>
              <a href={profile.geeksforgeeks} target="_blank" rel="noreferrer">
                View GeeksforGeeks profile <ExternalLink size={13} />
              </a>
            </div>

            <div className="achievement-card">
              <div className="achievement-icon"><GitBranch size={20} /></div>
              <span className="achievement-label">OPEN SOURCE CONTRIBUTION</span>
              <h3>Hacktoberfest 2022</h3>
              <p>
                Contributed open-source pull requests during Hacktoberfest 2022, collaborating on community repositories and clean code workflows.
              </p>
              <a href={profile.github} target="_blank" rel="noreferrer">
                View GitHub profile <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="certification-strip">
            <span>VERIFIED CERTIFICATIONS</span>
            <p>
              Java &amp; SQL Development <i>·</i> Spring Boot &amp; Microservices Fundamentals <i>·</i> C++ OOP/STL <i>·</i> Ethical Cyber Hacking
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="section-wrap contact-section" id="contact">
          <div className="contact-orb" />
          <div className="contact-content">
            <span className="eyebrow">
              <span className="status-dot" /> OPEN TO BACKEND &amp; DISTRIBUTED SYSTEMS ROLES
            </span>
            <h2>
              Let&apos;s engineer something<br />
              <span>reliable together.</span>
            </h2>
            <p>
              Looking for a Java &amp; Spring Boot Software Engineer with hands-on experience in distributed concurrency, IBM MQ messaging, and production RAG systems? Reach out directly.
            </p>
            <a
              className="button button-primary contact-button"
              href={`mailto:${profile.email}?subject=Backend%20Engineering%20Opportunity`}
            >
              Get in touch <ArrowUpRight size={17} />
            </a>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}>
                <AtSign size={15} /> {profile.email}
              </a>
              <span>
                <MapPin size={15} /> {profile.location}
              </span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">MRD<span>.</span></span>
        </a>
        <span>Engineered by Mahesh R. Dudhe · Java, Spring Boot &amp; Distributed Systems.</span>
        <a href="#home" className="back-top">
          Back to top <ArrowUpRight size={14} />
        </a>
        <span className="copyright">© {new Date().getFullYear()} · All rights reserved</span>
      </footer>
    </div>
  )
}

function SectionHeading({
  number,
  eyebrow,
  title,
  accent,
}: {
  number: string
  eyebrow: string
  title: string
  accent: string
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>
          {title}<br />
          <span>{accent}</span>
        </h2>
      </div>
    </div>
  )
}

export default App
