import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  Check,
  ChevronDown,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Orbit,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';

const HERO_IMAGE =
  'https://images.pexels.com/photos/34734528/pexels-photo-34734528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const WHATSAPP = 'https://wa.me/919306081945';
const MAX_NAME_LENGTH = 80;
const MAX_URL_LENGTH = 300;
const SUBMIT_COOLDOWN_MS = 30_000;

function sanitizeFormText(value: string, maxLength: number) {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeWebsiteUrl(value: string) {
  const cleaned = sanitizeFormText(value, MAX_URL_LENGTH);
  if (!cleaned || value.length > MAX_URL_LENGTH) return null;

  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

const FOUNDERS = [
  {
    number: '01',
    name: 'Saksham Yadav',
    role: 'Full-Stack Dev & AI Specialist',
    bio: 'Ships production-grade web platforms and designs the automation layer behind them — from edge functions to LLM workflows.',
    tags: ['Next.js', 'Supabase', 'OpenAI'],
    link: 'https://github.com/ymosam18-cmd',
    icon: Github,
  },
  {
    number: '02',
    name: 'Himanshu Rathore',
    role: 'UI/UX & Frontend Engineer',
    bio: 'Turns dense product requirements into interfaces that feel weightless. Owns the design system, motion, and frontend architecture.',
    tags: ['React', 'Tailwind', 'Figma'],
    link: 'https://www.linkedin.com/in/himanshurathore01/',
    icon: Linkedin,
  },
];

const PROJECTS = [
  {
    number: '01',
    title: 'SriVidya Heritage',
    type: 'Cloth store',
    description: 'A considered digital storefront for heritage textiles and modern craft.',
    href: 'https://srividyaheritage.com/',
    accent: 'coral',
    stat: '01 / 03',
  },
  {
    number: '02',
    title: 'Wisdombilara',
    type: 'School dashboard',
    description: 'A clear, human dashboard for a growing education community.',
    href: 'https://wisdombilara.com/',
    accent: 'lime',
    stat: '02 / 03',
  },
  {
    number: '03',
    title: 'Focus Institute',
    type: 'Coaching portfolio',
    description: 'A confident digital home for a coaching practice built on trust.',
    href: 'https://teamfocuscoaching.in/',
    accent: 'blue',
    stat: '03 / 03',
  },
];

const CONCEPT_LABS = [
  {
    number: 'L1',
    title: 'Self-healing API Vault',
    description: 'Automated credential rotation and recovery for zero-downtime systems.',
    tag: 'PYTHON · VAULT',
    href: 'https://github.com/ymosam18-cmd/self-healing-api-vault',
    visual: 'vault',
  },
  {
    number: 'L2',
    title: 'Portfolio Chatbot',
    description: 'A conversational interface that helps visitors discover the work behind the work.',
    tag: 'PYTHON · AI',
    href: 'https://github.com/ymosam18-cmd/portfolio-chatbot',
    visual: 'chat',
  },
  {
    number: 'L3',
    title: 'Volatility Mapping',
    description: 'A research model mapping implied volatility surfaces with neural networks.',
    tag: 'PYTHON · RESEARCH',
    href: 'https://github.com/ymosam18-cmd/CNN-Convolutional-Neural-Network-for-Implied-Surface-Volatility-Mapping',
    visual: 'surface',
  },
  {
    number: 'L4',
    title: 'Knee Abnormality Detection',
    description: 'Computer vision research that turns medical imagery into useful signals.',
    tag: 'PYTHON · VISION',
    href: 'https://github.com/ymosam18-cmd/Knee-abnormality-detection',
    visual: 'vision',
  },
];

type OpsCase = {
  number: string;
  title: string;
  tag: string;
  audience: string;
  leak: string;
  impact: string;
  services: string[];
  deliverables: { label: string; value: string }[];
  message: string;
};

const OPS_CASES: OpsCase[] = [
  {
    number: 'CASE 001',
    title: 'Real Estate Workflow Integrity Audit',
    tag: 'FIELD OPERATIONS',
    audience: 'Principal brokers, agency directors and property developers.',
    leak: 'Field agents forging site visits, faking attendance logs and manipulating no-show reports.',
    impact: 'Bleeding ad budgets while premium commissions disappear between handoffs.',
    services: [
      'Vulnerability mapping across the current mobile reporting structure.',
      'Anti-forgery systems with GPS geofencing and live-camera verification.',
      'A central dashboard for positions, timelines and management visibility.',
    ],
    deliverables: [
      { label: 'Discovery', value: '15-minute operational review' },
      { label: 'Turnaround', value: 'Deployment ready in 7 days' },
      { label: 'Investment', value: '₹10,000 based on system scale' },
    ],
    message: 'I would like to book a 15-Min System Consultation for a Real Estate Workflow Integrity Audit.',
  },
  {
    number: 'CASE 002',
    title: 'Food & Beverage Growth Architecture',
    tag: 'F&B OPERATIONS',
    audience: 'Cafe founders, restaurant chains and cloud kitchen owners.',
    leak: 'High rent traps, aggregator commissions and zero direct data capture for walk-in guests.',
    impact: 'Inflated overheads and no reliable way to bring customers back.',
    services: [
      'Footfall and property analytics that replace traditional location guesswork.',
      'Table-QR loyalty and broadcast engines that turn visits into owned relationships.',
      'A live QR menu platform that owners can update from a phone in minutes.',
    ],
    deliverables: [
      { label: 'Discovery', value: '15-minute location & retention review' },
      { label: 'Turnaround', value: '7 to 10 working days' },
      { label: 'Investment', value: '₹30,000 – ₹45,000 based on scope' },
    ],
    message: 'I would like to schedule an F&B Operations Audit via WhatsApp.',
  },
  {
    number: 'CASE 003',
    title: 'Banquet & Venue Lead Integrity Audit',
    tag: 'VENUE OPERATIONS',
    audience: 'Banquet owners, venue managers and wedding venue operators.',
    leak: 'Paid enquiries sit unanswered while dates are tracked in paper registers and phone memory.',
    impact: 'Leads go cold, bookings overlap and trust gets expensive to rebuild.',
    services: [
      'Response-time audits that show exactly where paid enquiries are lost.',
      'Booking integrity reviews that surface double-booking risks before they happen.',
      'Instant-response and booking protection systems with live availability checks.',
    ],
    deliverables: [
      { label: 'Discovery', value: '15-minute lead & booking review' },
      { label: 'Turnaround', value: 'Deployment ready in 7 days' },
      { label: 'Investment', value: '₹50,000 based on system scale' },
    ],
    message: 'I would like to book a Venue Lead Integrity Audit consultation via WhatsApp.',
  },
];

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <span className={`eyebrow${light ? ' eyebrow-light' : ''}`}>{children}</span>;
}

function BrandMark() {
  return (
    <a href="#top" className="brand-mark" aria-label="VectorVibe home">
      <span className="brand-symbol"><span>V</span></span>
      <span className="brand-name">VECTOR<span>VIBE</span></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <BrandMark />
      <nav className={`main-nav${open ? ' is-open' : ''}`}>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
        <a href="#labs" onClick={() => setOpen(false)}>Labs</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <a className="header-name" href="#contact">Websites &amp; <strong>Business<br />Building</strong></a>
      <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}

function Hero() {
  const now = useClock();
  const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-copy hero-copy-left">
        <p className="hero-kicker"><span className="live-dot" /> Available for thoughtful work — 2026</p>
        <h1>Websites<br /><em>&amp;</em> business<br />building.</h1>
        <a href="#projects" className="hero-scroll"><span>Explore the work</span><ArrowDown size={15} /></a>
      </div>
      <div className="hero-visual" aria-label="Abstract portrait in a glowing orbit">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="portrait-frame">
          <img src={HERO_IMAGE} alt="Monochrome portrait with a covered face" />
        </div>
        <span className="visual-coordinate">28°36'N · 77°13'E</span>
      </div>
      <div className="hero-copy hero-copy-right">
        <p className="hero-description">A small digital studio for distinctive websites, intelligent systems and the businesses brave enough to build differently.</p>
        <div className="hero-meta">
          <span>New Delhi, IN</span>
          <span>{time} UTC +05:30</span>
        </div>
      </div>
      <div className="hero-footer">
        <span>Scroll to explore <ArrowDown size={13} /></span>
        <span className="hero-footer-line" />
        <span>Est. 2024 — Two engineers</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-topline"><Eyebrow>01 — The studio</Eyebrow><Eyebrow>Small team / large intent</Eyebrow></div>
      <div className="about-layout">
        <div className="about-heading"><Eyebrow light>VectorVibe / about</Eyebrow><h2>We make digital spaces feel <span>inevitable.</span></h2></div>
        <div className="about-copy">
          <p className="lead-copy">No hand-offs. No layers of account management. Just two engineers turning ambitious ideas into clear, useful, memorable things.</p>
          <p>We work from the first sketch to the final deployment — combining design discipline with the systems thinking needed to keep a business moving after launch.</p>
          <a href="#contact" className="text-link">Start a conversation <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="founder-grid">
        {FOUNDERS.map((founder) => {
          const SocialIcon = founder.icon;
          return (
            <article className="founder-card" key={founder.number}>
              <div className="card-top"><span>{founder.number}</span><SocialIcon size={17} /></div>
              <h3>{founder.name}</h3>
              <p className="founder-role">{founder.role}</p>
              <p className="founder-bio">{founder.bio}</p>
              <div className="tag-list">{founder.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href={founder.link} target="_blank" rel="noopener noreferrer" className="card-link">View profile <ArrowUpRight size={15} /></a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ProjectWindow({ accent, number }: { accent: string; number: string }) {
  return (
    <div className={`project-window project-window-${accent}`}>
      <div className="window-bar"><span /><span /><span /><small>{number}</small></div>
      <div className="window-content">
        <div className="window-label">VECTORVIBE / LIVE BUILD</div>
        <div className="window-title-line" />
        <div className="window-columns"><span /><span /><span /></div>
        <div className="window-panel"><i /><i /><i /><i /></div>
      </div>
      <div className="window-cursor" />
    </div>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-topline"><Eyebrow>02 — Selected projects</Eyebrow><Eyebrow>{PROJECTS.length} shipped / still curious</Eyebrow></div>
      <div className="section-intro-row"><h2>Built to be <span>remembered.</span></h2><p>Digital homes for people and teams doing meaningful work.</p></div>
      <div className="project-grid">
        {PROJECTS.map((project) => (
          <a className="project-card" key={project.number} href={project.href} target="_blank" rel="noopener noreferrer">
            <ProjectWindow accent={project.accent} number={project.stat} />
            <div className="project-card-bottom"><div><span className="project-number">{project.number}</span><h3>{project.title}</h3><p>{project.description}</p></div><div className="project-type">{project.type}<ArrowUpRight size={17} /></div></div>
          </a>
        ))}
      </div>
      <div className="marquee" aria-hidden="true"><div className="marquee-track"><span>Strategy</span><Asterisk /><span>Design</span><Asterisk /><span>Development</span><Asterisk /><span>Strategy</span><Asterisk /><span>Design</span><Asterisk /><span>Development</span><Asterisk /></div></div>
    </section>
  );
}

function LabVisual({ kind }: { kind: string }) {
  return (
    <div className={`lab-visual lab-visual-${kind}`}>
      <div className="lab-grid" />
      {kind === 'vault' && <><ShieldCheck className="lab-icon" size={42} /><div className="lab-ring" /><span className="lab-signal">SECURE / 100%</span></>}
      {kind === 'chat' && <><div className="chat-lines"><span /><span /><span /><span /></div><Sparkles className="lab-icon" size={32} /><span className="lab-signal">LISTENING...</span></>}
      {kind === 'surface' && <><div className="surface-bars"><i /><i /><i /><i /><i /><i /><i /></div><Activity className="lab-icon" size={36} /><span className="lab-signal">MODEL / ACTIVE</span></>}
      {kind === 'vision' && <><div className="vision-target"><span /><span /></div><Orbit className="lab-icon" size={38} /><span className="lab-signal">SCAN / 04.8S</span></>}
    </div>
  );
}

function ConceptLabs() {
  return (
    <section className="section labs-section" id="labs">
      <div className="section-topline"><Eyebrow>03 — Concept labs</Eyebrow><Eyebrow>Research / play / repeat</Eyebrow></div>
      <div className="section-intro-row"><h2>Ideas in <span>motion.</span></h2><p>Small experiments that keep our tools sharp and our thinking elastic.</p></div>
      <div className="labs-grid">
        {CONCEPT_LABS.map((lab) => (
          <a className="lab-card" key={lab.number} href={lab.href} target="_blank" rel="noopener noreferrer">
            <LabVisual kind={lab.visual} />
            <div className="lab-card-content"><div className="card-top"><span>{lab.number}</span><span>{lab.tag}</span></div><h3>{lab.title}</h3><p>{lab.description}</p><span className="card-link">Open experiment <ExternalLink size={14} /></span></div>
          </a>
        ))}
      </div>
    </section>
  );
}

function OpsIntegrityLabs() {
  const [activeCase, setActiveCase] = useState(0);
  const currentCase = OPS_CASES[activeCase];
  return (
    <section className="section ops-section" id="opsintegrity">
      <div className="section-topline"><Eyebrow>04 — OpsIntegrity Labs</Eyebrow><Eyebrow>Technical consultation / operations audit</Eyebrow></div>
      <div className="ops-intro"><div><Eyebrow light>Systems should protect the business.</Eyebrow><h2>Find the leak<br /><span>before it grows.</span></h2></div><p>Focused audits and practical systems for teams where a broken workflow quietly becomes a very expensive problem.</p></div>
      <div className="ops-shell">
        <div className="ops-cases-list">
          {OPS_CASES.map((item, index) => (
            <button className={`ops-case-tab${activeCase === index ? ' is-active' : ''}`} key={item.number} onClick={() => setActiveCase(index)}><span>{item.number}</span><strong>{item.title}</strong><ChevronDown size={17} /></button>
          ))}
          <div className="ops-mark"><Zap size={20} /><span>OPS<br />INTEGRITY</span></div>
        </div>
        <article className="ops-detail" key={currentCase.number}>
          <div className="ops-detail-heading"><div><span className="ops-case-number">{currentCase.number}</span><h3>{currentCase.title}</h3></div><span className="case-tag">{currentCase.tag}</span></div>
          <div className="ops-scanline" />
          <div className="ops-facts"><div><Eyebrow>Target audience</Eyebrow><p>{currentCase.audience}</p></div><div><Eyebrow>Operational leak</Eyebrow><p>{currentCase.leak}</p></div><div><Eyebrow>Financial impact</Eyebrow><p>{currentCase.impact}</p></div></div>
          <div className="ops-bottom"><div className="ops-services"><Eyebrow>Consultation framework</Eyebrow><div className="service-list">{currentCase.services.map((service, index) => <div className="service-item" key={service}><span>0{index + 1}</span><p>{service}</p></div>)}</div></div><div className="ops-deliverables"><Eyebrow>Engagement</Eyebrow>{currentCase.deliverables.map((item) => <div className="deliverable" key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>)}<a className="button button-pink" href={`${WHATSAPP}?text=${encodeURIComponent(currentCase.message)}`} target="_blank" rel="noopener noreferrer">Book a consultation <MessageCircle size={16} /></a></div></div>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number | null>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const now = Date.now();
    const cleanedName = sanitizeFormText(name, MAX_NAME_LENGTH);
    const cleanedUrl = url.trim() ? sanitizeWebsiteUrl(url) : '';

    if (honeypot.trim()) return;
    if (lastSubmittedAt !== null && now - lastSubmittedAt < SUBMIT_COOLDOWN_MS) {
      setError('Please wait a moment before sending another request.');
      return;
    }
    if (url.trim() && !cleanedUrl) {
      setError('Please enter a valid HTTP or HTTPS website link.');
      return;
    }
    if (!cleanedName && !cleanedUrl) {
      setError('Please enter your name or business website.');
      return;
    }

    const message = `New audit request —\nName: ${cleanedName || '—'}\nWebsite: ${cleanedUrl || '—'}`;
    window.open(`${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setError('');
    setSent(true);
    setLastSubmittedAt(now);
  };
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-heading"><Eyebrow>05 — Make something matter</Eyebrow><h2>Have a good<br /><span>problem?</span></h2><a href="mailto:vectorvibe101@gmail.com" className="contact-email">vectorvibe101@gmail.com <ArrowUpRight size={19} /></a></div>
      <form className="audit-form" onSubmit={submit}>
        <p>Tell us where things are stuck. We’ll come back with a clear next step, not a sales deck.</p>
        <label>
          <span>Your name</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jane Doe"
            autoComplete="name"
            maxLength={MAX_NAME_LENGTH}
          />
        </label>
        <label>
          <span>Business website</span>
          <input
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://yourcompany.com"
            autoComplete="url"
            maxLength={MAX_URL_LENGTH}
          />
        </label>
        <label className="honeypot" aria-hidden="true">
          <span>Company</span>
          <input
            type="text"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
        {error && <p className="form-message" role="alert">{error}</p>}
        <button className="button button-outline" type="submit">
          {sent ? <><Check size={16} /> Opening WhatsApp</> : <>Request a free audit <ArrowUpRight size={16} /></>}
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="footer-top"><BrandMark /><p>Websites &amp; Business Building<br />New Delhi, India</p><div className="footer-socials"><a href="https://github.com/ymosam18-cmd" target="_blank" rel="noopener noreferrer"><Github size={17} /></a><a href="https://www.linkedin.com/in/himanshurathore01/" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /></a><a href="mailto:vectorvibe101@gmail.com"><Mail size={17} /></a></div></div><div className="footer-bottom"><span>© 2026 VectorVibe</span><span>Built with intention — no templates</span><a href="#top">Back to top <ArrowUpRight size={14} /></a></div></footer>;
}

export default function App() {
  return <div className="site-shell"><Header /><main><Hero /><About /><Projects /><ConceptLabs /><OpsIntegrityLabs /><Contact /></main><Footer /></div>;
}
