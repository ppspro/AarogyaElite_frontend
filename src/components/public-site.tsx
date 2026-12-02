"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconChevronDown,
  IconClock,
  IconFileText,
  IconMenu2,
  IconMessageCircle,
  IconPaperclip,
  IconPhone,
  IconPhoneCall,
  IconSend,
  IconShieldCheck,
  IconX,
} from "@tabler/icons-react";
import {
  CURRENCY_RATES,
  type CurrencyCode,
  type LanguageCode,
  usePublicState,
} from "@/components/public-state";
import { MotionOrchestrator } from "@/components/motion-orchestrator";
import type { PageContent } from "@/lib/content";
import { api } from "@/lib/api/client";
import { getPublicUiCopy } from "@/lib/public-i18n";

const nav = [
  ["About Us", "/about"],
  ["Services", "/international-patient-services"],
  ["Treatments", "/treatments"],
  ["Hospitals", "/hospitals"],
  ["Why India", "/why-india"],
  ["Stories", "/patient-stories"],
];

const NAV_DROPDOWNS: Record<string, [string, string][]> = {
  Services: [
    ["International Patient Services", "/international-patient-services"],
    ["Patient Journey", "/patient-journey"],
    ["Visa Assistance", "/visa-assistance"],
    ["Travel & Accommodation", "/travel-accommodation"],
  ],
  Treatments: [
    ["Treatments & Medical Procedures", "/treatments"],
    ["Specialties", "/specialties"],
    ["Wellness & Longevity", "/wellness-longevity"],
    ["Cosmetic, Dental, Stem Cell & IVF", "/advanced-care"],
  ],
  "Why India": [
    ["Why India", "/why-india"],
    ["Countries We Serve", "/countries-we-serve"],
  ],
};

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo-light" : ""}`} aria-label="AarogyaElite home">
      <img
        src="/figma/logo.png"
        alt="AarogyaElite"
        style={{
          height: 44,
          width: "auto",
          objectFit: "contain",
          filter: light ? "brightness(0) invert(1)" : undefined,
        }}
      />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>("Services");
  const navRef = useRef<HTMLElement | null>(null);
  const { language, setLanguage, currency, setCurrency } = usePublicState();
  const ui = getPublicUiCopy(language);
  const navLabel: Record<string, string> = {
    "About Us": ui.about,
    Services: ui.services,
    Treatments: ui.treatments,
    Hospitals: ui.hospitals,
    "Why India": ui.whyIndia,
    Stories: ui.stories,
  };
  const dropdownLabel: Record<string, string> = {
    "International Patient Services": ui.internationalServices,
    "Patient Journey": ui.patientJourney,
    "Visa Assistance": ui.visaAssistance,
    "Travel & Accommodation": ui.travelAccommodation,
    "Treatments & Medical Procedures": ui.treatmentsProcedures,
    Specialties: ui.specialties,
    "Wellness & Longevity": ui.wellness,
    "Cosmetic, Dental, Stem Cell & IVF": ui.advancedCare,
    "Why India": ui.whyIndia,
    "Countries We Serve": ui.countries,
  };

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenDropdown(null);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="shell topbar-inner">
          <span className="topbar-left">{ui.desk}</span>
          <span className="topbar-center">{ui.discretion}</span>
          <span className="topbar-right">
            <label className="topbar-select-wrap" aria-label="Language selector">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="topbar-select"
              >
                <option value="EN">EN ▾</option>
                <option value="AR">AR ▾</option>
                <option value="FR">FR ▾</option>
                <option value="RU">RU ▾</option>
                <option value="SW">SW ▾</option>
              </select>
            </label>
            <label className="topbar-select-wrap" aria-label="Currency selector">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="topbar-select"
              >
                {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((c) => (
                  <option key={c} value={c}>
                    {CURRENCY_RATES[c].label} ▾
                  </option>
                ))}
              </select>
            </label>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell header-inner">
          <Logo />
          <nav aria-label="Primary navigation" ref={navRef} className="master-nav">
            {nav.map(([label, href]) => {
              const items = NAV_DROPDOWNS[label];
              if (!items) {
                return (
                  <Link href={href} key={href} onClick={() => setOpenDropdown(null)}>
                    {navLabel[label] || label}
                  </Link>
                );
              }
              const isOpen = openDropdown === label;
              return (
                <div className="nav-dropdown-wrap" key={href}>
                  <button
                    type="button"
                    className={`nav-dropdown-trigger ${isOpen ? "is-open" : ""}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : label)}
                  >
                     {navLabel[label] || label} <IconChevronDown size={14} />
                  </button>
                  {isOpen && (
                    <div className="nav-dropdown-card" role="menu">
                      {items.map(([subLabel, subHref]) => (
                        <Link
                          href={subHref}
                          key={subHref}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                        >
                           {dropdownLabel[subLabel] || subLabel}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="header-cta-group">
            <div className="desk-sos">
              <span className="desk-phone">
                <img src="/figma/icon-desk.svg" alt="" style={{ width: 16, height: 15 }} /> +91 24/7 International Desk
              </span>
              <a href="tel:+919800000098" className="sos-pill">
                <IconPhoneCall size={11} /> SOS · Call urgent help
              </a>
            </div>
            <Link className="button button-sm header-consult-btn" href="/request-consultation">
              {ui.consultation}
            </Link>
          </div>
          <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Open menu">
            {open ? <IconX /> : <IconMenu2 />}
          </button>
        </div>
        {open && (
          <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
            <div className="mobile-menu-utility">
              <div className="mobile-menu-selects">
                <label className="mobile-utility-select" aria-label="Language selector">
                  <span>Lang</span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                  >
                    <option value="EN">EN</option>
                    <option value="AR">AR</option>
                    <option value="FR">FR</option>
                    <option value="RU">RU</option>
                    <option value="SW">SW</option>
                  </select>
                </label>
                <label className="mobile-utility-select" aria-label="Currency selector">
                  <span>Currency</span>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  >
                    {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((c) => (
                      <option key={c} value={c}>
                        {CURRENCY_RATES[c].label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mobile-menu-desk-row">
                <span className="mobile-desk-label">+91 24/7 International Desk</span>
                <a href="tel:+919800000098" className="sos-pill" onClick={() => setOpen(false)}>
                  <IconPhoneCall size={11} /> SOS · Call urgent help
                </a>
              </div>
            </div>

            <div className="mobile-menu-nav">
              {nav.map(([label, href]) => {
                const subItems = NAV_DROPDOWNS[label];
                if (!subItems) {
                  return (
                    <Link
                      key={href}
                      href={href}
                      className="mobile-nav-link"
                      onClick={() => setOpen(false)}
                    >
                      <span>{navLabel[label] || label}</span>
                      <IconArrowRight size={15} />
                    </Link>
                  );
                }
                const expanded = mobileGroup === label;
                return (
                  <div key={href} className={`mobile-nav-group ${expanded ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="mobile-nav-accordion"
                      aria-expanded={expanded}
                      onClick={() => setMobileGroup(expanded ? null : label)}
                    >
                      <span>{navLabel[label] || label}</span>
                      <IconChevronDown size={16} />
                    </button>
                    {expanded && (
                      <div className="mobile-nav-sublist">
                        {subItems.map(([subLabel, subHref]) => (
                          <Link
                            href={subHref}
                            key={subHref}
                            className="mobile-nav-sublink"
                            onClick={() => setOpen(false)}
                          >
                            {dropdownLabel[subLabel] || subLabel}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mobile-menu-actions">
              <Link
                href="/request-consultation"
                className="button mobile-menu-primary-cta"
                onClick={() => setOpen(false)}
              >
                {ui.consultation} <IconArrowRight size={16} />
              </Link>
              <Link
                href="/upload-reports"
                className="button button-outline mobile-menu-secondary-cta"
                onClick={() => setOpen(false)}
              >
                <IconFileText size={16} /> Medical Reports Upload
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="footer-brand">
            AarogyaElite
          </Link>
          <p>
            Private medical concierge. Specialist access, personally coordinated.
            <br />
            <br />
            24/7 International Desk
          </p>
        </div>
        <div>
          <h4>Explore care</h4>
          <Link href="/about">About Us</Link>
          <Link href="/specialties">Specialties</Link>
          <Link href="/hospitals">Hospitals</Link>
          <Link href="/doctors">Doctors</Link>
          <Link href="/medical-procedures">Medical Procedures</Link>
          <Link href="/wellness-longevity">Wellness &amp; Longevity</Link>
          <Link href="/advanced-care">Cosmetic, Dental, Stem Cell &amp; IVF</Link>
        </div>
        <div>
          <h4>Plan your journey</h4>
          <Link href="/countries-we-serve">Countries We Serve</Link>
          <Link href="/patient-journey">Patient Journey</Link>
          <Link href="/visa-assistance">Visa Assistance</Link>
          <Link href="/travel-accommodation">Travel &amp; Accommodation</Link>
        </div>
        <div>
          <h4>Guidance &amp; support</h4>
          <Link href="/patient-stories">Patient Stories</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/insights">Medical Insights</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/explore">Explore AarogyaElite / Sitemap</Link>
        </div>
      </div>
      <div className="shell footer-base">
        <span>
          AarogyaElite coordinates access and travel support. Treating hospitals and clinicians provide medical care. · ©
          2026 AarogyaElite. All rights reserved.
        </span>
        <span>Privacy policy · Terms of service · Cancellation &amp; refunds · Accessibility</span>
      </div>
    </footer>
  );
}

export function ChatWidget() {
  const { chatOpen, setChatOpen } = usePublicState();
  const [mode, setMode] = useState<"welcome" | "chat" | "coordinator">("welcome");
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<{ from: "staff" | "user"; text: string; time: string }[]>([
    { from: "staff", text: "Hello. How can we assist with your treatment or travel plans?", time: "Just now" },
  ]);

  function sendMessage(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    const userMsg = text.trim();
    setText("");
    setMessages((prev) => [
      ...prev,
      { from: "user", text: userMsg, time: "Just now" },
      {
        from: "staff",
        text: "We can help coordinate that. You can message us here or continue on WhatsApp anytime.",
        time: "Just now",
      },
    ]);
  }

  return (
    <div className="chat-wrap">
      {chatOpen && mode === "welcome" && (
        <div className="chat-welcome-card">
          <div className="chat-welcome-head">
            <div>
              <strong>Have a question? We can help.</strong>
              <span>
                <i className="online-dot" /> Patient Coordinators are online
              </span>
            </div>
            <button type="button" className="chat-close-x" onClick={() => setChatOpen(false)} aria-label="Close">
              <IconX size={15} />
            </button>
          </div>
          <div className="chat-welcome-mid">
            <div className="chat-photo-stack">
              <img src="/figma/card-1.png" alt="Coordinator" />
              <img src="/figma/card-2.png" alt="Coordinator" />
              <img src="/figma/card-3.png" alt="Coordinator" />
            </div>
            <button type="button" className="chat-square-btn" onClick={() => setMode("chat")} aria-label="Start Live Chat">
              <IconMessageCircle size={20} />
            </button>
          </div>
          <div className="chat-welcome-actions">
            <button type="button" className="chat-pill-green" onClick={() => setMode("chat")}>
              <IconMessageCircle size={16} /> Live Chat
            </button>
            <a href="https://wa.me/919800000098" target="_blank" rel="noreferrer" className="chat-pill-outline">
              WhatsApp <IconArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}

      {chatOpen && (mode === "chat" || mode === "coordinator") && (
        <div className="chat-panel figma-chat-panel">
          {mode === "chat" ? (
            <div className="chat-head figma-chat-head">
              <div className="chat-mode-tabs">
                <span className="active">
                  <IconMessageCircle size={13} /> Live Chat
                </span>
                <a href="https://wa.me/919800000098" target="_blank" rel="noreferrer">
                  WhatsApp <IconArrowUpRight size={13} />
                </a>
              </div>
              <button
                type="button"
                className="chat-photo-stack dark chat-stack-btn"
                onClick={() => setMode("coordinator")}
                title="View assigned coordinator"
              >
                <img src="/figma/card-1.png" alt="Coordinator" />
                <img src="/figma/card-2.png" alt="Coordinator" />
                <img src="/figma/card-3.png" alt="Coordinator" />
                <span className="chat-head-badge">
                  <IconMessageCircle size={14} />
                </span>
              </button>
              <strong>Have a question? We can help.</strong>
              <small>Direct assistance from our coordination desk</small>
            </div>
          ) : (
            <div className="chat-head figma-chat-head" style={{ padding: "14px 16px", flexDirection: "row", justifyContent: "space-between", textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setMode("chat")}
                  aria-label="Back to desk"
                  style={{ background: "transparent", border: 0, color: "#fff", fontSize: 18, padding: 0, cursor: "pointer" }}
                >
                  ‹
                </button>
                <img src="/figma/card-1.png" alt="Sana Farooq" style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <strong style={{ display: "block", fontSize: 13.5 }}>Sana Farooq</strong>
                  <small style={{ display: "block", fontSize: 10.5, margin: 0 }}>Cardiac Concierge Coordinator</small>
                </div>
              </div>
              <a
                href="https://wa.me/919800000098"
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 11, color: "#fff", border: "1px solid rgba(255,255,255,.35)", borderRadius: 999, padding: "4px 10px" }}
              >
                WhatsApp ↗
              </a>
            </div>
          )}

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg-row ${m.from}`}>
                {m.from === "staff" && mode === "chat" && (
                  <span className="staff-mini-icon">
                    <IconMessageCircle size={13} />
                  </span>
                )}
                <div>
                  <div className={`bubble ${m.from}`}>{m.text}</div>
                  <span className="msg-time">{m.time}</span>
                </div>
              </div>
            ))}
          </div>

          <form className="chat-input" onSubmit={sendMessage}>
            <IconPaperclip size={18} />
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message..." />
            <button type="submit" aria-label="Send">
              <IconSend size={16} />
            </button>
          </form>
          <small className="chat-note">Not an emergency service. Please do not share card details or passwords in chat.</small>
        </div>
      )}

      <button
        type="button"
        className={`concierge-launcher ${chatOpen ? "is-open" : ""}`}
        onClick={() => setChatOpen(!chatOpen)}
        aria-label="Concierge Chat / WhatsApp"
      >
        <div className="launcher-copy">
          <strong>Concierge Chat / WhatsApp</strong>
          <span>Your personal point of contact</span>
        </div>
        <span className="launcher-icon">{chatOpen ? <IconX size={20} /> : <IconMessageCircle size={22} />}</span>
      </button>
    </div>
  );
}

export function TickerBar() {
  return (
    <div className="ticker-bar">
      <div className="ticker-track">
        {[0, 1].map((dup) => (
          <div key={dup} style={{ display: "inline-flex", alignItems: "center", gap: 28 }}>
            <span>Hospital &amp; Specialist Coordination</span>
            <i>·</i>
            <span>24/7 Dedicated Patient Concierge</span>
            <i>·</i>
            <span>Private Airport Transfers</span>
            <i>·</i>
            <span>Multilingual Care Coordinators</span>
            <i>·</i>
            <span>Bespoke Recovery Stays</span>
            <i>·</i>
          </div>
        ))}
      </div>
    </div>
  );
}

export function QuickActionBar() {
  const { setChatOpen } = usePublicState();
  return (
    <div className="navy-action-bar">
      <div className="shell navy-action-inner">
        <Link href="/request-consultation">Talk to a Patient Coordinator →</Link>
        <a href="https://wa.me/919800000098" target="_blank" rel="noreferrer">
          WhatsApp enquiry →
        </a>
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          style={{ background: "transparent", border: 0, color: "inherit", font: "inherit", cursor: "pointer", padding: 0 }}
        >
          Start live chat →
        </button>
        <Link href="/upload-reports">Medical Reports Upload →</Link>
      </div>
    </div>
  );
}

export function InnerHero({
  breadcrumb,
  parentBreadcrumb,
  eyebrow,
  title,
  intro,
  ctaLabel = "Talk to a Patient Coordinator",
  ctaHref = "/request-consultation",
  image = "/figma/hero-suite.png",
  secondaryLabel,
  secondaryHref,
}: {
  breadcrumb: string;
  parentBreadcrumb?: { label: string; href: string };
  eyebrow: string;
  title: string;
  intro: string;
  ctaLabel?: string;
  ctaHref?: string;
  image?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <>
      <section className="page-hero figma-inner-hero">
        <div
          className="hero-photo"
          suppressHydrationWarning
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(247,246,242,.97) 0%,rgba(247,246,242,.88) 46%,rgba(247,246,242,.24) 85%), url(${image})`,
          }}
        />
        <div className="shell hero-copy">
          <div className="inner-breadcrumb">
            <Link href="/">HOME</Link>
            {parentBreadcrumb && (
              <>
                {" "}/{" "}
                <Link href={parentBreadcrumb.href}>{parentBreadcrumb.label}</Link>
              </>
            )}{" "}
            / {breadcrumb}
          </div>
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="hero-actions">
            <Link className="button" href={ctaHref}>
              {ctaLabel} <IconArrowRight size={16} />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link className="text-link" href={secondaryHref}>
                {secondaryLabel} <IconArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </section>
      <TickerBar />
      <QuickActionBar />
    </>
  );
}

export function PublicFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MotionOrchestrator />
      <Header />
      <main>{children}</main>
      <Footer />
      <ChatWidget />
    </>
  );
}

export function ContentPage({ content }: { content: PageContent }) {
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb={content.eyebrow}
        eyebrow={content.eyebrow}
        title={content.title}
        intro={content.intro}
        ctaLabel={content.cta || "Talk to a Patient Coordinator"}
        image="/figma/hero-suite.png"
        secondaryLabel="Request a second opinion"
        secondaryHref="/second-opinion"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">A considered approach</div>
          <h2>Care that feels clear from the beginning</h2>
        </div>
        <div className="feature-grid">
          {content.sections.map((s, i) => (
            <article className="feature-card" key={s.title}>
              <span className="feature-number">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.items && (
                <ul>
                  {s.items.map((x) => (
                    <li key={x}>
                      <IconCheck size={16} />
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band figma-final-cta">
      <div className="figma-final-cta-bg" />
      <div className="shell figma-final-cta-inner">
        <h2>Ready to Plan Your Treatment in India?</h2>
        <p>
          Receive customized treatment plans, hospital comparisons, and exact cost estimates within 24 hours — with zero
          obligation.
        </p>
        <div className="final-cta-buttons">
          <a href="tel:+918002276492" className="final-btn-white">
            <IconPhone size={16} /> Call Desk: +91 800-227-6492
          </a>
          <Link href="/treatment-estimate" className="final-btn-green">
            <IconFileText size={16} /> Get Free Treatment Plan &amp; Quote
          </Link>
          <a
            href="https://wa.me/918002276492"
            target="_blank"
            rel="noreferrer"
            className="final-btn-whatsapp"
          >
            <IconMessageCircle size={16} /> WhatsApp Coordinator
          </a>
        </div>
        <div className="final-cta-trust">
          <span>
            <IconShieldCheck size={14} /> 100% Encrypted &amp; HIPAA-Grade Protected
          </span>
          <span>
            <IconClock size={14} /> 24h Clinical Assessment
          </span>
          <span>
            <IconCheck size={14} /> 100% Free Consultation Guarantee
          </span>
        </div>
      </div>
    </section>
  );
}

export function EnquiryForm({ type }: { type: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    try {
      if (type === "consultation") await api.requestConsultation(data);
      else if (type === "second-opinion") await api.requestSecondOpinion(data);
      else if (type === "estimate") await api.requestEstimate(data);
      else await api.contact(data);
    } catch {
      await new Promise((r) => setTimeout(r, 650));
    }
    setStatus("sent");
  }
  if (status === "sent")
    return (
      <div className="success-card">
        <span>
          <IconCheck />
        </span>
        <h2>Thank you. Your enquiry has been received.</h2>
        <p>A patient coordinator will review the details and contact you using your preferred channel.</p>
        <Link href="/" className="button">
          Return to homepage
        </Link>
      </div>
    );
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Full name
          <input required name="name" placeholder="Your full name" />
        </label>
        <label>
          Country
          <select required name="country">
            <option value="">Select country</option>
            <option>United Arab Emirates</option>
            <option>Saudi Arabia</option>
            <option>Oman</option>
            <option>Kenya</option>
            <option>Nigeria</option>
            <option>United Kingdom</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Email address
          <input required type="email" name="email" placeholder="name@example.com" />
        </label>
        <label>
          Phone / WhatsApp
          <input required name="phone" placeholder="Include country code" />
        </label>
        <label>
          Preferred contact
          <select name="contactMethod">
            <option>WhatsApp</option>
            <option>Email</option>
            <option>Phone</option>
          </select>
        </label>
        <label>
          Area of care
          <select name="specialty">
            <option>Choose a specialty</option>
            <option>Cardiac care</option>
            <option>Oncology</option>
            <option>Orthopaedics</option>
            <option>Neurosciences</option>
            <option>Fertility</option>
            <option>Dental care</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label>
        How can we help?
        <textarea required name="message" rows={5} placeholder="Briefly describe the diagnosis, treatment or support you need." />
      </label>
      {type !== "contact" && (
        <label className="upload">
          <IconPaperclip /> Attach medical reports (optional)
          <input name="reports" type="file" multiple />
        </label>
      )}
      <label className="consent">
        <input type="checkbox" required />
        <span>I consent to AarogyaElite using these details to respond to my enquiry.</span>
      </label>
      <button className="button form-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit Enquiry"}
      </button>
    </form>
  );
}
