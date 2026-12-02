"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  IconAdjustmentsHorizontal,
  IconArrowRight,
  IconAtom,
  IconBolt,
  IconBone,
  IconBrain,
  IconBuilding,
  IconCalendar,
  IconCheck,
  IconChevronDown,
  IconClipboardCheck,
  IconClock,
  IconCloudUpload,
  IconCoins,
  IconCpu,
  IconFileText,
  IconGlobe,
  IconHeartbeat,
  IconHomeHeart,
  IconLock,
  IconMapPin,
  IconMessageCircle,
  IconPhone,
  IconPlane,
  IconReceipt,
  IconSearch,
  IconShieldCheck,
  IconSparkles,
  IconStethoscope,
  IconUpload,
  IconVideo,
  IconWallet,
} from "@tabler/icons-react";
import { CtaBand, PublicFrame, TickerBar } from "@/components/public-site";
import { HOSPITALITY_DETAILS, PROCESS_DETAILS, usePublicState } from "@/components/public-state";
import { api } from "@/lib/api/client";

const REGIONAL_DESKS = [
  {
    flags: ["sa", "ae", "om"],
    cities: "RIYADH • DUBAI • MUSCAT",
    title: "Middle East & Gulf Desk",
    desc: "Fluent native Arabic coordinators. Full protocol handling for MOH, military medical attaches, and private royal family offices.",
    languages: "Languages: Arabic, English",
    icon: "globe",
  },
  {
    flags: ["uz", "kz", "ru"],
    cities: "TASHKENT • ALMATY • MOSCOW",
    title: "CIS & Russian Desk",
    desc: "Specialized in oncology second opinions, bone marrow transplants, and complex pediatric neurosurgery navigation.",
    languages: "Languages: Russian, Uzbek, Kazakh",
    icon: "globe",
  },
  {
    flags: ["ke", "ng", "ci"],
    cities: "NAIROBI • LAGOS • ABIDJAN",
    title: "African Continental Desk",
    desc: "Comprehensive consular medical approvals, NHIF/insurance liaison, and dedicated family apartment arrangements.",
    languages: "Languages: French, Swahili, English",
    icon: "plane",
  },
  {
    flags: ["gb", "us", "ca"],
    cities: "LONDON • NEW YORK • TORONTO",
    title: "UK, USA & Canada Desk",
    desc: "Fast-track joint replacement, elective cardiology, and luxury wellness without the 18-month NHS wait times.",
    languages: "Languages: English, Hindi, Punjabi",
    icon: "shield",
  },
];

const SERVICES_FAQS = [
  {
    q: "How does medical visa (M-Visa) processing work for India?",
    a: "Once your treatment plan is finalized, our Visa Concierge issues an official Hospital Invitation Letter within 24 hours. We assist with e-Medical Visa filing (valid up to 60–90 days, triple entry) or embassy M-Visa documentation for up to two accompanying family attendants.",
  },
  {
    q: "How quickly can my medical reports be reviewed by a specialist?",
    a: "Our clinical directorate and partner department chairs review uploaded MRI, CT, biopsy, and discharge summaries within 24 hours, returning a multi-hospital clinical opinion and itemized cost estimate.",
  },
  {
    q: "Are hospital payments made directly to the hospital or through AarogyaElite?",
    a: "Clinical surgical and hospital invoices are settled directly with the JCI/NABH-accredited hospital via wire transfer, card, or international insurance guarantee. AarogyaElite provides transparent coordination with zero hidden markups.",
  },
  {
    q: "What accommodation and dietary arrangements are provided for families?",
    a: "We arrange vetted 5-star recovery residences and serviced suites within 10 minutes of the hospital, alongside Halal, Kosher, Vegetarian, or clinician-prescribed post-operative meal plans.",
  },
];

