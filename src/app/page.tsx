import Link from "next/link";
import {
  IconActivity,
  IconArrowRight,
  IconBone,
  IconBrain,
  IconBuildingHospital,
  IconCalendar,
  IconCheck,
  IconEye,
  IconHeart,
  IconHeartHandshake,
  IconHeartbeat,
  IconMedicalCross,
  IconMicroscope,
  IconRibbonHealth,
  IconShieldCheck,
  IconSparkles,
  IconSquareCheck,
  IconStethoscope,
  IconUpload,
  IconUserHeart,
} from "@tabler/icons-react";
import { CtaBand, PublicFrame } from "@/components/public-site";
import {
  ConciergeCardsInteractive,
  JourneyStepsInteractive,
  StoriesMarqueeInteractive,
} from "@/components/homepage-client";

const conciergeCards = [
  {
    icon: "/figma/icon-card-1.svg",
    title: "1-on-1 Patient Coordinator",
    text: "Personal single point of contact",
    img: "/figma/card-1.png",
  },
  {
    icon: "/figma/icon-card-2.svg",
    title: "Multi-Lingual 24/7 Support",
    text: "Fluency in clinical nuances",
    img: "/figma/card-2.png",
  },
  {
    icon: "/figma/icon-card-3.svg",
    title: "Lifetime Medical Case Manager",
    text: "Continuous global continuity",
    img: "/figma/card-3.png",
  },
  {
    icon: "/figma/icon-card-4.svg",
    title: "Priority Hospital Liaison",
    text: "Express registration pathway",
    img: "/figma/card-4.png",
  },
  {
    icon: "/figma/icon-card-5.svg",
    title: "Travel & Clinical Warranty",
    text: "Total peace of mind",
    img: "/figma/card-5.png",
  },
];

const whiteGloveCards = [
  {
    tag: "CLINICAL ACCESS",
    title: "Doctor & Surgeon Matchmaking",
    desc: "Direct introductions to department heads and senior specialists matched to your diagnosis.",
    img: "/figma/card-1.png",
  },
  {
    tag: "PRE-TRAVEL",
    title: "Confidential Report Review",
    desc: "Structured specialist evaluation of imaging and pathology before you commit to travel.",
    img: "/figma/card-2.png",
  },
  {
    tag: "FAST-TRACK",
    title: "Fast-Track Medical Visas",
    desc: "Hospital visa invitation letters and M-Visa documentation coordinated promptly.",
    img: "/figma/card-3.png",
  },
  {
    tag: "ARRIVAL",
    title: "VIP Airport & Chauffeur Service",
    desc: "Tarmac-to-suite chauffeur transfers and personal reception at Delhi, Mumbai & Bengaluru.",
    img: "/figma/card-4.png",
  },
  {
    tag: "RECOVERY",
    title: "Luxury Hotel & Rehab Stays",
    desc: "Curated private recovery residences, suites, and post-operative rehabilitation support.",
    img: "/figma/card-5.png",
  },
  {
    tag: "ON-GROUND",
    title: "24/7 Attendant & Translation",
    desc: "Bilingual patient chaperones supporting you and your family throughout hospital visits.",
    img: "/figma/hero-suite.png",
  },
];

const specialties = [
  { icon: IconHeartbeat, title: "Cardiology & Vascular Surgeries", sub: "99.2% Procedure Success" },
  { icon: IconBone, title: "Orthopaedics", sub: "Sub-Millimeter Accuracy" },
  { icon: IconBrain, title: "Neurology", sub: "Advance Neuroscience" },
  { icon: IconActivity, title: "Neurosurgery", sub: "Neuro-Navigation Precision" },
  { icon: IconHeart, title: "Organ Transplants", sub: "World-Leading Volumes" },
  { icon: IconUserHeart, title: "Paediatric Services", sub: "Dedicated Child Specialists" },
  { icon: IconMedicalCross, title: "Gastroenterology & Hepatology", sub: "Robotic & Laparoscopic" },
  { icon: IconSparkles, title: "Cosmetic & Reconstructive", sub: "Private Aesthetic Suites" },
  { icon: IconEye, title: "Ophthalmology & LASIK", sub: "Micro-Incision Precision" },
  { icon: IconRibbonHealth, title: "Oncology", sub: "Proton & CyberKnife" },
  { icon: IconMicroscope, title: "Medical Checkups & Diagnostics", sub: "Executive Longevity" },
  { icon: IconStethoscope, title: "General Services", sub: "Comprehensive Care" },
];

const journeySteps = [
  { num: "01", title: "Initial Enquiry", desc: "Share your medical needs and records privately with our international desk." },
  { num: "02", title: "Specialist Review", desc: "Receive shortlisted hospital options, treatment plan and indicative estimate." },
  { num: "03", title: "Visa & Travel Invitation", desc: "Hospital invitation letter and M-Visa documentation prepared for your travel." },
  { num: "04", title: "Arrival & Treatment", desc: "VIP airport reception, priority admission and dedicated clinical liaison." },
  { num: "05", title: "Luxury Recovery Stay", desc: "Private recuperation sanctuary with physiotherapy and family support." },
  { num: "06", title: "Follow-Up Care At Home", desc: "Continuity with your Indian specialist after you return home." },
];

