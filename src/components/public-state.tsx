"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { IconX } from "@tabler/icons-react";

// Strip browser-extension injected attributes (e.g. Bitdefender bis_skin_checked)
// before React 19 hydrates the SSR tree.
function stripExtensionAttrs() {
  if (typeof document === "undefined") return;
  for (const el of document.querySelectorAll("[bis_skin_checked], [bis_register]")) {
    el.removeAttribute("bis_skin_checked");
    el.removeAttribute("bis_register");
  }
}

if (typeof document !== "undefined") {
  stripExtensionAttrs();
  window.addEventListener("DOMContentLoaded", stripExtensionAttrs);
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.target instanceof Element) {
        m.target.removeAttribute("bis_skin_checked");
        m.target.removeAttribute("bis_register");
      }
    }
  });
  observer.observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: ["bis_skin_checked", "bis_register"],
  });
  window.setTimeout(() => observer.disconnect(), 5000);
}

export type CurrencyCode = "INR" | "USD" | "AED" | "GBP" | "EUR";
export type LanguageCode = "EN" | "AR" | "FR" | "RU" | "SW";

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; label: string; perInr: number; perUsd: number }> = {
  INR: { symbol: "₹", label: "INR (₹)", perInr: 1, perUsd: 84 },
  USD: { symbol: "$", label: "USD ($)", perInr: 1 / 84, perUsd: 1 },
  AED: { symbol: "AED ", label: "AED", perInr: 3.67 / 84, perUsd: 3.67 },
  GBP: { symbol: "£", label: "GBP (£)", perInr: 0.79 / 84, perUsd: 0.79 },
  EUR: { symbol: "€", label: "EUR (€)", perInr: 0.92 / 84, perUsd: 0.92 },
};

export interface ServiceDetail {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  benefit: string;
}

export interface ProcessDetail {
  step: string;
  title: string;
  description: string;
  commitment: string;
}

export interface HospitalityDetail {
  id: string;
  title: string;
  description: string;
  bullets: string[];
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: "coordinator",
    eyebrow: "AAROGYAELITE · CONCIERGE SERVICES",
    title: "1-on-1 Patient Coordinator",
    description:
      "Assigned prior to your arrival. Handles medical docket collation, schedules specialist appointments, and assists you in your native language.",
    benefit: "Personal Single Point of Contact",
  },
  {
    id: "multilingual",
    eyebrow: "AAROGYAELITE · CONCIERGE SERVICES",
    title: "Multi-Lingual 24/7 Support",
    description:
      "Native medical translators in Arabic, Russian, French, and English present inside consultations to eliminate terminology misunderstandings.",
    benefit: "Fluency in Clinical Nuances",
  },
  {
    id: "casemanager",
    eyebrow: "AAROGYAELITE · CONCIERGE SERVICES",
    title: "Lifetime Medical Case Manager",
    description:
      "Your comprehensive digital health record is maintained perpetually. Easy follow-up teleconsultations with your operating surgeon whenever needed.",
    benefit: "Continuous Global Continuity",
  },
  {
    id: "liaison",
    eyebrow: "AAROGYAELITE · CONCIERGE SERVICES",
    title: "Priority Hospital Liaison",
    description:
      "Zero queuing and immediate admission protocols. Private suites booked directly with department chairs and renowned Chief Surgeons.",
    benefit: "Express Registration Pathway",
  },
  {
    id: "warranty",
    eyebrow: "AAROGYAELITE · CONCIERGE SERVICES",
    title: "Travel & Clinical Warranty",
    description:
      "Comprehensive medical travel insurance packages, emergency repatriation covers, and guaranteed institutional second evaluations.",
    benefit: "Total Peace of Mind",
  },
];