export function InternationalPatientServicesPage() {
  const { setDrawer } = usePublicState();
  const [sent, setSent] = useState(false);
  const [dossierSent, setDossierSent] = useState(false);
  const [dossierFiles, setDossierFiles] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  async function submitVip(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      await api.requestConsultation(data);
    } catch {
      // fallback in frontend-only mode
    }
    setSent(true);
  }

  async function submitDossier(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      await api.requestConsultation({ ...data, source: "services-dossier-vault", files: dossierFiles });
    } catch {
      // fallback in frontend-only mode
    }
    setDossierSent(true);
  }

  return (
    <PublicFrame>
      <section className="ips-hero">
        <div className="shell ips-grid">
          <div>
            <div className="eyebrow">INTERNATIONAL PATIENT SERVICES</div>
            <h1>
              World-Class Care,
              <br />
              Boundless Comfort.
              <br />
              <em>
                Navigating Your Global
                <br />
                Health Journey Seamlessly.
              </em>
            </h1>
            <p>
              A personal concierge bridge connecting international patients from over 65 countries to India&apos;s
              foremost surgical specialists, with thoughtful hospitality from departure to full recovery.
            </p>
            <div className="ips-mini-grid">
              {[
                ["100% Free", "Initial Assessment"],
                ["24-Hour", "Medical Opinion"],
                ["Fast-Track", "M-Visa Invitation"],
                ["Native Chaperone", "Multi-Lingual Care"],
              ].map(([t, s]) => (
                <div className="ips-mini" key={t}>
                  <strong>{t}</strong>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="vip-card">
            <div className="vip-head">
              <div>
                <h2>Begin Medical Inquiry</h2>
                <small>Confidential 24-Hour Case Assessment</small>
              </div>
              <span className="vip-badge">VIP Intake</span>
            </div>

            {sent ? (
              <div style={{ padding: "24px 0", textAlign: "center" }}>
                <strong style={{ color: "var(--green)", display: "block", fontSize: 16, marginBottom: 8 }}>
                  Dossier Request Received
                </strong>
                <p style={{ fontSize: 13.5, color: "var(--muted)", margin: "0 0 16px" }}>
                  Your dedicated international patient coordinator will contact you shortly.
                </p>
                <button type="button" className="vip-submit" onClick={() => setSent(false)}>
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submitVip}>
                <label>
                  COUNTRY / REGION OF ORIGIN
                  <select name="country" defaultValue="Middle East (UAE, Saudi Arabia, Oman, Qatar)">
                    <option>Middle East (UAE, Saudi Arabia, Oman, Qatar)</option>
                    <option>East &amp; West Africa (Kenya, Nigeria, Ethiopia)</option>
                    <option>United Kingdom &amp; Europe</option>
                    <option>CIS Countries (Kazakhstan, Uzbekistan)</option>
                    <option>North America</option>
                  </select>
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <label>
                    LANGUAGE
                    <select name="language" defaultValue="English">
                      <option>English</option>
                      <option>Arabic</option>
                      <option>French</option>
                      <option>Russian</option>
                      <option>Swahili</option>
                    </select>
                  </label>
                  <label>
                    SPECIALTY
                    <select name="specialty" defaultValue="Cardiac Surgery">
                      <option>Cardiac Surgery</option>
                      <option>Oncology &amp; CyberKnife</option>
                      <option>Robotic Orthopaedics</option>
                      <option>Neuro &amp; Spine Surgery</option>
                      <option>Organ Transplants</option>
                    </select>
                  </label>
                </div>
                <label>
                  WHATSAPP / PHONE NUMBER
                  <input required name="phone" placeholder="+971 50 123 4567" />
                </label>
                <button type="submit" className="vip-submit">
                  Submit Medical Dossier for Review
                </button>
                <span className="vip-note">
                  <IconShieldCheck size={12} style={{ verticalAlign: "middle" }} /> HIPAA Encrypted · Zero Obligation ·
                  Immediate Confidentiality
                </span>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="ips-sanctuary-section">
        <div className="shell ips-sanctuary-grid">
          <article className="ips-sanctuary-photo" style={{ backgroundImage: "url('/figma/hero-suite.png')" }}>
            <div><span>PRIVATE PRESIDENTIAL SUITE</span><strong>Specialist hospital &amp; recovery sanctuary wings</strong><p>Private nursing, family accommodation and calm recovery space arranged around your care.</p></div>
          </article>
          <div className="ips-sanctuary-copy">
            <div className="eyebrow">THE AAROGYAELITE DISTINCTION</div>
            <h2>Clinical Rigor Meets Five-Star Sanctuary</h2>
            <p>We bring together specialist access, private accommodation and continuous coordination, so a medical visit remains personal and considered.</p>
            <div className="ips-benefit-grid"><div><strong>Deluxe Family Suites</strong><span>Private lounge, pantry and dedicated attendant coordination for accompanying family.</span></div><div><strong>In-Suite Step-Down Support</strong><span>Recovery planning and clinical updates coordinated with the treating team.</span></div></div>
            <div className="ips-check-row"><span><IconCheck size={17}/> Private recovery standards</span><span><IconCheck size={17}/> Direct visa facilitation desk</span></div>
          </div>
        </div>
      </section>

      <section className="ips-experience-section shell">
        <div className="center-heading"><div className="eyebrow">THE AAROGYAELITE EXPERIENCE</div><h2>Exceptional Care. An Elevated Experience.</h2></div>
        <div className="ips-experience-grid">
          {[
            ["/figma/card-1.png", "Luxury in Every Detail", "Recover in elegant private suites, with thoughtful comforts and refined hospitality for you and your family."],
            ["/figma/card-2.png", "Care, Shaped Around You", "A dedicated concierge tailors each detail to your preferences, from cultural comforts to personal support."],
            ["/figma/card-3.png", "Privacy, Without Compromise", "Discreet consultations and private spaces offer room to focus on what matters most."],
            ["/figma/card-4.png", "Exclusively Yours", "Private transfers, attentive hosts and seamless arrangements create an unhurried experience."],
          ].map(([image, title, description]) => <article className="ips-experience-card" key={title}><img src={image} alt=""/><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>

      <section className="section shell">
        <div className="center-heading" style={{ marginBottom: 42 }}>
          <div className="eyebrow">PATIENT JOURNEY</div>
          <h2>End-to-End Concierge &amp; Clinical Coordination</h2>
          <p>Every stage from initial dossier review to post-operative global aftercare is handled by one team.</p>
        </div>
        <div className="feature-grid">
          {PROCESS_DETAILS.map((p) => (
            <article className="feature-card" key={p.step}>
              <span className="feature-number">{p.step}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <button
                type="button"
                className="card-drawer-link green"
                style={{ marginTop: 12 }}
                onClick={() => setDrawer({ type: "process", step: p.step })}
              >
                Learn more →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* 1. Travel & Hospitality Concierge */}
      <section className="ips-hospitality-section">
        <div className="shell">
          <div className="ips-hosp-head">
            <div>
              <div className="eyebrow">TRAVEL &amp; HOSPITALITY</div>
              <h2>Travel &amp; Hospitality Concierge</h2>
            </div>
            <p>
              Our specialized international team manages every logistical, consular, and cultural detail, granting
              patients and their families unhurried peace of mind.
            </p>
          </div>
          <div className="ips-hosp-top">
            {HOSPITALITY_DETAILS.slice(0, 3).map((h, i) => (
              <article className="ips-hosp-card" key={h.id}>
                <span className="ips-hosp-icon">
                  {i === 0 ? <IconClipboardCheck size={20} /> : i === 1 ? <IconPlane size={20} /> : <IconBuilding size={20} />}
                </span>
                <h3>{h.title}</h3>
                <button
                  type="button"
                  className="ips-hosp-link"
                  onClick={() => setDrawer({ type: "hospitality", id: h.id })}
                >
                  Learn more
                </button>
              </article>
            ))}
          </div>
          <div className="ips-hosp-bottom">
            {HOSPITALITY_DETAILS.slice(3, 5).map((h, i) => (
              <article className="ips-hosp-wide" key={h.id}>
                <span className="ips-hosp-icon">
                  {i === 0 ? <IconHomeHeart size={20} /> : <IconCoins size={20} />}
                </span>
                <div>
                  <h3>{h.title}</h3>
                  <button
                    type="button"
                    className="ips-hosp-link"
                    onClick={() => setDrawer({ type: "hospitality", id: h.id })}
                  >
                    Learn more
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dedicated Regional Patient Desks */}
      <section className="ips-desks-section">
        <div className="ips-desks-bg" aria-hidden="true" />
        <div className="shell ips-desks-grid">
          <div className="ips-desks-intro">
            <div className="eyebrow">THE HUMAN CONNECTION</div>
            <h2>
              Dedicated Regional
              <br />
              Patient Desks
            </h2>
            <p>
              Healthcare decisions are deeply emotional. Our liaison directors are native speakers from your region who
              understand your medical nuances, cultural traditions, and family expectations.
            </p>
            <div className="ips-response-card">
              <span className="ips-hosp-icon">
                <IconBolt size={20} />
              </span>
              <div>
                <strong>Response Time Under 15 Minutes</strong>
                <span>24/7/365 continuous operation across all world time zones.</span>
              </div>
            </div>
          </div>

          <div className="ips-desks-cards">
            {REGIONAL_DESKS.map((desk) => (
              <article className="ips-desk-card" key={desk.title}>
                <div className="ips-desk-top">
                  <div>
                    <div className="ips-desk-flags" aria-hidden="true">
                      {desk.flags.map((code) => (
                        <span key={code} className={`regional-flag regional-flag-${code}`} />
                      ))}
                    </div>
                    <div className="ips-desk-cities">{desk.cities}</div>
                  </div>
                  <span className="ips-desk-badge" aria-hidden="true">
                    {desk.icon === "plane" ? (
                      <IconPlane size={16} />
                    ) : desk.icon === "shield" ? (
                      <IconShieldCheck size={16} />
                    ) : (
                      <IconGlobe size={16} />
                    )}
                  </span>
                </div>
                <h3>{desk.title}</h3>
                <p>{desk.desc}</p>
                <div className="ips-desk-foot">
                  <span>{desk.languages}</span>
                  <strong>Active Now</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Submit Your Medical Reports for Expert Review */}
      <section className="ips-vault-section">
        <div className="shell">
          <div className="ips-vault-head">
            <div className="eyebrow">CONFIDENTIAL MEDICAL REVIEW</div>
            <h2>Submit Your Medical Reports for Expert Review</h2>
            <p>
              Upload current diagnostic summaries, scans, or biopsy reports. Within 24 hours, our clinical directorate
              will prepare a tailored multi-hospital assessment.
            </p>
          </div>

          <div className="ips-vault-card">
            {dossierSent ? (
              <div className="success-card" style={{ border: 0, boxShadow: "none", padding: "24px 12px" }}>
                <span>✓</span>
                <h2>Confidential Dossier Received</h2>
                <p>
                  Our clinical directorate has logged your reports{dossierFiles ? ` (${dossierFiles})` : ""} and will
                  respond within 24 hours with a multi-hospital specialist assessment.
                </p>
                <button type="button" className="button" onClick={() => setDossierSent(false)}>
                  Submit Another Report
                </button>
              </div>
            ) : (
              <form className="ips-vault-form" onSubmit={submitDossier}>
                <div className="ips-vault-grid">
                  <label>
                    PATIENT FULL LEGAL NAME *
                    <input name="fullName" placeholder="e.g. Tariq Al-Mansoor" required />
                  </label>
                  <label>
                    EMAIL ADDRESS *
                    <input name="email" type="email" placeholder="patient@example.com" required />
                  </label>
                  <label>
                    WHATSAPP / PHONE WITH COUNTRY CODE *
                    <input name="phone" placeholder="+44 7911 123456" required />
                  </label>
                  <label>
                    TREATING SPECIALTY
                    <select name="specialty" defaultValue="Cardiology & Cardiac Surgery">
                      <option>Cardiology &amp; Cardiac Surgery</option>
                      <option>Oncology &amp; CyberKnife</option>
                      <option>Robotic Orthopedics</option>
                      <option>Neuro &amp; Spine Surgery</option>
                      <option>Organ Transplants</option>
                    </select>
                  </label>
                </div>

                <label>
                  SUMMARY OF CURRENT DIAGNOSIS &amp; SYMPTOMS
                  <textarea
                    name="notes"
                    rows={4}
                    placeholder="Please outline current symptoms, diagnosis from local physician, or specific surgical procedure advised..."
                  />
                </label>

                <div className="ips-vault-upload-wrap">
                  <span className="ips-vault-label">ATTACH DIAGNOSTIC REPORTS (PDF, DICOM, JPG, ZIP)</span>
                  <label className="ips-vault-dropzone">
                    <span className="ips-vault-cloud">
                      <IconCloudUpload size={22} />
                    </span>
                    <strong>
                      {dossierFiles ? `Selected: ${dossierFiles}` : "Click or Drag & Drop Diagnostic Files Here"}
                    </strong>
                    <small>Supports MRI Scans, CT, Biopsy Histology, or Discharge Summaries up to 50MB</small>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.zip,.dcm"
                      onChange={(e) => {
                        const list = Array.from(e.target.files ?? []).map((f) => f.name);
                        setDossierFiles(list.join(", "));
                      }}
                    />
                  </label>
                </div>

                <label className="ips-vault-consent">
                  <input type="checkbox" defaultChecked required />
                  <span>
                    I agree to encrypted storage of my health data compliant with Swiss and Indian Digital Personal Data
                    Protection standards.
                  </span>
                </label>

                <button type="submit" className="ips-vault-submit">
                  Submit Confidential Dossier to Medical Board <IconArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. Frequently Addressed Questions */}
      <section className="ips-faq-section">
        <div className="shell">
          <div className="ips-faq-head">
            <div className="eyebrow">ANSWERS &amp; CLARITY</div>
            <h2>Frequently Addressed Questions</h2>
            <p>Essential knowledge for traveling patients and their accompanying families.</p>
          </div>
          <div className="ips-faq-list">
            {SERVICES_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`ips-faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
                  <button
                    type="button"
                    className="ips-faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <IconChevronDown size={18} />
                  </button>
                  {isOpen && <p className="ips-faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </PublicFrame>
  );
}

const TREATMENT_DOMAINS = [
  "All",
  "Cardiac Sciences & TAVI",
  "Oncology & CyberKnife",
  "Robotic Orthopedics",
  "Organ Transplants",
  "Neuro & Spine Surgery",
  "Dental Implants",
  "Advanced Fertility & IVF",
  "Bariatric & Metabolic",
  "Cosmetic & Reconstructive",
  "Ophthalmology & SMILE",
];

const SUITES = [
  {
    domain: "Cardiac Sciences & TAVI",
    pillLabel: "Cardiac Sciences",
    badge: "99.1% Success Rate",
    title: "Robotic-Assisted Mitral Valve Replacement & TAVI",
    desc: "Transcatheter Aortic Valve Implantation (TAVI) and Da Vinci robot-assisted mitral repair eliminating traditional sternotomy, designed for high-risk elderly and international patients seeking rapid recovery.",
    highlights: [
      "Da Vinci Xi Robotic Arm & 3D HD Visualization",
      "Zero Sternotomy | Keyhole Micro-Incisions",
      "Priority Flight Clearance within 10–14 Days",
    ],
    centers: "Apollo Hospitals (Chennai/Delhi) • Fortis Escorts Heart Institute • Medanta The Medicity",
    cities: ["Delhi NCR", "Chennai"],
    indicationsLabel: "PRIMARY INDICATIONS",
    indications: "Severe Aortic Stenosis, Heart Failure, Dyspnea, Bicuspid Valve",
    col2Label: "STAY DURATION",
    col2Val: "3–5 Days Hospital Stay",
    col2Sub: "7 Days Local Suite Recovery",
    col3Label: "RECOVERY MILESTONES",
    col3Val: "Day 2: Supervised Walking",
    col3Sub: "Day 12: Fit to Fly Travel Clearance",
    compLabel: "INDICATIVE CROSS-BORDER COST COMPARISON",
    westLabel: "US & UK Hospital Range",
    westUsd: [65000, 120000] as [number, number],
    indiaUsd: [7500, 9800] as [number, number],
    advantage: "Approx. 75% Total Cost Efficiency",
    inclusions: [
      "Biocompatible Valve Implant",
      "ICU + Luxury Private Suite",
      "Chaperone & Airport Transfer",
      "3-Month Telemedicine Follow-Up",
    ],
    consultLabel: "Consult Lead Cardiac Surgeon",
  },
  {
    domain: "Oncology & CyberKnife",
    pillLabel: "Precision Oncology",
    badge: "Pencil-Beam Accuracy",
    title: "Proton Beam Therapy & CyberKnife Radiosurgery",
    desc: "South Asia's premier Proton Beam Therapy and non-invasive robotic CyberKnife suites, targeting deep-seated tumors with sub-millimeter Bragg Peak accuracy while sparing adjacent vital healthy tissue.",
    highlights: [
      "Sub-millimeter Pencil Beam Scanning",
      "Zero Exit Radiation: Safeguards Heart, Brain, Spine",
      "Luxury Medical Hotel Sanctuary Accommodation",
    ],
    centers: "Apollo Proton Cancer Centre (APCC Chennai) • Max Super Speciality Saket • Tata Memorial Partner Network",
    cities: ["Chennai", "Delhi NCR", "Mumbai"],
    indicationsLabel: "PRIMARY INDICATIONS",
    indications: "Pediatric Tumors, Skull Base Lesions, Prostate, Inoperable Lung Carcinoma",
    col2Label: "THERAPY PROTOCOL",
    col2Val: "Outpatient Precision Sessions",
    col2Sub: "2 to 4 Weeks Total Duration",
    col3Label: "PATIENT COMFORT",
    col3Val: "Painless & Non-Invasive",
    col3Sub: "Preserves Quality of Life & Cognitive Function",
    compLabel: "INDICATIVE CROSS-BORDER COST COMPARISON",
    westLabel: "United States Proton Suite",
    westUsd: [140000, 200000] as [number, number],
    indiaUsd: [24000, 32000] as [number, number],
    advantage: "Approx. 80% Cost Advantage",
    inclusions: [
      "4D CT Treatment Simulation",
      "Multidisciplinary Tumor Board Review",
      "Molecular Pathology Verification",
      "Dedicated Chaperone Nurse",
    ],
    consultLabel: "Connect with APCC Oncologist",
  },
  {
    domain: "Robotic Orthopedics",
    pillLabel: "Robotic Orthopedics",
    badge: "Same-Day Walking",
    title: "Robotic Total Knee & Hip Replacement (Mako / Rosa)",
    desc: "Mako™ and Rosa® robotic-assisted arthroplasty using CT-based 3D bone modeling. Ensures micron-level prosthetic alignment, zero muscle disruption, and rapid biological integration.",
    highlights: [
      "3D Virtual Pre-Planning & Real-Time Haptic Boundary",
      "Weight Bearing & Ambulation within 4–6 Hours",
      "US FDA Approved Titanium / Ceramic Prosthetics",
    ],
    centers: "Max Healthcare • Medanta Bone & Joint Institute • Kokilaben Dhirubhai Ambani Hospital Mumbai",
    cities: ["Delhi NCR", "Mumbai"],
    indicationsLabel: "PRIMARY INDICATIONS",
    indications: "Grade IV Osteoarthritis, Severe Cartilage Loss, Failed Previous Arthroplasty",
    col2Label: "STAY DURATION",
    col2Val: "3–4 Days Hospital Stay",
    col2Sub: "10 Days Physical Rehab",
    col3Label: "RECOVERY MILESTONES",
    col3Val: "Day 1: Stair Climbing Demo",
    col3Sub: "Day 14: Unassisted Walking & Flying",
    compLabel: "INDICATIVE CROSS-BORDER COST COMPARISON (BILATERAL)",
    westLabel: "US Hospital Estimate",
    westUsd: [45000, 60000] as [number, number],
    indiaUsd: [4800, 6500] as [number, number],
    advantage: "Approx. 85% Total Savings",
    inclusions: [
      "Zimmer Biomet / Stryker Implants",
      "Daily Hydrotherapy / Physio",
      "Concierge Vehicle for Attendant",
      "Lifetime Implant Serial Tracking",
    ],
    consultLabel: "Book Orthopedic Surgeon Assessment",
  },
  {
    domain: "Organ Transplants",
    pillLabel: "Organ Transplantation",
    badge: "95%+ Graft Survival",
    title: "Living-Donor Liver & Kidney Transplantation",
    desc: "Comprehensive living-donor programs adhering strictly to WHO international transplantation guidelines and Government Ethics Committees. Laparoscopic donor recovery and laminar HEPA air-lock surgical suites.",
    highlights: [
      "Laparoscopic Donor Hepatectomy / Nephrectomy",
      "Legal Authorization Concierge for Embassy Papers",
      "Dedicated Negative Pressure Isolation Suites",
    ],
    centers: "Medanta Institute of Liver Transplantation • Apollo Hospitals Delhi • Manipal Hospitals Bengaluru",
    cities: ["Delhi NCR", "Bengaluru"],
    indicationsLabel: "PRIMARY INDICATIONS",
    indications: "End-Stage Liver Cirrhosis, Biliary Atresia, Chronic Renal Failure (ESRD)",
    col2Label: "STAY DURATION",
    col2Val: "14–21 Days Hospital Stay",
    col2Sub: "30 Days Outpatient Supervised Villa",
    col3Label: "DONOR SAFETY RECORD",
    col3Val: "100% Donor Safety Benchmark",
    col3Sub: "Donor Discharged within 5–7 Days",
    compLabel: "INDICATIVE CROSS-BORDER COST COMPARISON (LIVING-DONOR LIVER)",
    westLabel: "US & Western Europe Range",
    westUsd: [250000, 350000] as [number, number],
    indiaUsd: [26000, 34000] as [number, number],
    advantage: "Approx. 88% Financial Conservation",
    inclusions: [
      "Recipient & Donor Complete Surgeries",
      "3-Week Immunosuppression Regimen",
      "Government Committee Clearance Assistance",
      "Dedicated Chaperone & Arab/French Translator",
    ],
    consultLabel: "Book Transplant Board Case Review",
  },
];

const EVALUATION_PHASES = [
  {
    phase: "PHASE 01",
    title: "Indications & Scans",
    desc: "DICOM MRI, CT, and histological biopsies are pre-reviewed by a panel of 3 independent department chairs to confirm genuine surgical necessity.",
  },
  {
    phase: "PHASE 02",
    title: "Modality Selection",
    desc: "Comparison between traditional open, minimally-invasive laparoscopic, and robotic surgical approaches to minimize blood loss and shorten hospital stay.",
  },
  {
    phase: "PHASE 03",
    title: "Clinical Benchmarks",
    desc: "We exclusively commission hospital theaters with verified >98.2% procedural success records and documented zero surgical-site infection rates.",
  },
  {
    phase: "PHASE 04",
    title: "Tele-Rehab Roadmap",
    desc: "Seamless transition from inpatient hospital suite to wellness recuperation pavilion, followed by 12-month home monitoring with your attending surgeon.",
  },
];

const SURGERY_CATEGORIES = [
  {
    title: "Aesthetic Surgery",
    desc: "Facial, body, and reconstructive procedures focused on form, symmetry, and natural-looking results.",
    tags: ["Facial", "Body", "Reconstructive"],
    cta: "Explore Aesthetic Surgery",
    icon: "/figma/treatments/93a47bb4623fcc52854d74e90366cd94e503371f.svg",
  },
  {
    title: "Cosmetic Surgery",
    desc: "Elective procedures designed to refine appearance, restore confidence, and support long-term well-being.",
    tags: ["Skin", "Hair", "Enhancement"],
    cta: "Explore Cosmetic Surgery",
    icon: "/figma/treatments/98d799e5baf3072700c9dca42deb8b50af662dd6.png",
  },
  {
    title: "Dental Surgery",
    desc: "Implant, orthognathic, and restorative procedures that combine precision, comfort, and long-term oral health.",
    tags: ["Implants", "Orthognathic", "Restorative"],
    cta: "Explore Dental Surgery",
    icon: "/figma/treatments/6b1b37731953d44385e9c98d4bd9b13e1122aae1.svg",
  },
  {
    title: "IVF Surgery",
    desc: "Fertility and reproductive procedures that support family planning with evidence-based care and guidance.",
    tags: ["Fertility", "Reproductive", "Family Planning"],
    cta: "Explore IVF Surgery",
    icon: "/figma/treatments/5bc974b35eada786a3e7347495e08cce3d1a4dd1.png",
  },
  {
    title: "Stem Cell Surgery",
    desc: "Regenerative procedures that leverage cell-based therapies to support healing, repair, and tissue restoration.",
    tags: ["Regenerative", "Cell Therapy", "Tissue Repair"],
    cta: "Explore Stem Cell Surgery",
    icon: "/figma/treatments/6dcf6c47d21a20d36dfeedf23ccb42ac92a1a19b.svg",
  },
];

export function TreatmentsPage() {
  const { formatUsdRange } = usePublicState();
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [hub, setHub] = useState("All");
  const [scanSubmitted, setScanSubmitted] = useState(false);

  const visible = SUITES.filter((s) => {
    if (specialty !== "All" && s.domain !== specialty) return false;
    if (hub !== "All" && !s.cities.includes(hub)) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.indications.toLowerCase().includes(q) ||
        s.domain.toLowerCase().includes(q)
      );
    }
    return true;
  });

  async function submitScans(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      await api.requestEstimate(data);
    } catch {
      // Demo fallback
    }
    setScanSubmitted(true);
  }

  return (
    <PublicFrame>
      <section className="tr-hero">
        <div className="tr-hero-bg" />
        <div className="shell tr-hero-inner">
          <div className="eyebrow">TREATMENTS &amp; MEDICAL PROCEDURES</div>
          <h1>
            World-Class Surgical Precision &amp;
            <br />
            Specialized Medical Procedures
          </h1>
          <p className="tr-hero-sub">
            Explore over 150+ internationally accredited tertiary and quaternary clinical procedures. From robotic cardiac
            surgeries to proton beam oncology, access world-renowned surgeons at 60–80% global cost efficiency.
          </p>

          <form
            className="tr-filter-bar"
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("surgical-suites")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <label className="tr-search-input">
              <IconSearch size={17} style={{ color: "#72777f", flex: "none" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search procedure: e.g. TAVI, CyberKnife, Knee Replacement..."
                aria-label="Search procedure"
              />
            </label>
            <label className="tr-select-box">
              <IconAdjustmentsHorizontal size={15} style={{ color: "#42474e", flex: "none" }} />
              <select aria-label="Filter by specialty" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                <option value="All">All Specialties</option>
                {SUITES.map((s) => (
                  <option key={s.domain} value={s.domain}>
                    {s.domain}
                  </option>
                ))}
              </select>
            </label>
            <label className="tr-select-box">
              <IconMapPin size={15} style={{ color: "#42474e", flex: "none" }} />
              <select aria-label="Filter by hub" value={hub} onChange={(e) => setHub(e.target.value)}>
                <option value="All">All Hubs</option>
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Chennai">Chennai</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bengaluru">Bengaluru</option>
              </select>
            </label>
            <button type="submit" className="tr-filter-btn">
              Filter
            </button>
          </form>

          <div className="tr-stats-row">
            {[
              ["/figma/treatments/7d50613042ba733876cd6ce217f0b6d7b77b97c6.svg", "150+", "Verified Quaternary Procedures"],
              ["/figma/treatments/652d35495988d68009f822f9ea443018b6afc52c.svg", "45+", "JCI & NABH Super-Specialties"],
              ["/figma/treatments/252220f3348cff1999f09636c977c23b06861547.svg", "Top 1%", "Global Surgical Luminaries"],
              ["/figma/treatments/751256ef630b72c28df0d81da95a7c0457d35a05.svg", "Zero Waiting", "Priority International Admittance"],
            ].map(([icon, val, label]) => (
              <div className="tr-stat-item" key={label}>
                <img src={icon} alt="" style={{ width: 22, height: 22 }} />
                <div>
                  <strong>{val}</strong>
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="ticker-bar">
        <div className="ticker-track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "inline-flex", alignItems: "center", gap: 28 }}>
              <span>24/7 Dedicated Patient Concierge</span>
              <i>·</i>
              <span>Private Airport Transfers</span>
              <i>·</i>
              <span>Multilingual Care Coordinators</span>
              <i>·</i>
              <span>Bespoke Recovery Stays</span>
              <i>·</i>
              <span>Hospital &amp; Specialist Coordination</span>
              <i>·</i>
            </div>
          ))}
        </div>
      </div>

      <section className="tr-tabs-band">
        <div className="shell">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <small style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 1.1, color: "#003255" }}>
              CLINICAL SPECIALTY PORTFOLIO
            </small>
            <small style={{ fontSize: 12, color: "var(--muted)" }}>Select domain to focus</small>
          </div>
          <div className="portfolio-pills" style={{ margin: 0 }}>
            {TREATMENT_DOMAINS.map((d) => (
              <button
                type="button"
                key={d}
                className={`portfolio-pill ${specialty === d ? "active" : ""}`}
                onClick={() => setSpecialty(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="surgical-suites" className="section shell" style={{ paddingTop: 56 }}>
        <div className="section-heading row" style={{ marginBottom: 30 }}>
          <div>
            <div className="eyebrow">CLINICAL DOSSIER &amp; SURGICAL BENCHMARKS</div>
            <h2>Featured Quaternary Surgical Suites</h2>
            <p style={{ color: "var(--muted)", margin: "10px 0 0", maxWidth: 680 }}>
              Peer-reviewed procedure outlines, global cost disparities, robotic methodologies, and JCI accredited
              institutions.
            </p>
          </div>
        </div>

        {visible.length === 0 ? (
          <div style={{ background: "#fff", border: "1px solid var(--line)", padding: 40, textAlign: "center", borderRadius: 8 }}>
            <h3>No surgical suites matched your current filter</h3>
            <p style={{ color: "var(--muted)" }}>Reset the specialty or hub filter to browse all featured quaternary procedures.</p>
            <button
              type="button"
              className="button"
              onClick={() => {
                setSearch("");
                setSpecialty("All");
                setHub("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          visible.map((s) => (
            <article className="tr-suite-card" key={s.title}>
              <div className="tr-suite-left">
                <div className="tr-suite-top">
                  <span className="tr-suite-pill">{s.pillLabel}</span>
                  <span className="tr-suite-rate">
                    <IconCheck size={14} /> {s.badge}
                  </span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="tr-suite-highlights">
                  {s.highlights.map((h) => (
                    <li key={h}>
                      <IconCheck size={14} /> {h}
                    </li>
                  ))}
                </ul>
                <div className="tr-suite-centers">
                  <small>ACCREDITED CENTERS</small>
                  <strong>{s.centers}</strong>
                </div>
              </div>

              <div className="tr-suite-right">
                <div className="tr-metrics-matrix">
                  <div>
                    <small>{s.indicationsLabel}</small>
                    <strong>{s.indications}</strong>
                  </div>
                  <div>
                    <small>{s.col2Label}</small>
                    <strong>{s.col2Val}</strong>
                    <span>{s.col2Sub}</span>
                  </div>
                  <div>
                    <small>{s.col3Label}</small>
                    <strong style={{ color: "#006e1f" }}>{s.col3Val}</strong>
                    <span>{s.col3Sub}</span>
                  </div>
                </div>

                <div className="tr-cost-section">
                  <small>{s.compLabel}</small>
                  <div className="tr-cost-box">
                    <div>
                      <span>{s.westLabel}</span>
                      <del>{formatUsdRange(s.westUsd[0], s.westUsd[1])}</del>
                    </div>
                    <div className="tr-cost-india">
                      <span>AarogyaElite India Tier</span>
                      <strong>{formatUsdRange(s.indiaUsd[0], s.indiaUsd[1])}</strong>
                    </div>
                    <div className="tr-cost-adv">
                      <span>{s.advantage}</span>
                    </div>
                  </div>
                </div>

                <div className="tr-inclusions">
                  {s.inclusions.map((inc) => (
                    <span key={inc}>
                      <IconCheck size={13} /> {inc}
                    </span>
                  ))}
                </div>

                <div className="tr-card-ctas">
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <Link
                      href={`/treatment-estimate?procedure=${encodeURIComponent(s.title)}`}
                      className="btn-navy-solid"
                    >
                      Get Treatment Estimate <IconArrowRight size={15} />
                    </Link>
                    <Link href="/second-opinion" className="tr-outline-btn">
                      Request Second Opinion
                    </Link>
                  </div>
                  <Link href="/request-consultation" className="tr-consult-link">
                    {s.consultLabel} →
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      <section className="tr-eval-band">
        <div className="shell">
          <div className="center-heading" style={{ marginBottom: 38 }}>
            <div className="eyebrow">CLINICAL SELECTION RIGOR</div>
            <h2>How AarogyaElite Evaluates Every Procedure</h2>
            <p>
              Every case passes a structured clinical vetting protocol before a hospital or surgical team is recommended.
            </p>
          </div>
          <div className="tr-phase-grid">
            {EVALUATION_PHASES.map((p) => (
              <article className="tr-phase-card" key={p.phase}>
                <span className="feature-number">{p.phase}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tr-surgeries-band">
        <div className="tr-surgeries-overlay" />
        <div className="shell" style={{ position: "relative" }}>
          <div className="section-heading row" style={{ marginBottom: 32 }}>
            <div>
              <div className="eyebrow">SURGERIES</div>
              <h2>Aesthetic, Cosmetic, Dental, IVF &amp; Stem Cell Surgeries</h2>
              <p style={{ color: "#42474e", marginTop: 8, maxWidth: 660 }}>
                A curated selection of surgical categories across reconstructive, restorative, and regenerative care,
                presented in a clear and authoritative format.
              </p>
            </div>
            <Link href="/advanced-care" className="text-link">
              Explore All Surgeries <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="tr-surgeries-grid">
            {SURGERY_CATEGORIES.map((cat) => (
              <article className="tr-surgery-card" key={cat.title}>
                <div className="tr-surgery-top">
                  <div className="tr-surgery-icon">
                    <img src={cat.icon} alt="" style={{ width: 28, height: 28, objectFit: "contain" }} />
                  </div>
                  <div>
                    <h3>{cat.title}</h3>
                    <p>{cat.desc}</p>
                  </div>
                </div>
                <div className="tr-surgery-tags">
                  {cat.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link href="/advanced-care" className="tr-surgery-btn">
                  {cat.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="tr-gateway-card">
          <div className="tr-gateway-bg" />
          <div className="tr-gateway-grid">
            <div className="tr-gateway-left">
              <h2>Need an Unbiased Clinical Evaluation Before You Travel?</h2>
              <p>
                Receive 3 tailored surgical options from accredited hospital boards with itemized package quotations,
                expected length of stay, and surgeon profiles within 24 hours.
              </p>
              <div className="tr-gateway-checks">
                <span><IconCheck size={15} /> Zero Consultation Fee</span>
                <span><IconCheck size={15} /> 24-Hour Turnaround</span>
                <span><IconCheck size={15} /> No Obligation to Travel</span>
              </div>
              <Link href="/patient-journey#video-assessment" className="button button-light" style={{ marginTop: 22 }}>
                <IconVideo size={16} /> Schedule a Video Assessment with Our Team
              </Link>
            </div>

            <div className="tr-gateway-form">
              <h3>Upload Medical Case Scans</h3>
              <small>Attach your recent MRI, CT, Blood Panel, or Doctor&apos;s Discharge summary.</small>
              {scanSubmitted ? (
                <div style={{ padding: "28px 0", textAlign: "center" }}>
                  <strong style={{ color: "var(--green)", display: "block", fontSize: 16, marginBottom: 8 }}>
                    Case Scans Received
                  </strong>
                  <p style={{ fontSize: 13, color: "var(--muted)", margin: "0 0 16px" }}>
                    Our clinical coordinator will respond within 24 hours with 3 hospital options.
                  </p>
                  <Link href="/enquiry-received" className="button" style={{ width: "100%" }}>
                    View Confirmation Details →
                  </Link>
                </div>
              ) : (
                <form onSubmit={submitScans} style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                  <label className="tr-form-label">
                    YOUR FULL NAME
                    <input required name="name" placeholder="e.g. Sheikh Mansoor / Dr. Emily Watson" />
                  </label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <label className="tr-form-label">
                      COUNTRY OF ORIGIN
                      <input required name="country" placeholder="e.g. UAE / UK / Kenya" />
                    </label>
                    <label className="tr-form-label">
                      WHATSAPP / PHONE
                      <input required name="phone" placeholder="+971 50..." />
                    </label>
                  </div>
                  <label className="tr-scan-dropzone">
                    <IconUpload size={20} style={{ color: "#003255" }} />
                    <strong>Upload DICOM, MRI, or PDF Summary</strong>
                    <span>Drag &amp; drop files or click to browse (Max 50MB)</span>
                    <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" />
                  </label>
                  <button type="submit" className="button" style={{ width: "100%" }}>
                    Get Comprehensive Treatment Estimate
                  </button>
                  <small style={{ textAlign: "center", fontSize: 11, color: "var(--muted)" }}>
                    Encrypted 256-bit TLS connection. Reviewed exclusively by licensed Medical Concierge Physicians.
                  </small>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PublicFrame>
  );
}

const WHY_INDIA_COST_ROWS = [
  {
    icon: "heart",
    proc: "Robotic Cardiac Bypass (CABG)",
    sub: "Off-pump, minimally invasive surgery",
    usa: "$130,000",
    uk: "$42,000",
    sg: "$35,000",
    uae: "$28,000",
    india: "$7,200 – $9,500",
    savings: "82% Savings",
  },
  {
    icon: "medical",
    proc: "Living-Donor Liver Transplant",
    sub: "Donor & recipient comprehensive care",
    usa: "$350,000",
    uk: "$160,000",
    sg: "$125,000",
    uae: "$95,000",
    india: "$28,000 – $35,000",
    savings: "88% Savings",
  },
  {
    icon: "bone",
    proc: "Bilateral Knee Replacement (Robotic)",
    sub: "Mako / Rosa navigated implants",
    usa: "$55,000",
    uk: "$28,000",
    sg: "$22,000",
    uae: "$20,000",
    india: "$5,200 – $6,800",
    savings: "84% Savings",
  },
  {
    icon: "atom",
    proc: "Proton Beam Therapy (Full Cycle)",
    sub: "Pencil-beam scanning oncological cycle",
    usa: "$180,000",
    uk: "$90,000",
    sg: "$65,000",
    uae: "$50,000",
    india: "$25,000 – $32,000",
    savings: "78% Savings",
  },
  {
    icon: "brain",
    proc: "Complex Spine Fusion / Decompression",
    sub: "Multi-level instrumentation & neuromonitoring",
    usa: "$75,000",
    uk: "$34,000",
    sg: "$28,000",
    uae: "$24,000",
    india: "$6,500 – $8,200",
    savings: "85% Savings",
  },
] as const;

export function WhyIndiaPage() {
  return (
    <PublicFrame>
      {/* SECTION 1: HERO SECTION */}
      <section className="why-figma-hero">
        <div className="why-figma-hero-bg" aria-hidden="true" />
        <div className="shell why-figma-hero-inner">
          <div className="why-hero-copy">
            <div className="eyebrow">WHY INDIA</div>
            <h1>
              Why the World Chooses India for Quaternary Care &amp; Healing
            </h1>
            <p className="why-hero-sub">
              Combining Harvard &amp; Royal College trained surgical virtuosity, cutting-edge robotic precision, and
              JCI-accredited clinical safety with 60% to 80% global cost efficiency and zero international wait times.
            </p>
            <div className="hero-actions" style={{ flexWrap: "wrap" }}>
              <a className="btn-navy-solid" href="#cost-matrix" style={{ padding: "14px 26px", borderRadius: 6 }}>
                Explore Clinical Advantages <IconArrowRight size={16} />
              </a>
              <Link className="why-hero-pdf-btn" href="/treatment-estimate">
                <IconFileText size={16} style={{ color: "#006e1f" }} />
                Download Cross-Border Healthcare Dossier (PDF)
              </Link>
            </div>
          </div>

          <div className="why-hero-bento">
            <article className="why-bento-card">
              <div className="why-bento-top">
                <IconStethoscope size={22} className="why-bento-icon" />
                <span>ACCREDITED</span>
              </div>
              <h3>Western Trained Doctors</h3>
              <p>Acceptance of All Cultures &amp; Races</p>
            </article>

            <article className="why-bento-card">
              <div className="why-bento-top">
                <IconCpu size={22} className="why-bento-icon" />
                <span>TOP 1% GLOBAL</span>
              </div>
              <h3>World-Class Robotics and Latest Tech</h3>
              <p>Latest Tech and Advancements Integrated</p>
            </article>

            <article className="why-bento-card">
              <div className="why-bento-top">
                <IconCoins size={22} className="why-bento-icon" />
                <span>ADVANTAGE</span>
              </div>
              <h3>60% – 85%</h3>
              <p>Net Savings vs. US, UK &amp; Western Europe</p>
            </article>

            <article className="why-bento-card">
              <div className="why-bento-top">
                <IconClock size={22} className="why-bento-icon" />
                <span>IMMEDIATE</span>
              </div>
              <h3>Zero Wait Times</h3>
              <p>Direct OR Scheduling for Critical Interventions</p>
            </article>
          </div>
        </div>
      </section>

      <TickerBar />

      {/* SECTION 2: WELLNESS, RETREATS & YOGA */}
      <section className="why-wellness-sec">
        <div className="shell">
          <div className="center-heading" style={{ maxWidth: 820, marginBottom: 44 }}>
            <div className="eyebrow">A HOLISTIC DESTINATION</div>
            <h2>
              Beyond Treatment,
              <br />
              Discover a More Restorative India.
            </h2>
            <p>
              Recovery is both clinical and personal. Across India, international patients and accompanying families
              convalesce in calm sanctuary environments tailored around medical recovery milestones.
            </p>
          </div>

          <div className="why-wellness-grid">
            {[
              [
                "/figma/why-india/retreats-figma.png",
                "Private Retreats & Sanctuary Stays",
                "Quiet garden villas, seaside retreats and calm recovery residences curated around hospital discharge timelines, offering peaceful suites for patients and accompanying family.",
              ],
              [
                "/figma/why-india/yoga-figma.png",
                "Yoga, Breathwork & Stillness",
                "Gentle, clinician-cleared pranayama, restorative breathing and guided relaxation supporting sleep quality and nervous-system calm throughout post-operative healing.",
              ],
              [
                "/figma/why-india/ayurveda-figma.png",
                "Ayurveda & Restorative Rituals",
                "Authentic physician-supervised Ayurvedic nutrition, herbal compresses and unhurried restorative therapies sequenced cleanly alongside your surgical recovery.",
              ],
            ].map(([img, title, desc]) => (
              <article className="why-wellness-card" key={title}>
                <img src={img} alt={title} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>

          <p className="why-wellness-note">
            All holistic experiences are planned around clinical clearance and never replace post-operative medical care.
          </p>
        </div>
      </section>

      {/* SECTION 3: COMPREHENSIVE GLOBAL COST DISPARITY MATRIX */}
      <section id="cost-matrix" className="why-matrix-sec">
        <div className="why-matrix-bg" aria-hidden="true" />
        <div className="shell why-matrix-inner">
          <div className="why-matrix-header">
            <div>
              <div className="eyebrow">COST TRANSPARENCY</div>
              <h2>Comprehensive Global Cost Disparity Matrix</h2>
              <p>
                A transparent clinical price comparison across premier international jurisdictions. Certified quaternary
                care in India delivers 75% to 88% net expenditure savings with identical or superior outcomes.
              </p>
            </div>
          </div>

          <div className="why-matrix-card">
            <div className="why-matrix-wrap">
              <table className="why-matrix-table">
                <thead>
                  <tr>
                    <th>Procedure / Intervention</th>
                    <th>USA (Average)</th>
                    <th>UK (Private)</th>
                    <th>Singapore</th>
                    <th>UAE (Dubai)</th>
                    <th className="why-col-india">AarogyaElite India</th>
                    <th>Global Savings</th>
                  </tr>
                </thead>
                <tbody>
                  {WHY_INDIA_COST_ROWS.map((row) => (
                    <tr key={row.proc}>
                      <td>
                        <div className="why-proc-cell">
                          <span className="why-proc-icon">
                            {row.icon === "heart" ? (
                              <IconHeartbeat size={17} />
                            ) : row.icon === "bone" ? (
                              <IconBone size={17} />
                            ) : row.icon === "atom" ? (
                              <IconAtom size={17} />
                            ) : row.icon === "brain" ? (
                              <IconBrain size={17} />
                            ) : (
                              <IconStethoscope size={17} />
                            )}
                          </span>
                          <div>
                            <strong>{row.proc}</strong>
                            <small>{row.sub}</small>
                          </div>
                        </div>
                      </td>
                      <td>{row.usa}</td>
                      <td>{row.uk}</td>
                      <td>{row.sg}</td>
                      <td>{row.uae}</td>
                      <td className="why-col-india">
                        <strong>{row.india}</strong>
                      </td>
                      <td>
                        <span className="why-savings-pill">{row.savings}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="why-matrix-foot">
              <span>
                <IconShieldCheck size={16} style={{ color: "#006e1f", flex: "none" }} /> All Indian hospital estimates
                include private suite stay, pre-op diagnostics, surgeon fees, nursing, and 1 attendant accommodation.
              </span>
              <Link href="/treatment-estimate" className="why-bespoke-link">
                Request Bespoke Price Estimate <IconArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TECHNOLOGY & CLINICAL INFRASTRUCTURE SHOWCASE */}
      <section className="section shell">
        <div className="section-heading" style={{ maxWidth: 760 }}>
          <div className="eyebrow">TECHNOLOGICAL SUPREMACY</div>
          <h2>World-Class Medical Robotics &amp; Radiation Physics</h2>
          <p style={{ color: "var(--muted)", marginTop: 10, lineHeight: 1.65 }}>
            Indian quaternary surgical theatres are equipped with the latest FDA and CE-cleared robotic suites,
            minimizing physical incision sizes, eliminating micro-tremor, and accelerating recovery times.
          </p>
        </div>
        <div className="why-infra-grid">
          {[
            {
              icon: <IconCpu size={22} />,
              title: "Da Vinci Xi Robotics",
              desc: "High-definition 3D visualization and wristed EndoWrist instruments offering 540-degree articulation for cardiothoracic, oncologic, and uro-gynecological precision.",
              foot: "0.5mm In-Depth Accuracy",
            },
            {
              icon: <IconAtom size={22} />,
              title: "Proton Beam Therapy",
              desc: "Sub-millimeter pencil-beam scanning delivering concentrated radiation strictly at the tumor core, preserving adjacent critical organs and reducing secondary malignancies.",
              foot: "Apollo Proton Cancer Center",
            },
            {
              icon: <IconBrain size={22} />,
              title: "Intra-Operative 3T MRI",
              desc: "Real-time surgical neuro-navigation within the operating theatre, empowering neurosurgeons to achieve complete tumor resection while protecting functional brain corridors.",
              foot: "Zero Collateral Neural Deficit",
            },
            {
              icon: <IconBone size={22} />,
              title: "Mako & ROSA Robotics",
              desc: "Robotic-assisted orthopedic joint arthroplasty facilitating personalized 3D pre-planning, optimal prosthetic tensioning, and same-day post-operative ambulation.",
              foot: "Same-Day Patient Walking",
            },
          ].map((tech) => (
            <article className="why-tech-card" key={tech.title}>
              <div>
                <span className="why-tech-icon">{tech.icon}</span>
                <h3>{tech.title}</h3>
                <p>{tech.desc}</p>
              </div>
              <div className="why-tech-foot">
                <IconShieldCheck size={14} /> <span>{tech.foot}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 5: INTEGRATIVE RECOVERY & LUXURY WELLNESS SANCTUARIES */}
      <section className="why-sanctuaries-sec">
        <div className="shell">
          <div className="section-heading" style={{ maxWidth: 800 }}>
            <div className="eyebrow">CONVALESCENCE &amp; REJUVENATION</div>
            <h2>Integrative Recovery &amp; Luxury Wellness Sanctuaries</h2>
            <p style={{ color: "var(--muted)", marginTop: 10, lineHeight: 1.65 }}>
              Bridging quaternary surgery and restorative peace. Our medical chaperones escort patients from sterile
              metropolitan hospitals to private therapeutic retreats for tailored Ayurvedic recuperation, including
              luxury Ayurveda, yoga, naturopathy, mental wellness, de-stress programmes and holistic healing.
            </p>
          </div>

          <div className="why-sanctuary-grid">
            {[
              {
                loc: "Visakhapatnam",
                img: "/figma/why-india/pema-photo.png",
                logo: "/figma/why-india/pema-logo.png",
                name: "Pema Wellness",
                bullets: [
                  "Post-Surgical Lymphatic Drainage & Detoxing",
                  "Monitored Cardiovascular & Respiratory Rehabilitation",
                  "Private Nurse-Chaperone 24/7 Companion",
                ],
              },
              {
                loc: "Keralam",
                img: "/figma/why-india/somatheeram-photo.png",
                logo: "/figma/why-india/somatheeram-logo.png",
                name: "Somatheeram Ayurveda Village",
                bullets: [
                  "Integrative Immune System Revitalization",
                  "Doctor-Curated Organic Medicinal Herb Regimens",
                  "VIP Private Villas with Dedicated Staff",
                ],
              },
              {
                loc: "Karnataka",
                img: "/figma/why-india/soukya-photo.png",
                logo: "/figma/why-india/soukya-logo.png",
                name: "Soukya",
                bullets: [
                  "Post-Surgical Lymphatic Drainage & Detoxing",
                  "Monitored Cardiovascular & Respiratory Rehabilitation",
                  "Private Nurse-Chaperone 24/7 Companion",
                ],
              },
              {
                loc: "Keralam",
                img: "/figma/why-india/isoladicocco-photo.png",
                logo: "/figma/why-india/isoladicocco-logo.png",
                name: "Isoladi Cocco",
                bullets: [
                  "Integrative Immune System Revitalization",
                  "Doctor-Curated Organic Medicinal Herb Regimens",
                  "VIP Private Villas with Dedicated Staff",
                ],
              },
            ].map((s) => (
              <article className="why-sanctuary-card" key={s.name}>
                <div className="why-sanctuary-photo">
                  <img src={s.img} alt={s.name} />
                  <span className="why-loc-pill">{s.loc}</span>
                </div>
                <div className="why-sanctuary-body">
                  <div className="why-sanctuary-top">
                    <span className="why-partner-eyebrow">
                      <IconSparkles size={13} /> PARTNER SANCTUARY
                    </span>
                    <img src={s.logo} alt={`${s.name} logo`} className="why-sanctuary-brand-img" />
                  </div>
                  <h3>{s.name}</h3>
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>
                        <IconCheck size={14} /> <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="why-continuity-banner">
            <div className="why-continuity-left">
              <span className="why-tech-icon">
                <IconStethoscope size={22} />
              </span>
              <div>
                <strong>Physician-Supervised Continuity of Care</strong>
                <span>
                  Your operating surgeon and AarogyaElite concierge monitor clinical biomarkers daily throughout your
                  convalescence.
                </span>
              </div>
            </div>
            <Link href="/request-consultation?specialty=Wellness%20Recuperation" className="btn-navy-solid">
              Book Recuperation Suite
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERNATIONAL PATIENT LEGAL & TRAVEL ECOSYSTEM */}
      <section className="section shell">
        <div className="section-heading" style={{ maxWidth: 760 }}>
          <div className="eyebrow">SEAMLESS TRANSIT &amp; COMPLIANCE</div>
          <h2>Frictionless International Patient Travel Ecosystem</h2>
          <p style={{ color: "var(--muted)", marginTop: 10, lineHeight: 1.65 }}>
            From fast-track consular e-visas to airside tarmac reception and institutional financial compliance,
            AarogyaElite removes all geopolitical and logistical friction.
          </p>
        </div>

        <div className="why-logistics-grid">
          {[
            {
              icon: <IconClipboardCheck size={22} />,
              title: "Govt M-Visa Expedited Fast-Track",
              desc: "Indian electronic Medical Visas (e-Med) approved within 48 to 72 hours. Grants triple-entry privileges with up to three accompanying medical attendant visas.",
              items: [
                "AarogyaElite official hospital visa invitation letters",
                "Direct consular channel in 165+ nations",
                "Medical extension assistance on-ground",
              ],
            },
            {
              icon: <IconPlane size={22} />,
              title: "Global Hub Flight Connectivity",
              desc: "Direct non-stop commercial and air ambulance routes connecting London, Dubai, Riyadh, Nairobi, Frankfurt, and Tashkent to New Delhi (DEL), Mumbai (BOM), and Bengaluru (BLR).",
              items: [
                "VIP tarmac gate reception & diplomatic clearance",
                "Air ambulance ICU integration with hospital helipads",
                "Multilingual escort from customs to private suite",
              ],
            },
            {
              icon: <IconWallet size={22} />,
              title: "Institutional Financial Compliance",
              desc: "Transparent fiduciary escrow facilities, direct international SWIFT telegraphic transfers, zero hidden markups, and billing executed in USD, EUR, GBP, AED, or SAR.",
              items: [
                "JCI-audited itemized billing dossiers",
                "Direct insurance liaison (Allianz, Bupa, Cigna)",
                "Refundable pre-procedure clinical escrow",
              ],
            },
          ].map((card) => (
            <article className="why-logistics-card" key={card.title}>
              <span className="why-tech-icon">{card.icon}</span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <ul>
                {card.items.map((item) => (
                  <li key={item}>
                    <IconCheck size={14} /> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 7: HIGH-CONVERSION PRE-TRAVEL INQUIRY GATEWAY */}
      <section className="why-gateway-cta">
        <div className="why-gateway-bg" aria-hidden="true" />
        <div className="shell why-gateway-inner">
          <h2>Ready to Experience World-Class Care at a Fraction of the Cost?</h2>
          <p>
            Submit your medical reports confidentially. Our board of senior surgical directors will formulate a
            multidisciplinary evaluation, surgeon recommendation, and transparent cost quotation within 24 hours.
          </p>

          <div className="why-gateway-actions">
            <Link href="/request-consultation" className="why-btn-green">
              <IconFileText size={16} /> Get Free Multidisciplinary Treatment Plan
            </Link>
            <a href="tel:+918002276492" className="why-btn-outline">
              <IconPhone size={15} /> Call International Desk (+91 800-AAROGYA)
            </a>
          </div>
          <div style={{ marginTop: 14 }}>
            <a
              href="https://wa.me/919800000098"
              target="_blank"
              rel="noreferrer"
              className="why-btn-whatsapp"
            >
              <IconMessageCircle size={16} /> WhatsApp Medical Concierge
            </a>
          </div>

          <small className="why-gateway-note">
            Clinical discussions are conducted in strict confidentiality under attorney-client and medical ethics
            protocols.
          </small>
        </div>
      </section>
    </PublicFrame>
  );
}

const protocol = [
  ["01", "Digital Dossier & Pre-Travel Review", "Upload reports for a structured review before you make travel decisions."],
  ["02", "Multi-Option Itinerary & Cost Guarantee", "Compare suitable hospital, surgeon, stay and support options in one plan."],
  ["03", "Department Head Tele-Consultation", "Meet the recommended specialist with an interpreter where needed."],
  ["04", "Fast-Track Medical Visa (M-Visa)", "Coordinate hospital documentation and the practical visa pathway."],
  ["05", "VIP Tarmac & Chauffeur Reception", "Arrive to a named coordinator and a private transfer plan."],
  ["06", "In-Hospital Chaperone & Attendant Care", "A local coordinator remains close during admission and treatment."],
  ["07", "Post-Op Luxury Recuperation", "Move to an appropriate recovery setting with family support arranged."],
  ["08", "Global Aftercare & Tele-Monitoring", "Continue with follow-up planning once you return home."],
] as const;

const videoSlots = ["26 May 2026 · 10:00 IST", "27 May 2026 · 15:00 IST", "28 May 2026 · 11:30 IST"];

export function PatientJourneyPage() {
  const { setDrawer } = usePublicState();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  return (
    <PublicFrame>
      <section className="journey-page-hero">
        <div className="shell journey-page-intro">
          <div className="eyebrow">PATIENT JOURNEY</div>
          <h1>A considered journey,<br /><em>with every detail connected.</em></h1>
          <p>From your first dossier review through recovery at home, one care pathway keeps the clinical and personal parts of your visit together.</p>
        </div>
      </section>
      <section className="journey-protocol shell">
        <div className="journey-protocol-heading">
          <div><div className="eyebrow">HOW CARE IS COORDINATED</div><h2>Your care, clearly coordinated</h2></div>
          <p>Select a stage to see how it is managed.</p>
        </div>
        <div className="protocol-layout">
          <div className="protocol-rail" role="tablist" aria-label="Patient journey stages">
            {protocol.map(([number, title], index) => <button key={number} type="button" role="tab" aria-selected={activeStep === index} className={activeStep === index ? "active" : ""} onClick={() => setActiveStep(index)}><span>{number}</span>{title}</button>)}
          </div>
          <article className="protocol-detail">
            <span className="feature-number">{protocol[activeStep][0]}</span>
            <h2>{protocol[activeStep][1]}</h2>
            <p>{protocol[activeStep][2]}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setDrawer({ type: "process", step: protocol[activeStep][0] })}
              >
                View Stage {protocol[activeStep][0]} Details
              </button>
              {activeStep === 2 ? <button type="button" className="button" onClick={() => document.getElementById("video-assessment")?.scrollIntoView({ behavior: "smooth" })}><IconVideo size={16} /> Choose a video assessment time</button> : <Link className="text-link" href="/request-consultation">Speak to a patient coordinator <IconArrowRight size={16} /></Link>}
            </div>
          </article>
        </div>
      </section>
      <section id="video-assessment" className="video-assessment-section">
        <div className="shell video-assessment-layout">
          <div><div className="eyebrow">VIDEO ASSESSMENT</div><h2>Choose an example time to meet your specialist.</h2><p>All times are shown in India Standard Time. Your coordinator confirms the final appointment after reviewing your case.</p></div>
          <div className="slot-card">
            <div className="slot-card-head"><span><IconCalendar size={17} /> Available assessment times</span><small><IconClock size={14} /> IST</small></div>
            <div className="slot-list">{videoSlots.map(slot => <button type="button" className={selectedSlot === slot ? "selected" : ""} key={slot} onClick={() => setSelectedSlot(slot)}>{slot}{selectedSlot === slot && <IconCheck size={16} />}</button>)}</div>
            {selectedSlot ? <div className="slot-preview"><IconVideo size={18} /><div><strong>Assessment time selected</strong><span>{selectedSlot}</span></div><Link href="/request-consultation">Continue <IconArrowRight size={14} /></Link></div> : <p className="slot-help">Select a time to preview the appointment state.</p>}
          </div>
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}