const hospitalLogos = [
  { name: "Apollo Hospitals", logo: "/figma/hospitals/apollo.png" },
  { name: "Fortis Hospitals", logo: "/figma/hospitals/fortis.png" },
  { name: "Medanta The Medicity", logo: "/figma/hospitals/medanta.png" },
  { name: "Max Healthcare", logo: "/figma/hospitals/max.png" },
  { name: "Artemis Hospitals", logo: "/figma/hospitals/artemis.png" },
  { name: "Narayana Health", logo: "/figma/hospitals/narayana.png" },
  { name: "KIMS Hospitals", logo: "/figma/hospitals/kims.png" },
  { name: "Kokilaben Dhirubhai Ambani Hospital", logo: "/figma/hospitals/kokilaben.png" },
  { name: "Aster Medcity", logo: "/figma/hospitals/aster.png" },
  { name: "Rainbow Children's Hospital", logo: "/figma/hospitals/rainbow.png" },
];

const testimonials = [
  {
    quote: "“Every appointment, interpreter and airport transfer was handled calmly before we arrived.”",
    author: "M. Al-Mansoor",
    meta: "UAE · Cardiac Care",
    featured: false,
  },
  {
    quote:
      "“Their coordination team helped our family feel informed and cared for throughout the entire journey.”",
    author: "D. Henderson",
    meta: "United Kingdom · Oncology",
    featured: true,
  },
  {
    quote: "“One dedicated coordinator stayed with us from the first report review to recovery at home.”",
    author: "J. Ochieng",
    meta: "Kenya · Orthopaedics",
    featured: false,
  },
  {
    quote: "“Discreet, unhurried, and clinically thorough from day one in Delhi.”",
    author: "K. Al-Harthy",
    meta: "Oman · Neurosciences",
    featured: false,
  },
];