export const PROCESS_DETAILS: ProcessDetail[] = [
  {
    step: "01",
    title: "Digital Dossier & Pre-Travel Review",
    description:
      "Upload MRI, CT, and histology reports to our encrypted HIPAA vault. A multi-specialty tumor board or surgical chair provides a detailed review within 24 hours.",
    commitment: "Turnaround: 24 Hours Max",
  },
  {
    step: "02",
    title: "Multi-Option Itinerary & Cost Guarantee",
    description:
      "Receive comparative quotes from premier facilities (Apollo, Medanta, Fortis, Max) with zero hidden fees, estimated length of stay, and complete surgeon resumes.",
    commitment: "100% Price Transparency",
  },
  {
    step: "03",
    title: "Department Head Tele-Consultation",
    description:
      "Live encrypted HD video call with the operating chief surgeon prior to flight commitment. A medical language interpreter is joined in the conference.",
    commitment: "Interpreter Included",
  },
  {
    step: "04",
    title: "Fast-Track Medical Visa (M-Visa)",
    description:
      "Hospital Visa Invitation Letters dispatched within 48 hours for patient and up to two attendants. Immediate coordination with local Indian consulates.",
    commitment: "Dispatched < 48 Hours",
  },
  {
    step: "05",
    title: "VIP Tarmac & Chauffeur Reception",
    description:
      "Meet & greet with welcome kit including SIM, brochures and expected itinerary inside the airport. Expedited private immigration lanes, and luxury vehicular transfer straight to your hospital suite.",
    commitment: "Direct Airport-To-Bed Flow",
  },
  {
    step: "06",
    title: "In-Hospital Chaperone & Attendant Care",
    description:
      "A native-speaking clinical liaison stands beside you for doctor rounds. Halal, Kosher, or custom diets arranged alongside 5G SIM cards and local forex.",
    commitment: "Custom Dietary Alignment",
  },
  {
    step: "07",
    title: "Post-Op Luxury Recuperation",
    description:
      "Seamless transition to 5-star partner hotel villas or holistic wellness retreats. 24/7 visiting nurse checkups, physiotherapy, and discreet dietary care.",
    commitment: "Sanitized Private Sanctuary",
  },
  {
    step: "08",
    title: "Global Aftercare & Tele-Monitoring",
    description:
      "Discharge summaries fully translated into your home tongue. International medicine fulfillment and scheduled 3, 6, and 12-month follow-up surgeon video consults.",
    commitment: "Lifelong Concierge File",
  },
];

export const HOSPITALITY_DETAILS: HospitalityDetail[] = [
  {
    id: "visa",
    title: "Medical Visa Concierge",
    description:
      "Direct coordination for expedited Indian e-Medical Visas. We provide stamped institutional invitation letters and coordinate visa extensions should recovery require extended stays.",
    bullets: [
      "Triple-entry M-Visa facilitation",
      "Medical Attendant Visas (up to 2 attendants)",
      "Local FRRO registration assistance in India",
    ],
  },
  {
    id: "flight",
    title: "Flight & Air Evacuation",
    description:
      "From commercial business class bookings with pre-arranged wheelchair clearance to private charter air ambulances equipped with onboard critical-care doctors for urgent transfers.",
    bullets: [
      "Commercial stretcher clearance (Emirates, Qatar, Saudia)",
      "Dedicated Learjet ICU air ambulance fleet",
      "Continuous oxygen therapy en-route",
    ],
  },
  {
    id: "stays",
    title: "Curated Sanctuary Stays",
    description:
      "Partner network of 5-star properties and medically sanitized serviced apartments with private kitchens, located within 10 minutes of primary clinical centers in Delhi NCR, Mumbai, and Chennai.",
    bullets: [
      "Deep sanitized post-operative standards",
      "Fully equipped self-cooking private pantries",
      "24/7 Security and discrete concierge",
    ],
  },
  {
    id: "cultural",
    title: "Cultural Comfort & Dietary Precision",
    description:
      "Halal-certified catering, continental menus, and Kosher dining options. Dedicated multi-faith prayer rooms and discreet arrangements for religious observances throughout your hospital and hotel residency.",
    bullets: [
      "Halal Certified Dining",
      "Arabic / Russian TV Channels",
      "Qibla Direction Markers",
    ],
  },
  {
    id: "logistics",
    title: "Seamless Logistics & Currency Exchange",
    description:
      "Complimentary local high-speed 5G eSIM or physical SIM cards pre-loaded on touchdown. In-hospital institutional foreign exchange support without hidden markups.",
    bullets: [
      "Complimentary 5G SIM",
      "Private Chauffeur On-Call",
      "Institutional Forex Rates",
    ],
  },
];

