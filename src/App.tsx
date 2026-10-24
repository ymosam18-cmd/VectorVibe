import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Github, Linkedin, MessageCircle } from 'lucide-react';

// ---- data ----
const FOUNDERS = [
  {
    idx: '01',
    name: 'SAKSHAM YADAV',
    role: 'Full-Stack Dev & AI Specialist',
    bio: 'Ships production-grade web platforms and designs the automation layer behind them — from edge functions to LLM workflows.',
    stack: ['Next.js', 'Supabase', 'OpenAI', 'Deno'],
    socials: [{ label: 'GitHub', href: 'https://github.com/ymosam18-cmd' }],
  },
  {
    idx: '02',
    name: 'HIMANSHU RATHORE',
    role: 'UI/UX & Frontend Engineer',
    bio: 'Turns dense product requirements into interfaces that feel weightless. Owns the design system, motion, and frontend architecture.',
    stack: ['React', 'Tailwind', 'Framer Motion', 'Figma'],
    socials: [{ label: 'Linkedin' , href: 'https://www.linkedin.com/in/himanshurathore01/'}],
  },
];

const PROJECTS = [
  { idx: '01', title: 'SriVidya Heritage', tag: 'Cloth store', href: 'https://srividyaheritage.com/' },
  { idx: '02', title: 'Wisdombilara', tag: 'School Dashboard', href: 'https://wisdombilara.com/' },
  { idx: '03', title: 'Focus Insititute', tag: 'Coaching Portfolio', href: 'https://teamfocuscoaching.in/' },
 
];

const LABS = [
  {
    idx: 'L1',
    title: 'self-healing-api-vault',
    desc: 'An automated, self-healing API key management architecture for zero-downtime credential rotation.',
    tag: 'Python · Vault',
    href: 'https://github.com/ymosam18-cmd/self-healing-api-vault',
  },
  {
    idx: 'L2',
    title: 'portfolio-chatbot',
    desc: 'A conversational portfolio experience that helps visitors discover projects and capabilities.',
    tag: 'Python · AI',
    href: 'https://github.com/ymosam18-cmd/portfolio-chatbot',
  },
  {
    idx: 'L3',
    title: 'CNN-Convolutional-Neural-Network-for-Implied-Surface-Volatility-Mapping',
    desc: 'A research project mapping implied volatility surfaces with convolutional neural networks.',
    tag: 'Python · Research',
    href: 'https://github.com/ymosam18-cmd/CNN-Convolutional-Neural-Network-for-Implied-Surface-Volatility-Mapping',
  },
  {
    idx: 'L4',
    title: 'Knee-abnormality-detection',
    desc: 'A computer vision research project for detecting knee abnormalities from medical imagery.',
    tag: 'Python · Vision',
    href: 'https://github.com/ymosam18-cmd/Knee-abnormality-detection',
  },
];

// ---- helpers ----
function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

// ---- tiny primitives ----
function Meta({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] uppercase tracking-[0.25em] text-mute">{children}</span>
  );
}

function RowDivider() {
  return <div className="h-px w-full bg-line" />;
}