export default function Home() {
  return (
    <PublicFrame>
      {/* SECTION 1: HERO */}
      <section className="home-hero figma-hero">
        <div className="home-hero-image figma-hero-bg" />
        <div className="shell figma-hero-wrap">
          <div className="figma-hero-card">
            <h1>
              Crafting Your Exclusive
              <br />
              <em>Medical Journey.</em>
            </h1>
            <p>
              Personalised access to India&apos;s top JCI-accredited institutes, with privacy at every step. From expert
              medical care to exclusive transfers and luxury recovery stays, your dedicated concierge curates every
              detail around you.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/request-consultation">
                Begin Your Private Consultation <IconSquareCheck size={16} />
              </Link>
              <Link className="button button-ghost" href="/contact">
                <IconCalendar size={16} /> Speak to Your Concierge
              </Link>
            </div>
            <div className="hero-stats-grid">
              <div className="hero-stat gold">
                <strong>Premium</strong>
                <span>Aftercare Centres</span>
              </div>
              <div className="hero-stat green">
                <strong>Private</strong>
                <span>Personalised Care</span>
              </div>
              <div className="hero-stat navy">
                <strong>Elite</strong>
                <span>Hospitals &amp; Facilities</span>
              </div>
              <div className="hero-stat navy">
                <strong>24/7</strong>
                <span>Dedicated Escorts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE TICKER */}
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

      {/* SECTION 2: PERSONALIZED PATIENT CONCIERGE */}
      <section className="services-wrap figma-concierge">
        <div className="shell">
          <div className="center-heading" style={{ marginBottom: 40 }}>
            <div className="eyebrow">PERSONAL CONCIERGE</div>
            <h2>Personal Concierge Care at Every Step</h2>
            <p>
              Cross-border healthcare should never feel daunting. We eliminate every friction point with a dedicated
              clinical and personal chaperone team guarding your dignity, schedule, and recovery.
            </p>
          </div>
          <ConciergeCardsInteractive />
        </div>
      </section>

      {/* SECTION 3: TRAVEL & CARE */}
      <section className="section shell">
        <div className="section-heading row">
          <div>
            <div className="eyebrow">TRAVEL &amp; CARE</div>
            <h2>&ldquo;You Rest &amp; Recover, We Take Care of the Hassle&rdquo;</h2>
            <p style={{ color: "var(--muted)", marginTop: 10 }}>
              Every clinical, travel, and hospitality detail arranged seamlessly for international patients and families.
            </p>
          </div>
          <Link className="text-link" href="/international-patient-services">
            View all concierge services <IconArrowRight size={17} />
          </Link>
        </div>

        <div className="wg-grid">
          {whiteGloveCards.map((c) => (
            <article className="wg-card" key={c.title}>
              <div className="wg-photo" style={{ backgroundImage: `url(${c.img})` }}>
                <span>{c.tag}</span>
              </div>
              <div className="wg-body">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="records-banner">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span className="records-icon">
              <IconUpload size={20} />
            </span>
            <div>
              <strong>Need Help Preparing Medical Records?</strong>
              <span>Share your reports privately for a confidential pre-travel specialist review.</span>
            </div>
          </div>
          <Link href="/second-opinion" className="btn-navy-solid">
            Upload Reports Safely
          </Link>
        </div>
      </section>

      {/* SECTION 4: TREATMENTS & SPECIALTIES (12 GRID) */}
      <section className="specialty-section figma-specialties-band">
        <div className="shell">
          <div className="center-heading">
            <div className="eyebrow">TREATMENTS &amp; SPECIALTIES</div>
            <h2>Comprehensive Treatments &amp; Clinical Specialties</h2>
            <p>
              Delivered by globally trained department heads using the latest da Vinci Xi surgical robotics, CyberKnife,
              and Proton Beam radiotherapy.
            </p>
          </div>
          <div className="figma-spec-grid">
            {specialties.map((s) => (
              <Link href="/treatments" className="figma-spec-card" key={s.title}>
                <span className="figma-spec-icon">
                  <s.icon size={22} />
                </span>
                <h3>{s.title}</h3>
                <small>{s.sub}</small>
                <span>Click to know more →</span>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 34 }}>
            <Link href="/treatments" className="button button-ghost">
              Explore All Treatments &amp; Procedures <IconArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: YOUR MEDICAL JOURNEY, STEP-BY-STEP */}
      <section className="figma-journey-band">
        <div className="shell">
          <div className="figma-journey-head">
            <div className="eyebrow">HOW IT WORKS</div>
            <h2>Your Medical Journey, Step-by-Step</h2>
            <p>A calm, transparent pathway from your first enquiry to recovery back home.</p>
          </div>
          <JourneyStepsInteractive />
        </div>
      </section>

      {/* SECTION 6: TRUSTED HOSPITAL & DOCTOR NETWORK */}
      <section className="section shell">
        <div className="center-heading" style={{ marginBottom: 38 }}>
          <div className="eyebrow">ACCREDITED PARTNERS</div>
          <h2>Partnered with India&apos;s Foremost Accredited Centers of Excellence</h2>
          <p>
            We do not work with generic clinics. AarogyaElite holds binding VIP agreements with premier tertiary
            hospitals holding dual JCI (Joint Commission International) and NABH accreditations.
          </p>
        </div>

        <div className="hospital-network-label">
          <IconShieldCheck size={17} style={{ color: "var(--green)" }} />
          <span>10 Prestigious Super-Speciality Hospital Networks</span>
        </div>

        <div className="hospital-logo-grid">
          {hospitalLogos.map((h) => (
            <div className="hospital-logo-tile" key={h.name}>
              <img src={h.logo} alt={h.name} />
            </div>
          ))}
        </div>

        <div className="network-split">
          <div className="network-box">
            <h4>
              <IconSparkles size={17} style={{ color: "var(--green)" }} /> 2 Luxury Holistic Wellness &amp; Retreats
            </h4>
            <div className="network-subgrid">
              <div>
                <strong>Pema Wellness</strong>
                <span>Visakhapatnam • Post-surgical Ayurvedic recovery, restorative yoga, and clean healing.</span>
              </div>
              <div>
                <strong>Somatheeram Ayurveda Village</strong>
                <span>Keralam • Integrative medical sanctuary favored by global royalty and executive leaders.</span>
              </div>
            </div>
          </div>
          <div className="network-box">
            <h4>
              <IconSparkles size={17} style={{ color: "var(--green)" }} /> 2 Premier Cosmetic &amp; Dental Centers
            </h4>
            <div className="network-subgrid">
              <div>
                <strong>Clove Dental Elite</strong>
                <span>India&apos;s largest sterile dental network • Swiss implantology and 3D digital smile design.</span>
              </div>
              <div>
                <strong>Cocoona Centre for Aesthetic</strong>
                <span>New Delhi • Advanced facial aesthetics, body sculpting, and reconstructive plastic surgery.</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 32 }}>
          <Link href="/hospitals" className="btn-navy-solid">
            Explore All Partner Hospitals <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* SECTION 7: PATIENT STORIES (CENTER-DARK SPOTLIGHT LOOP) */}
      <section className="stories-band figma-stories-cream">
        <div className="shell center-heading">
          <span className="eyebrow" style={{ marginBottom: 10 }}>PATIENT PERSPECTIVES</span>
          <h2>Personal attention. Lasting impressions.</h2>
          <p>The quiet reassurance of having someone by your side.</p>
        </div>
        <StoriesMarqueeInteractive />
      </section>

      {/* SECTION 8: FINAL CONVERSION */}
      <CtaBand />
    </PublicFrame>
  );
}