export type PublicDrawer =
  | { type: "service"; id: string }
  | { type: "process"; step: string }
  | { type: "hospitality"; id: string }
  | { type: "receipt"; invoiceNo: string; amountInr: number }
  | { type: "story"; title: string; patient: string; meta: string; body: string }
  | { type: "insight"; title: string; tag: string; readTime: string; body: string[] }
  | null;

interface PublicStateContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  language: LanguageCode;
  setLanguage: (l: LanguageCode) => void;
  formatFromInr: (inr: number) => string;
  formatUsdRange: (minUsd: number, maxUsd: number) => string;
  drawer: PublicDrawer;
  setDrawer: (d: PublicDrawer) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
}

const PublicStateContext = createContext<PublicStateContextValue | null>(null);

export function PublicStateProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [language, setLanguage] = useState<LanguageCode>("EN");
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [drawer, setDrawer] = useState<PublicDrawer>(null);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawer(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    try {
      const savedCurrency = window.localStorage.getItem("aarogyaelite.currency") as CurrencyCode | null;
      const savedLanguage = window.localStorage.getItem("aarogyaelite.language") as LanguageCode | null;
      if (savedCurrency && savedCurrency in CURRENCY_RATES) setCurrency(savedCurrency);
      if (savedLanguage && ["EN", "AR", "FR", "RU", "SW"].includes(savedLanguage)) setLanguage(savedLanguage);
    } catch {
      // Local preferences are optional; browsing remains available when storage is blocked.
    } finally {
      setPreferencesReady(true);
    }
  }, []);

  useEffect(() => {
    if (!preferencesReady) return;
    const locale: Record<LanguageCode, string> = { EN: "en", AR: "ar", FR: "fr", RU: "ru", SW: "sw" };
    document.documentElement.lang = locale[language];
    try {
      window.localStorage.setItem("aarogyaelite.currency", currency);
      window.localStorage.setItem("aarogyaelite.language", language);
    } catch {
      // No action needed when browser storage is unavailable.
    }
  }, [currency, language, preferencesReady]);

  function formatFromInr(inr: number) {
    const cfg = CURRENCY_RATES[currency];
    const val = Math.round(inr * cfg.perInr);
    return `${currency} ${val.toLocaleString("en-US")}`;
  }

  function formatUsdRange(minUsd: number, maxUsd: number) {
    const cfg = CURRENCY_RATES[currency];
    const a = Math.round(minUsd * cfg.perUsd).toLocaleString("en-US");
    const b = Math.round(maxUsd * cfg.perUsd).toLocaleString("en-US");
    return `${cfg.symbol}${a} – ${cfg.symbol}${b}`;
  }

  return (
    <PublicStateContext.Provider
      value={{
        currency,
        setCurrency,
        language,
        setLanguage,
        formatFromInr,
        formatUsdRange,
        drawer,
        setDrawer,
        chatOpen,
        setChatOpen,
      }}
    >
      {children}
      <PublicDrawerHost />
    </PublicStateContext.Provider>
  );
}

export function usePublicState() {
  const ctx = useContext(PublicStateContext);
  if (!ctx) throw new Error("usePublicState must be used inside PublicStateProvider");
  return ctx;
}