// ---- sections ----
function TopBar() {
  const now = useClock();
  const stamp = now.toISOString().replace('T', ' ').slice(0, 19);
  return (
    <div className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-mute">
        <span className="hidden sm:inline">EST. 2024 — TWO ENGINEERS</span>
        <span className="tabular-nums text-mute2">{stamp} UTC</span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-mute">
          <span className="inline-block h-1.5 w-1.5 animate-pulse bg-bright" />
          <span>Available for work —  2026</span>
        </div>

        <h1 className="mt-10 max-w-4xl text-3xl font-semibold leading-[1.15] tracking-tightest text-bright sm:text-4xl md:text-5xl">
          We Build High-Performance Websites &amp; Smart AI Automation.
        </h1>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-mute2 md:text-[15px]">
          A two-person studio engineering fast, structured web platforms and the
          automation layer that runs behind them. No agencies, no hand-offs —
          the engineers who scope the work are the ones who ship it.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <a
            href="#audit"
            className="group inline-flex items-center gap-3 border border-line bg-bright px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-transparent hover:text-bright"
          >
            Get a Free Website Audit
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <span className="text-[11px] uppercase tracking-[0.25em] text-mute">
            ~48h turnaround · no commitment
          </span>
        </div>
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-baseline justify-between">
          <Meta>§ 01 — The Studio</Meta>
          <Meta>Two Engineers</Meta>
        </div>

        <div className="mt-8 grid grid-cols-1 border border-line md:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <div
              key={f.idx}
              className={`group relative p-8 transition-colors hover:bg-ink2 md:p-10 ${
                i === 0 ? 'md:border-r md:border-line' : ''
              } ${i === 0 ? 'border-b border-line md:border-b-0' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.3em] text-mute">
                  {f.idx}
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-mute opacity-0 transition-opacity group-hover:opacity-100">
                  ↗ profile
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-semibold tracking-tightest text-bright">
                {f.name}
              </h3>
              <p className="mt-2 text-[13px] uppercase tracking-[0.18em] text-mute2">
                {f.role}
              </p>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-mute2">
                {f.bio}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {f.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-line px-2.5 py-1 text-[11px] uppercase tracking-[0.15em] text-mute"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {f.socials.length > 0 && (
                <div className="mt-8 flex gap-6 border-t border-line pt-5">
                  {f.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] uppercase tracking-[0.2em] text-mute transition-colors hover:text-bright"
                    >
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-baseline justify-between">
          <Meta>§ 02 — Client Success Stories</Meta>
          <Meta>{PROJECTS.length} shipped</Meta>
        </div>

        <div className="mt-8 border border-line">
          <div className="hidden grid-cols-12 border-b border-line px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-mute sm:grid">
            <span className="col-span-1">#</span>
            <span className="col-span-7">Project</span>
            <span className="col-span-2">Type</span>
            <span className="col-span-2 text-right">Link</span>
          </div>

          {PROJECTS.map((p, i) => (
            <div key={p.idx}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-12 items-center px-6 py-5 transition-colors hover:bg-ink2"
              >
                <span className="col-span-2 text-[12px] text-mute sm:col-span-1">
                  {p.idx}
                </span>
                <span className="col-span-10 text-[15px] font-medium tracking-tight text-mute2 transition-colors group-hover:text-bright sm:col-span-7 sm:text-base">
                  {p.title}
                </span>
                <span className="col-span-7 mt-2 text-[11px] uppercase tracking-[0.2em] text-mute sm:col-span-2 sm:mt-0">
                  {p.tag}
                </span>
                <span className="col-span-5 mt-2 flex items-center justify-end gap-2 text-[12px] uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-bright sm:col-span-2 sm:mt-0">
                  Live Site
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
              {i < PROJECTS.length - 1 && <RowDivider />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Labs() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-baseline justify-between">
          <Meta>§ 03 — Our Concept Labs</Meta>
          <Meta>Experiments</Meta>
        </div>

        <div className="mt-8 grid grid-cols-1 border border-dashed border-line sm:grid-cols-2">
          {LABS.map((l, i) => (
            <a
              key={l.idx}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative block p-8 transition-colors hover:bg-ink2 md:p-10 ${
                i < LABS.length - 2 ? 'border-b border-dashed border-line' : ''
              } ${i % 2 === 0 ? 'border-r border-dashed border-line' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.3em] text-mute">
                  {l.idx}
                </span>
                <span className="border border-line px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-mute">
                  {l.tag}
                </span>
              </div>

              <h3 className="mt-8 text-lg font-semibold tracking-tight text-mute2 transition-colors group-hover:text-bright">
                {l.title}
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
                {l.desc}
              </p>

              <span className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-mute transition-colors group-hover:text-bright">
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

type OpService = { label: string; lines: string[] };
type OpCase = {
  idx: string;
  title: string;
  tag: string;
  audience: string;
  leak: string;
  impact: string;
  services: OpService[];
  deliverables: { label: string; value: string }[];
  ctaLabel: string;
  ctaMessage: string;
};

const OP_CASES: OpCase[] = [
  {
    idx: 'Case 001',
    title: 'Real Estate Workflow Integrity Audit',
    tag: 'Field Operations',
    audience: 'Principal Brokers, Agency Directors & Property Developers',
    leak: 'Field agents forging site visits, faking attendance logs, and manipulating client no-show reports.',
    impact: 'Bleeding ad budgets on Meta and Google while losing premium commissions.',
    services: [
      {
        label: 'Vulnerability Mapping',
        lines: ['We audit your current mobile reporting structures to identify tracking blindspots.'],
      },
      {
        label: 'Anti-Forgery Systems',
        lines: [
          'Custom engineering of an internal tracking module requiring strict 50m GPS geofencing and live-camera selfie verification, restricting camera roll uploads.',
        ],
      },
      {
        label: 'Transparency Controls',
        lines: ['A centralized dashboard for management to verify agent positions, live map markers, and timelines.'],
      },
    ],
    deliverables: [
      { label: 'Discovery Call', value: '15-Minute Operational Review' },
      { label: 'Turnaround Time', value: 'Custom deployment ready in 7 Days' },
      { label: 'Engagement Investment', value: '₹10,000 based on system scale' },
    ],
    ctaLabel: 'Book a 15-Min System Consultation',
    ctaMessage: 'I would like to book a 15-Min System Consultation for a Real Estate Workflow Integrity Audit.',
  },
  {
    idx: 'Case 002',
    title: 'Food & Beverage (Cafe & Restaurant) Growth Architecture',
    tag: 'F&B Operations',
    audience: 'Cafe Founders, Restaurant Chains & Cloud Kitchen Owners',
    leak: 'High rent traps due to unverified footfall, heavy aggregator commissions, and zero data capture for walk-in dine-in guests.',
    impact: 'Inflated fixed overheads and zero direct customer retention.',
    services: [
      {
        label: 'Service 01 — Property Scouting & Footfall Analytics',
        lines: [
          'The Architecture: Data-backed location analysis replacing traditional broker guesswork.',
          'Operational Engine: We map local demographic density, competitor proximity metrics, and live footfall patterns to source high-yield properties.',
          'Financial Guardrail: Ensuring the calculated base rent strictly remains within 12% to 15% of your realistically projected monthly revenue.',
        ],
      },
      {
        label: 'Service 02 — Automated Table-QR Loyalty & Broadcast Engine',
        lines: [
          'The Architecture: A frictionless, direct-to-consumer data-capture pipeline.',
          'Operational Engine: Custom lightweight loyalty systems that automatically capture and verify the guest\u2019s contact number the moment they scan the table QR.',
          'Broadcast Automation: Deploying automated WhatsApp pipelines to segment and re-engage past customers with high-intent weekend offers with zero manual labor.',
        ],
      },
      {
        label: 'Service 03 — QR Digital Menu Platform',
        lines: [
          'The Problem: Restaurants and cafés reprint paper menus every time a price changes or a dish goes off the list. That costs money, and customers often see outdated prices.',
          'What We Build: A mobile-friendly digital menu that customers open by scanning a QR code at the table, plus a private dashboard where the owner manages everything without any technical help.',
          'Customer-Facing Menu: Category tabs and a search bar to find dishes quickly, dish cards with photo, short description and price, tap-to-open dish popup with a larger photo and full description, Veg / Non-Veg badges on every dish, branded header with the café’s logo, name and tagline, and a footer note that prices are indicative. No login or app download needed for customers.',
          'Owner Dashboard: Secure owner login (email and password), add / edit and organise dishes and categories with photos, prices and descriptions, branding settings for café name, tagline and logo, preview the public menu before changes go live, and a built-in QR code generator and print page designed so the printed QR stays the same even when the menu changes.',
          'Why It Works: Prices and dishes update in about a minute from a phone, one QR printed once with no reprinting, a photo-led menu that is quick to browse on a phone, and a clear separation between the public menu and the owner-only admin area.',
        ],
      },
    ],
    deliverables: [
      { label: 'Discovery Call', value: '15-Minute Location & Retention Review' },
      { label: 'Turnaround Time', value: '7 to 10 Working Days' },
      { label: 'Engagement Investment', value: '₹30,000 – ₹45,000 (based on system scale and site scope)' },
    ],
    ctaLabel: 'Schedule an F&B Operations Audit',
    ctaMessage: 'I would like to schedule an F&B Operations Audit via WhatsApp.',
  },
  {
    idx: 'Case 003',
    title: 'Banquet & Venue Lead Integrity Audit',
    tag: 'Venue Operations',
    audience: 'Banquet Owners, Venue Managers & Wedding Venue Operators',
    leak: 'Paid enquiries from WedMeGood, WeddingWire and Justdial sit unanswered for hours, while booking dates are tracked in paper registers and phone memory.',
    impact: 'Paid leads go cold before the first reply, and overlapping bookings lead to disputes, refunds and damaged reputation.',
    services: [
      {
        label: 'Service 01 — Response-Time Audit',
        lines: [
          'We send test enquiries through your live listings and time every reply. You get a clear report of how long leads wait and where they are being lost.',
        ],
      },
      {
        label: 'Service 02 — Booking Integrity Review',
        lines: [
          'We review how dates, holds and token payments are recorded, and find the gaps where a double booking can happen. You get a short fix list, ranked by risk.',
        ],
      },
      {
        label: 'Service 03 — Instant-Response & Booking Protection System',
        lines: [
          'We set up automatic WhatsApp replies to every new enquiry, with live availability checks and a calendar that blocks a date once a token is recorded. Your team stays in control; the system handles speed and safety.',
        ],
      },
    ],
    deliverables: [
      { label: 'Discovery Call', value: '15-Minute Lead & Booking Review' },
      { label: 'Turnaround Time', value: 'Custom deployment ready in 7 Days' },
      { label: 'Engagement Investment', value: '₹50,000 based on system scale' },
    ],
    ctaLabel: 'Book a Venue Lead Integrity Consultation',
    ctaMessage: 'I would like to book a Venue Lead Integrity Audit consultation via WhatsApp.',
  },
];

function OpsIntegrityLabs() {
  const whatsapp = 'https://wa.me/919306081945';

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-baseline justify-between">
          <Meta>§ 04 — OpsIntegrity Labs</Meta>
          <Meta>Technical Consultation &amp; Operations Audit</Meta>
        </div>

        <div className="mt-8 space-y-10">
          {OP_CASES.map((c) => (
            <div key={c.idx} className="border border-line">
              <div className="border-b border-line p-8 md:p-10">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.3em] text-mute">{c.idx}</span>
                    <h2 className="mt-5 max-w-3xl text-2xl font-semibold leading-tight tracking-tightest text-bright md:text-4xl">
                      {c.title}
                    </h2>
                  </div>
                  <span className="shrink-0 border border-line px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-mute">
                    {c.tag}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 border-b border-line md:grid-cols-3">
                <div className="border-b border-line p-8 md:border-b-0 md:border-r md:p-10">
                  <Meta>Target Audience</Meta>
                  <p className="mt-4 text-sm leading-relaxed text-mute2">{c.audience}</p>
                </div>
                <div className="border-b border-line p-8 md:border-b-0 md:border-r md:p-10">
                  <Meta>Operational Leak</Meta>
                  <p className="mt-4 text-sm leading-relaxed text-mute2">{c.leak}</p>
                </div>
                <div className="p-8 md:p-10">
                  <Meta>Financial Impact</Meta>
                  <p className="mt-4 text-sm leading-relaxed text-mute2">{c.impact}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="border-b border-line p-8 md:border-b-0 md:border-r md:p-10">
                  <Meta>The Consultation Framework</Meta>
                  <div className="mt-7 space-y-6">
                    {c.services.map((s) => (
                      <div key={s.label}>
                        <p className="text-[12px] uppercase tracking-[0.18em] text-bright">{s.label}</p>
                        <div className="mt-2 space-y-1.5">
                          {s.lines.map((line, i) => (
                            <p key={i} className="text-sm leading-relaxed text-mute2">{line}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 md:p-10">
                  <Meta>Project Deliverables &amp; Engagement</Meta>
                  <div className="mt-7 space-y-5">
                    {c.deliverables.map((d) => (
                      <div
                        key={d.label}
                        className="flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:justify-between sm:gap-6"
                      >
                        <span className="text-[12px] uppercase tracking-[0.16em] text-mute">{d.label}</span>
                        <span className="text-sm text-mute2 sm:text-right">{d.value}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`${whatsapp}?text=${encodeURIComponent(c.ctaMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-10 inline-flex items-center gap-3 border border-line bg-bright px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-transparent hover:text-bright"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {c.ctaLabel}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuditForm() {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [sent, setSent] = useState(false);

  const whatsapp = 'https://wa.me/919306081945';
  const buildLink = () => {
    const text = `New audit request —\nName: ${name || '—'}\nWebsite: ${url || '—'}`;
    return `${whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() && !url.trim()) return;
    window.open(buildLink(), '_blank', 'noopener,noreferrer');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="audit" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-baseline justify-between">
          <Meta>§ 05 — Request an Audit</Meta>
          <Meta>Free · 48h</Meta>
        </div>

        <div className="mt-8 grid grid-cols-1 border border-line lg:grid-cols-5">
          <div className="border-b border-line p-8 lg:col-span-2 lg:border-b-0 lg:border-r">
            <h3 className="text-2xl font-semibold leading-tight tracking-tightest text-bright md:text-3xl">
              Get a Free Website Audit
            </h3>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute2">
              We&apos;ll review performance, structure, and automation
              opportunities — then send back a short report with concrete
              next steps. No sales call.
            </p>
            <div className="mt-8 space-y-2 text-[12px] uppercase tracking-[0.2em] text-mute">
              <p>· Lighthouse + manual review</p>
              <p>· AI automation opportunities</p>
              <p>· Delivered via WhatsApp</p>
            </div>
          </div>

          <form onSubmit={submit} className="p-8 lg:col-span-3 lg:p-10">
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.25em] text-mute">
                Your Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="mt-3 w-full border-b border-line bg-transparent py-3 text-[15px] text-bright placeholder:text-mute/60 focus:border-bright focus:outline-none"
              />
            </label>

            <label className="mt-8 block">
              <span className="text-[11px] uppercase tracking-[0.25em] text-mute">
                Your Business Website Link
              </span>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yourcompany.com"
                className="mt-3 w-full border-b border-line bg-transparent py-3 text-[15px] text-bright placeholder:text-mute/60 focus:border-bright focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="group mt-10 inline-flex w-full items-center justify-center gap-3 border border-line bg-transparent px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-bright transition-colors hover:bg-bright hover:text-ink sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              {sent ? 'Opening WhatsApp…' : 'Send Audit Request via WhatsApp'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-mute transition-colors hover:text-bright"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-mute transition-colors hover:text-bright"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-[11px] uppercase tracking-[0.2em] text-mute sm:flex-row sm:justify-between">
          <span>© 2026 — ALL RIGHTS RESERVED</span>
          <span>BUILT BY TWO ENGINEERS · NO TEMPLATES</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-bright selection:bg-bright">
      <TopBar />
      <main>
        <Header />
        <Founders />
        <Projects />
        <Labs />
        <OpsIntegrityLabs />
        <AuditForm />
      </main>
      <Footer />
    </div>
  );
}