function PublicDrawerHost() {
  const { drawer, setDrawer, formatFromInr } = usePublicState();
  if (!drawer) return null;

  const service = drawer.type === "service" ? SERVICE_DETAILS.find((s) => s.id === drawer.id) : null;
  const process = drawer.type === "process" ? PROCESS_DETAILS.find((p) => p.step === drawer.step) : null;
  const hospitality = drawer.type === "hospitality" ? HOSPITALITY_DETAILS.find((h) => h.id === drawer.id) : null;

  return (
    <div
      className="figma-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={() => setDrawer(null)}
    >
      <div className="figma-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="figma-modal-x"
          aria-label="Close modal"
          onClick={() => setDrawer(null)}
        >
          <IconX size={18} />
        </button>

        {service && (
          <>
            <span className="drawer-eyebrow">{service.eyebrow}</span>
            <h2>{service.title}</h2>
            <p className="drawer-body">{service.description}</p>
            <p className="drawer-benefit">{service.benefit}</p>
            <button type="button" className="drawer-close-btn" onClick={() => setDrawer(null)}>
              Close
            </button>
          </>
        )}

        {process && (
          <>
            <span className="drawer-eyebrow">PATIENT PROTOCOL · STAGE {process.step} OF 08</span>
            <h2>{process.title}</h2>
            <p className="drawer-body">{process.description}</p>
            <p className="drawer-benefit">{process.commitment}</p>
            <button type="button" className="drawer-close-btn" onClick={() => setDrawer(null)}>
              Close
            </button>
          </>
        )}

        {hospitality && (
          <>
            <span className="drawer-eyebrow">AAROGYAELITE · TRAVEL &amp; HOSPITALITY</span>
            <h2>{hospitality.title}</h2>
            <p className="drawer-body">{hospitality.description}</p>
            <ul className="drawer-bullets">
              {hospitality.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
            <button type="button" className="drawer-close-btn" onClick={() => setDrawer(null)}>
              Close
            </button>
          </>
        )}

        {drawer.type === "receipt" && (
          <>
            <h2 style={{ fontSize: 24 }}>Receipt preview · demo</h2>
            <div className="receipt-lines">
              <div><span>Invoice</span><strong>{drawer.invoiceNo}</strong></div>
              <div><span>Payment reference</span><strong>PAY-DEMO-001</strong></div>
              <div><span>Care coordination service</span><strong>{formatFromInr(drawer.amountInr - 500)}</strong></div>
              <div><span>Applicable taxes · sample</span><strong>{formatFromInr(500)}</strong></div>
              <div className="receipt-total"><span>Total</span><strong>{formatFromInr(drawer.amountInr)}</strong></div>
            </div>
            <p className="drawer-note">
              Illustrative receipt. No transaction has taken place. A production receipt would be supplied after confirmed payment.
            </p>
            <button type="button" className="text-link" style={{ border: 0, background: "transparent", padding: 0 }} onClick={() => setDrawer(null)}>
              Close receipt preview →
            </button>
          </>
        )}

        {drawer.type === "story" && (
          <>
            <span className="drawer-eyebrow">PATIENT PERSPECTIVE · CONSENT VERIFIED SAMPLE</span>
            <h2>{drawer.title}</h2>
            <p className="drawer-body">{drawer.body}</p>
            <p className="drawer-benefit">{drawer.patient} · {drawer.meta}</p>
            <p className="drawer-note">
              Sample patient perspective shown for design preview. Individual experiences vary and do not predict clinical outcomes.
            </p>
            <button type="button" className="drawer-close-btn" onClick={() => setDrawer(null)}>
              Close
            </button>
          </>
        )}

        {drawer.type === "insight" && (
          <>
            <span className="drawer-eyebrow">{drawer.tag} · {drawer.readTime}</span>
            <h2>{drawer.title}</h2>
            {drawer.body.map((para) => (
              <p className="drawer-body" key={para}>{para}</p>
            ))}
            <p className="drawer-note">
              General educational context only, not medical advice or a diagnosis. Speak with your treating clinician for personal guidance.
            </p>
            <button type="button" className="drawer-close-btn" onClick={() => setDrawer(null)}>
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}
