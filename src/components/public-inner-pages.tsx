"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { IconArrowRight, IconCheck, IconSearch } from "@tabler/icons-react";
import { CtaBand, InnerHero, PublicFrame, QuickActionBar, TickerBar } from "@/components/public-site";
import { StoriesMarqueeInteractive } from "@/components/homepage-client";
import { HOSPITALITY_DETAILS, usePublicState } from "@/components/public-state";

export function AboutPage() {
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="About Us"
        eyebrow="OUR PURPOSE"
        title="A more personal way to access care."
        intro="Specialist healthcare in India, thoughtfully coordinated around you and the people who matter most."
        image="/figma/about-hero.png"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">OUR ROLE</div>
          <h2>Your advocate in the practical details.</h2>
          <p style={{ color: "var(--muted)", marginTop: 10 }}>
            AarogyaElite is a medical concierge and facilitator, not a hospital. We help you navigate clinical access
            and the experience around it.
          </p>
        </div>
        <div className="feature-grid">
          {[
            ["01", "Clinical access", "Report coordination, specialist introductions and consultation scheduling."],
            ["02", "Personal logistics", "Travel guidance, arrival planning, language preferences and stays."],
            ["03", "Continuity of support", "A point of contact for records, appointments and follow-up coordination."],
          ].map(([n, t, d]) => (
            <article className="feature-card" key={t}>
              <span className="feature-number">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "#f5f2e9", padding: "84px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">OUR PRINCIPLES</div>
            <h2>Thoughtful by design.</h2>
          </div>
          <div className="feature-grid">
            {[
              ["01", "Attention, not volume", "A personal conversation before a proposed pathway."],
              ["02", "Discretion, not display", "Your sharing preferences guide how we coordinate your journey."],
              ["03", "Clarity, not promises", "Understand scope, responsibilities and estimates before deciding."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={t}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">COORDINATION APPROACH</div>
          <h2>We connect the people around your care.</h2>
        </div>
        <div className="feature-grid">
          {[
            ["01", "You & your family", "Your goals, cultural preferences and practical priorities shape the brief."],
            ["02", "Your coordinator", "Helps organise communication, records and the agreed itinerary."],
            ["03", "Your clinical team", "Assesses suitability, recommends treatment and provides medical care."],
          ].map(([n, t, d]) => (
            <article className="feature-card" key={t}>
              <span className="feature-number">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "#eef5f3", padding: "72px 0" }}>
        <div className="shell">
          <div className="eyebrow">CARE BOUNDARIES</div>
          <h2 style={{ font: "500 34px/1.15 var(--serif)", color: "var(--navy)", margin: "0 0 12px" }}>
            An important distinction.
          </h2>
          <p style={{ maxWidth: 740, color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>
            Medical advice, eligibility and outcomes are the responsibility of the treating clinicians. Hospital
            availability, travel permissions and service arrangements must be confirmed for your individual case.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "#f5f2e9", padding: "78px 0" }}>
        <div className="shell">
          <div className="eyebrow">NEXT STEP</div>
          <h2 style={{ font: "500 38px/1.12 var(--serif)", color: "var(--navy)", margin: "0 0 12px" }}>
            Let us understand what matters to you.
          </h2>
          <p style={{ maxWidth: 600, color: "var(--muted)", lineHeight: 1.7, margin: "0 0 24px" }}>
            Begin with a private conversation. There is no need to have every answer ready.
          </p>
          <Link className="button" href="/request-consultation">
            Talk to a Patient Coordinator <IconArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicFrame>
  );
}

const SPECIALTY_DIRECTORY = [
  { num: "01", title: "Cardiac care", desc: "Heart and vascular assessment, cardiac surgery and ongoing cardiology follow-up.", cta: "Discuss cardiac care" },
  { num: "02", title: "Oncology", desc: "Diagnostic review, medical, surgical and radiation oncology planning.", cta: "Discuss oncology" },
  { num: "03", title: "Orthopaedics", desc: "Joint, bone and mobility concerns, including rehabilitation planning.", cta: "Discuss orthopaedics" },
  { num: "04", title: "Neurosciences", desc: "Neurology, spine and neurosurgical assessment pathways.", cta: "Discuss neurosciences" },
  { num: "05", title: "Organ transplantation", desc: "Assessment coordination subject to medical, donor and regulatory criteria.", cta: "Discuss eligibility" },
  { num: "06", title: "Fertility & reproductive care", desc: "Individualised fertility assessment and treatment discussions.", cta: "Discuss fertility care" },
  { num: "07", title: "Dental care", desc: "Restorative dentistry, implants and planned oral rehabilitation.", cta: "Discuss dental care" },
  { num: "08", title: "Aesthetic & reconstructive care", desc: "Consultation-led assessment, informed consent and recovery planning.", cta: "Discuss your goals" },
  { num: "09", title: "Other specialist needs", desc: "Ask about gastrointestinal, eye, kidney or paediatric care.", cta: "Ask a coordinator" },
];

export function SpecialtiesPage() {
  const [query, setQuery] = useState("");
  const filtered = SPECIALTY_DIRECTORY.filter(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Specialties"
        eyebrow="CLINICAL SPECIALTIES"
        title="The right expertise. A clearer path forward."
        intro="Explore specialist care with a coordinator who helps you match your diagnosis with the appropriate clinical team."
        ctaLabel="Find my specialist"
        ctaHref="/doctors"
        image="/figma/treatments/ddafbb170115bc179562e07b5406c844d9dd3c11.png"
      />
      <section className="section shell">
        <div className="section-heading row">
          <div>
            <div className="eyebrow">SPECIALTY DIRECTORY</div>
            <h2>Explore the expertise your care may need.</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>
              Not sure which specialty to choose? Share your diagnosis or symptoms with our desk.
            </p>
          </div>
          <label className="filter-search-box">
            <IconSearch size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter specialties..."
            />
          </label>
        </div>

        <div className="feature-grid">
          {filtered.map((s) => (
            <article className="feature-card" key={s.num}>
              <span className="feature-number">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div style={{ display: "flex", gap: 14, marginTop: 18, flexWrap: "wrap" }}>
                <Link className="text-link" href={`/treatment-estimate?procedure=${encodeURIComponent(s.title)}`}>
                  {s.cta} <IconArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "#f5f2e9", padding: "80px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">CARE APPROACH</div>
            <h2>A specialty is the starting point—not the whole plan.</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>
              Your medical history, current reports and personal goals help a clinical team advise on suitable next steps.
            </p>
          </div>
          <div className="feature-grid">
            {[
              ["01", "Review the context", "Gather diagnosis, relevant records and previous treatment details."],
              ["02", "Meet the right team", "Coordinate a consultation with a relevant clinical discipline."],
              ["03", "Consider your options", "Discuss benefits, alternatives, risks and practical requirements."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" style={{ padding: "70px 0" }}>
        <div className="eyebrow">QUESTIONS</div>
        <h2 style={{ font: "500 36px/1.15 var(--serif)", color: "var(--navy)", margin: "0 0 12px" }}>
          Before choosing a treatment.
        </h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.7, maxWidth: 820, margin: 0 }}>
          Who will lead my care? What alternatives should I consider? What will recovery involve? Can follow-up be
          coordinated with my doctor at home?
        </p>
      </section>

      <section className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="eyebrow">NEXT STEP</div>
          <h2 style={{ font: "500 38px/1.12 var(--serif)", color: "var(--navy)", margin: "0 0 10px" }}>
            Unsure where to begin?
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: "0 0 22px" }}>
            A coordinator can help direct your enquiry to the appropriate specialty.
          </p>
          <Link className="button" href="/request-consultation">
            Get a Free Consultation <IconArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicFrame>
  );
}

const HOSPITAL_CITIES = [
  { num: "01", city: "Delhi NCR", desc: "Consider your treatment location alongside airport access, family suites and specialist centres.", specialties: ["Cardiac care", "Oncology", "Orthopaedics", "Neurosciences"] },
  { num: "02", city: "Mumbai", desc: "Discuss clinical requirements, travel connections and coastal recovery residences.", specialties: ["Oncology", "Cardiac care", "Aesthetic & reconstructive"] },
  { num: "03", city: "Chennai", desc: "Plan hospital access and accommodation with practical proximity to transplant & cardiac hubs.", specialties: ["Organ transplantation", "Cardiac care", "Oncology"] },
  { num: "04", city: "Bengaluru", desc: "Align specialist availability with your preferred rehabilitation stay and quiet green setting.", specialties: ["Orthopaedics", "Neurosciences", "Dental care"] },
  { num: "05", city: "Hyderabad", desc: "Compare clinical options and the practicalities of a suitable stay for extended care.", specialties: ["Gastroenterology", "Oncology", "Orthopaedics"] },
  { num: "06", city: "Other destinations", desc: "Your clinical needs come first; ask which location may suit your case.", specialties: ["Kochi", "Pune", "Vellore"] },
];

export function HospitalsPage() {
  const [cityFilter, setCityFilter] = useState("All");
  const [specFilter, setSpecFilter] = useState("All");
  const [stayPref, setStayPref] = useState("Private room & family suite");

  const visible = HOSPITAL_CITIES.filter((c) => {
    if (cityFilter !== "All" && c.city !== cityFilter) return false;
    if (specFilter !== "All" && !c.specialties.some((s) => s.toLowerCase().includes(specFilter.toLowerCase()))) return false;
    return true;
  });

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Hospitals"
        eyebrow="HOSPITAL COORDINATION"
        title="A hospital selected around your needs."
        intro="Your diagnosis, clinical priorities and personal preferences shape the shortlist we prepare for your case."
        ctaLabel="Request a hospital shortlist"
        ctaHref="/request-consultation"
        image="/figma/pages/hospital-coordination.png"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">HOSPITAL FINDER</div>
          <h2>Begin with your priorities.</h2>
        </div>
        <div className="finder-bar">
          <label>
            01 · Specialty
            <select value={specFilter} onChange={(e) => setSpecFilter(e.target.value)}>
              <option value="All">All specialties</option>
              <option value="Cardiac">Cardiac care</option>
              <option value="Oncology">Oncology</option>
              <option value="Orthopaedics">Orthopaedics</option>
              <option value="Neurosciences">Neurosciences</option>
              <option value="Organ">Organ transplantation</option>
              <option value="Dental">Dental care</option>
            </select>
          </label>
          <label>
            02 · Preferred city
            <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}>
              <option value="All">Any city in India</option>
              {HOSPITAL_CITIES.map((c) => (
                <option key={c.city} value={c.city}>{c.city}</option>
              ))}
            </select>
          </label>
          <label>
            03 · Stay preferences
            <select value={stayPref} onChange={(e) => setStayPref(e.target.value)}>
              <option>Private room &amp; family suite</option>
              <option>Wheelchair / step-free access</option>
              <option>Near recovery residence</option>
            </select>
          </label>
          <Link
            href={`/request-consultation?specialty=${encodeURIComponent(specFilter === "All" ? "Hospital shortlist" : specFilter)}`}
            className="button"
            style={{ alignSelf: "end" }}
          >
            Request personalised options →
          </Link>
        </div>

        <div className="section-heading" style={{ marginTop: 48 }}>
          <div className="eyebrow">DESTINATION OPTIONS</div>
          <h2>Choose the setting around your care.</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            City suggestions are planning directions, not confirmed availability. Final suitability is confirmed per case.
          </p>
        </div>
        <div className="feature-grid">
          {visible.map((c) => (
            <article className="feature-card" key={c.city}>
              <span className="feature-number">{c.num}</span>
              <h3>{c.city}</h3>
              <p>{c.desc}</p>
              <ul>
                {c.specialties.map((s) => (
                  <li key={s}>
                    <IconCheck size={15} /> {s}
                  </li>
                ))}
              </ul>
              <Link className="text-link" style={{ marginTop: 14 }} href="/request-consultation">
                Explore options →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "#f5f2e9", padding: "80px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">SELECTION CRITERIA</div>
            <h2>What belongs in a considered shortlist.</h2>
          </div>
          <div className="feature-grid">
            {[
              ["01", "Clinical suitability", "Relevant specialty team, proposed pathway and facilities for your case."],
              ["02", "Verified information", "Confirm clinician credentials and facility-specific accreditations before deciding."],
              ["03", "Practical fit", "Consultation dates, itemised estimates, language needs and aftercare arrangements."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" style={{ padding: "72px 0" }}>
        <div className="eyebrow">YOUR SHORTLIST</div>
        <h2 style={{ font: "500 36px/1.15 var(--serif)", color: "var(--navy)", margin: "0 0 12px" }}>
          A useful comparison, not a ranking.
        </h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.7, maxWidth: 740, margin: "0 0 22px" }}>
          Your proposed shortlist should identify the facility and clinician, why each option is relevant, what is
          included, what remains uncertain and what to ask next.
        </p>
        <Link className="button" href="/request-consultation">
          Request my hospital shortlist <IconArrowRight size={16} />
        </Link>
      </section>

      <section className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="eyebrow">NEXT STEP</div>
          <h2 style={{ font: "500 38px/1.12 var(--serif)", color: "var(--navy)", margin: "0 0 10px" }}>
            Let clinical fit lead the decision.
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: "0 0 22px" }}>
            Share your reports and preferences for a case-specific discussion.
          </p>
          <Link className="button" href="/request-consultation">
            Talk to a Patient Coordinator <IconArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicFrame>
  );
}

const CLINICAL_TEAMS = [
  { num: "01", specialty: "Cardiac care", title: "Cardiac specialist team", desc: "For a diagnosis review, treatment discussion or planned surgical assessment.", cta: "Request cardiac consultation" },
  { num: "02", specialty: "Oncology", title: "Oncology specialist team", desc: "For a case review and discussion of medical, surgical or radiation options.", cta: "Request oncology consultation" },
  { num: "03", specialty: "Orthopaedics", title: "Orthopaedic specialist team", desc: "For joint, spine and mobility-related assessment questions.", cta: "Request orthopaedic consultation" },
  { num: "04", specialty: "Neurosciences", title: "Neuroscience specialist team", desc: "For neurology, neuro-navigation and spine surgical evaluation.", cta: "Request neuroscience consultation" },
];

export function DoctorsPage() {
  const [specialty, setSpecialty] = useState("All");
  const [format, setFormat] = useState("Video consultation");
  const [lang, setLang] = useState("English + Interpreter if needed");

  const visible = specialty === "All" ? CLINICAL_TEAMS : CLINICAL_TEAMS.filter((t) => t.specialty === specialty);

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Doctors"
        eyebrow="SPECIALIST ACCESS"
        title="Clinical confidence starts with a conversation."
        intro="We coordinate introductions to relevant specialist teams based on your diagnosis, reports and consultation preferences."
        ctaLabel="Find my specialist"
        ctaHref="/request-consultation"
        image="/figma/pages/specialist-access.png"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">SPECIALIST FINDER</div>
          <h2>Help us understand the expertise you need.</h2>
        </div>
        <div className="finder-bar">
          <label>
            01 · Clinical specialty
            <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
              <option value="All">Choose a specialty</option>
              {CLINICAL_TEAMS.map((t) => (
                <option key={t.specialty} value={t.specialty}>{t.specialty}</option>
              ))}
            </select>
          </label>
          <label>
            02 · Consultation format
            <select value={format} onChange={(e) => setFormat(e.target.value)}>
              <option>Video consultation</option>
              <option>In-person consultation in India</option>
              <option>Written second opinion</option>
            </select>
          </label>
          <label>
            03 · Language &amp; timing
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              <option>English + Interpreter if needed</option>
              <option>Arabic interpreter</option>
              <option>Russian interpreter</option>
              <option>French interpreter</option>
            </select>
          </label>
          <Link href="/request-consultation" className="button" style={{ alignSelf: "end" }}>
            Request specialist matching →
          </Link>
        </div>

        <div className="section-heading" style={{ marginTop: 48 }}>
          <div className="eyebrow">CLINICAL TEAMS</div>
          <h2>Choose by clinical need, not by a headline.</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Named doctor profiles are shared with your case shortlist after credential verification and availability checks.
          </p>
        </div>
        <div className="feature-grid">
          {visible.map((t) => (
            <article className="feature-card" key={t.num}>
              <span className="feature-number">{t.num}</span>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
              <Link className="text-link" style={{ marginTop: 14 }} href={`/request-consultation?specialty=${encodeURIComponent(t.specialty)}`}>
                {t.cta} →
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">CONSULTATION PREPARATION</div>
            <h2>Make the most of your specialist conversation.</h2>
          </div>
          <div className="feature-grid">
            {[
              ["01", "Bring the context", "Recent reports, scan summaries, medication list and previous treatment history."],
              ["02", "Ask informed questions", "Clarify expected hospital stay, recovery timeline and non-surgical alternatives."],
              ["03", "Include family or local doctor", "Your coordinator can share the consultation summary for continuity back home."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

const PROCEDURE_PATHWAYS = [
  { num: "01", area: "Cardiac", title: "Coronary artery bypass", desc: "Discuss assessment, surgical approach, inpatient care and cardiac rehabilitation.", action: "Request a clinical review", href: "/second-opinion" },
  { num: "02", area: "Orthopaedics", title: "Joint replacement", desc: "Consider suitability, implant choices, mobility support and recovery milestones.", action: "Discuss joint care", href: "/treatment-estimate?procedure=Joint%20replacement" },
  { num: "03", area: "Oncology", title: "Cancer treatment planning", desc: "Explore a multidisciplinary review of diagnosis, staging and targeted therapy.", action: "Request Second Opinion", href: "/second-opinion" },
  { num: "04", area: "Neurosciences", title: "Spine procedures", desc: "Discuss symptoms, imaging, non-surgical alternatives and minimally invasive care.", action: "Discuss spine care", href: "/treatment-estimate?procedure=Spine%20procedures" },
  { num: "05", area: "Dental", title: "Dental implants", desc: "Review oral assessment, staged visits, healing intervals and restorative planning.", action: "Discuss dental care", href: "/treatment-estimate?procedure=Dental%20implants" },
];

export function MedicalProceduresPage() {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All");

  const visible = PROCEDURE_PATHWAYS.filter((p) => {
    if (area !== "All" && p.area !== area) return false;
    if (search.trim() && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.desc.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Medical Procedures"
        eyebrow="MEDICAL PROCEDURES"
        title="Understand the procedure. Consider the whole journey."
        intro="Explore common care pathways, questions to ask and the support coordinated around your stay."
        ctaLabel="Get a Treatment Estimate"
        ctaHref="/treatment-estimate"
        image="/figma/treatments/ddafbb170115bc179562e07b5406c844d9dd3c11.png"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">PROCEDURE FINDER</div>
          <h2>Find a procedure or describe your need.</h2>
        </div>
        <div className="finder-bar">
          <label>
            01 · Procedure or condition
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or diagnosis" />
          </label>
          <label>
            02 · Clinical area
            <select value={area} onChange={(e) => setArea(e.target.value)}>
              <option value="All">All specialties</option>
              <option value="Cardiac">Cardiac</option>
              <option value="Orthopaedics">Orthopaedics</option>
              <option value="Oncology">Oncology</option>
              <option value="Neurosciences">Neurosciences</option>
              <option value="Dental">Dental</option>
            </select>
          </label>
          <Link href="/request-consultation" className="button button-ghost" style={{ alignSelf: "end" }}>
            Not sure? Ask for help →
          </Link>
        </div>

        <div className="section-heading" style={{ marginTop: 48 }}>
          <div className="eyebrow">PROCEDURE PATHWAYS</div>
          <h2>Explore common treatment discussions.</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Examples of care pathways—not a recommendation or guarantee of suitability.
          </p>
        </div>
        <div className="feature-grid">
          {visible.map((p) => (
            <article className="feature-card" key={p.num}>
              <span className="feature-number">{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
                <Link className="text-link" href={p.href}>
                  {p.action} →
                </Link>
                <Link style={{ fontSize: 13, color: "var(--green)", fontWeight: 600 }} href={`/treatment-estimate?procedure=${encodeURIComponent(p.title)}`}>
                  Estimate
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

export function CountriesPage() {
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Countries We Serve"
        eyebrow="INTERNATIONAL PATIENTS"
        title="Across borders. Always personal."
        intro="Support for patients and families from the Middle East, Africa, CIS countries, Europe and North America."
        ctaLabel="Plan my journey"
        ctaHref="/request-consultation"
        image="/figma/pages/international-patients.png"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">REGIONAL SUPPORT</div>
          <h2>A welcoming experience, wherever home is.</h2>
        </div>
        <div className="feature-grid">
          {[
            ["01", "Middle East", "For patients from Saudi Arabia, UAE, Oman and neighbouring countries, including Arabic-speaking coordination."],
            ["02", "Africa", "For patients from Kenya, Nigeria and across the continent, with visa and family stay support."],
            ["03", "CIS countries", "For patients from Kazakhstan, Uzbekistan and neighbouring nations with Russian language assistance."],
            ["04", "UK & Europe", "Coordinate records, consultation times and continuity with your local clinical team."],
            ["05", "North America", "Plan longer-distance travel, local time zones and post-treatment recovery stays."],
            ["06", "Other countries", "Share your nationality and country of residence so we can confirm practical travel steps."],
          ].map(([n, t, d]) => (
            <article className="feature-card" key={n}>
              <span className="feature-number">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">YOUR PREFERENCES</div>
            <h2>Care that considers the details.</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>
              Nationality and residence both matter. Visa eligibility, documentation and entry rules depend on your passport and origin.
            </p>
          </div>
          <div className="feature-grid">
            {[
              ["01", "Communication", "Preferred language, contact method and a suitable time zone for updates."],
              ["02", "Family & culture", "Accompanying guests, dietary needs and faith-related preferences."],
              ["03", "Practical needs", "Mobility, accessibility, treatment dates and stay preferences."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

export function VisaAssistancePage() {
  const { setDrawer } = usePublicState();
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Visa Assistance"
        eyebrow="PRE-TRAVEL SUPPORT"
        title="Visa guidance, without the guesswork."
        intro="Practical coordination for your medical travel documentation, supporting hospital letters and arrival readiness."
        ctaLabel="Request visa assistance"
        ctaHref="/request-consultation"
        image="/figma/pages/international-patients.png"
      />
      <section className="section shell">
        <div className="section-heading row">
          <div>
            <div className="eyebrow">VISA SUPPORT</div>
            <h2>Guidance and coordination. Not a visa guarantee.</h2>
          </div>
          <button type="button" className="button button-ghost" onClick={() => setDrawer({ type: "hospitality", id: "visa" })}>
            View Medical Visa Concierge Details
          </button>
        </div>
        <div className="feature-grid">
          {[
            ["01", "Understand the route", "Discuss your nationality, residence, travel purpose and whether accompanying family need attendant visas."],
            ["02", "Coordinate hospital documents", "Request relevant appointment or invitation documents from the treating hospital once care is confirmed."],
            ["03", "Prepare the application", "Organise a checklist and direct you to the relevant official embassy or e-Medical Visa portal."],
          ].map(([n, t, d]) => (
            <article className="feature-card" key={n}>
              <span className="feature-number">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">DOCUMENT CHECKLIST</div>
            <h2>Prepare the essentials.</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>
              This is a planning checklist. Your embassy, consulate or official visa portal confirms current requirements.
            </p>
          </div>
          <div className="feature-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {[
              ["01", "Identity & travel details", "Current passport validity, application information and photos in the required format."],
              ["02", "Medical purpose", "Relevant clinical reports and the hospital's supporting appointment or invitation letter."],
              ["03", "Accompanying family", "Attendant details, relationship evidence and the correct medical attendant category."],
              ["04", "Additional requirements", "Financial evidence, travel details or country-specific forms requested by authorities."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <div className="records-banner" style={{ marginTop: 28 }}>
            <div>
              <strong>A few details worth protecting.</strong>
              <span>Do not book non-refundable travel based on a processing estimate before your visa is granted.</span>
            </div>
            <Link href="/request-consultation" className="btn-navy-solid">
              Ask About Visa Support →
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

export function TravelAccommodationPage() {
  const { setDrawer } = usePublicState();
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Travel & Accommodation"
        eyebrow="TRAVEL & ACCOMMODATION"
        title="Feel considered. Before you even arrive."
        intro="Private transfers, comfortable stays and thoughtful details arranged around your clinical schedule and accompanying family."
        ctaLabel="Plan my stay"
        ctaHref="/request-consultation"
        image="/figma/pages/hospital-coordination.png"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">STAY OPTIONS</div>
          <h2>A considered place to recover.</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Accommodation suggestions depend on clinical advice, mobility needs and preferred distance from the hospital.
          </p>
        </div>
        <div className="wg-grid">
          {[
            ["01", "Private hotel stays", "A calm setting, with room preferences and convenient access to your hospital.", "stays", "/figma/pages/hotel-stays.png"],
            ["02", "Serviced residences", "Space for accompanying family and the flexibility of a private kitchen.", "stays", "/figma/pages/hospital-coordination.png"],
            ["03", "Recovery-focused stays", "Explore a quieter setting when your clinical team confirms you are ready for discharge.", "cultural", "/figma/pages/recovery-stays.png"],
          ].map(([n, t, d, id, img]) => (
            <article className="wg-card" key={t}>
              <div className="wg-photo" style={{ backgroundImage: `url(${img})` }} />
              <div className="wg-body" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <span className="feature-number" style={{ marginBottom: 6 }}>{n}</span>
                <h3>{t}</h3>
                <p style={{ marginBottom: 16 }}>{d}</p>
                <button type="button" className="card-drawer-link green" style={{ marginTop: "auto" }} onClick={() => setDrawer({ type: "hospitality", id })}>
                  View hospitality details →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">ARRIVAL &amp; HOSPITALITY CONCIERGE</div>
            <h2>From arrival to family comforts.</h2>
          </div>
          <div className="feature-grid">
            {HOSPITALITY_DETAILS.map((h, i) => (
              <article className="feature-card" key={h.id}>
                <span className="feature-number">0{i + 1}</span>
                <h3>{h.title}</h3>
                <p>{h.description}</p>
                <button type="button" className="card-drawer-link green" style={{ marginTop: 12 }} onClick={() => setDrawer({ type: "hospitality", id: h.id })}>
                  Learn more →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

export function PatientStoriesPage() {
  const [showForm, setShowForm] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);

  function submitFeedback(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedbackSent(true);
  }

  return (
    <PublicFrame>
      <section className="page-hero figma-inner-hero">
        <div
          className="hero-photo"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(247,246,242,.97) 0%,rgba(247,246,242,.88) 46%,rgba(247,246,242,.24) 85%), url(/figma/pages/patient-journey.png)`,
          }}
        />
        <div className="shell hero-copy">
          <div className="inner-breadcrumb">HOME &nbsp;/&nbsp; Patient Stories</div>
          <div className="eyebrow">PATIENT EXPERIENCES</div>
          <h1>Every journey is personal. Every story belongs to you.</h1>
          <p>A considered space for patient perspectives, family experiences and the details of care beyond the clinic.</p>
          <div className="hero-actions">
            <a
              className="button"
              href="#share-feedback"
              onClick={() => setShowForm(true)}
            >
              Share your experience <IconArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <TickerBar />

      <section className="stories-band figma-stories-cream">
        <div className="shell center-heading">
          <div className="eyebrow" style={{ marginBottom: 10 }}>PATIENT PERSPECTIVES</div>
          <h2>Personal attention. Lasting impressions.</h2>
          <p>The quiet reassurance of having someone by your side.</p>
        </div>
        <StoriesMarqueeInteractive />
      </section>

      <QuickActionBar />

      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">STORY THEMES</div>
          <h2>The moments that matter beyond treatment.</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Patient stories will appear here only with permission and verified context. No testimonials or outcomes are invented in this design.
          </p>
        </div>
        <div className="wg-grid">
          {[
            {
              img: "/figma/pages/specialist-access.png",
              title: "Making the first decision",
              desc: "Questions families often ask when considering cross-border care.",
              cta: "Read our patient journey →",
              href: "/patient-journey",
            },
            {
              img: "/figma/pages/story-home-away.png",
              title: "Feeling at home, away from home",
              desc: "The role of language, family support and a thoughtful place to stay.",
              cta: "Explore travel support →",
              href: "/travel-accommodation",
            },
            {
              img: "/figma/pages/patient-journey.png",
              title: "Returning with a follow-up plan",
              desc: "How records and an agreed care plan support continuity at home.",
              cta: "Explore aftercare →",
              href: "/patient-journey",
            },
          ].map((t) => (
            <article className="wg-card" key={t.title}>
              <div className="wg-photo" style={{ backgroundImage: `url(${t.img})` }} />
              <div className="wg-body" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <h3>{t.title}</h3>
                <p style={{ marginBottom: 14 }}>{t.desc}</p>
                <Link className="text-link" style={{ marginTop: "auto", fontSize: 13 }} href={t.href}>
                  {t.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)", padding: "76px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">CONSENT AND PRIVACY</div>
            <h2>Your experience. Your choice.</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>
              Sharing feedback is optional and does not affect coordination support. Publication requires separate permission for your words, name, photographs and medical details.
            </p>
          </div>
          <div className="feature-grid">
            {[
              ["01", "Choose what to share", "Discuss anonymity, details to omit and who may be identified."],
              ["02", "Review before publication", "Approve the final wording and images before a story goes live."],
              ["03", "Understand the context", "Every experience is individual and does not predict another patient's outcome."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="share-feedback" className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="eyebrow">SHARE YOUR EXPERIENCE</div>
          <h2 style={{ font: "500 38px/1.15 var(--serif)", color: "var(--navy)", margin: "0 0 12px" }}>
            What would you like us to know?
          </h2>
          <p style={{ color: "var(--muted)", margin: "0 0 22px", maxWidth: 640 }}>
            Send private service feedback or express interest in sharing a story. A coordinator will explain the consent process.
          </p>
          {!showForm ? (
            <button type="button" className="button" onClick={() => setShowForm(true)}>
              Share private feedback →
            </button>
          ) : feedbackSent ? (
            <div className="success-card" style={{ margin: 0 }}>
              <span><IconCheck /></span>
              <h2>Thank you for your feedback.</h2>
              <p>Your note has been recorded privately. Nothing is published without separate written consent.</p>
              <button type="button" className="button" onClick={() => { setFeedbackSent(false); setShowForm(false); }}>Close</button>
            </div>
          ) : (
            <form className="enquiry-form" style={{ maxWidth: 640 }} onSubmit={submitFeedback}>
              <div className="form-grid">
                <label>Your name or initials<input required placeholder="e.g. P. A." /></label>
                <label>Country<input required placeholder="e.g. UAE" /></label>
              </div>
              <label>Your reflection<textarea required rows={4} placeholder="Share what was most helpful during your coordination journey." /></label>
              <label className="consent"><input type="checkbox" required /><span>I understand this feedback is private unless I separately sign a publication consent form.</span></label>
              <button className="button form-submit" type="submit">Share private feedback →</button>
            </form>
          )}
        </div>
      </section>

      <section className="section" style={{ background: "#fff", padding: "72px 0" }}>
        <div className="shell">
          <div className="eyebrow">NEXT STEP</div>
          <h2 style={{ font: "500 36px/1.15 var(--serif)", color: "var(--navy)", margin: "0 0 10px" }}>
            Prefer a personal conversation?
          </h2>
          <p style={{ color: "var(--muted)", margin: "0 0 20px" }}>
            Ask your own questions about what a supported journey could look like.
          </p>
          <Link href="/request-consultation" className="button">
            Talk to a Patient Coordinator →
          </Link>
        </div>
      </section>
    </PublicFrame>
  );
}

const INSIGHTS_LIST = [
  {
    tag: "PREPARATION",
    readTime: "3 MIN READ",
    title: "Preparing for a second opinion",
    desc: "What to gather, what to ask and why a clear clinical question helps specialists respond faster.",
    body: [
      "A clear second opinion starts with readable recent imaging, pathology summaries, and a short timeline of treatments already completed.",
      "Before sending records, remove unrelated financial or identity documents and ensure scan reports are exported in high-resolution PDF, JPG, or PNG formats.",
    ],
  },
  {
    tag: "ESTIMATES",
    readTime: "4 MIN READ",
    title: "Reading a treatment estimate",
    desc: "Understand inclusions, exclusions, billing currency and why clinical assessment confirms final scope.",
    body: [
      "An indicative treatment estimate separates hospital and clinician fees from travel, stay, and coordination arrangements.",
      "Always check what happens if an inpatient stay extends or if additional diagnostic tests are recommended after in-person examination.",
    ],
  },
  {
    tag: "LOGISTICS",
    readTime: "4 MIN READ",
    title: "Planning travel around treatment",
    desc: "Why clinical advice should guide your schedule and return flight timing.",
    body: [
      "Avoid confirming non-refundable return flights until your treating surgical team confirms fit-to-fly clearance.",
      "Visa timelines, recovery buffer days, and post-discharge checkups should all be built into the itinerary.",
    ],
  },
  {
    tag: "FAMILY SUPPORT",
    readTime: "3 MIN READ",
    title: "Travelling with a family member",
    desc: "A practical look at attendant visas, nearby stays and language preferences.",
    body: [
      "Medical Attendant Visas allow up to two accompanying family members to travel alongside the patient.",
      "Serviced residences with kitchenettes near the treating hospital help families manage long stays comfortably.",
    ],
  },
  {
    tag: "CONSULTATIONS",
    readTime: "3 MIN READ",
    title: "Preparing for a video consultation",
    desc: "Organise reports, medication lists and the questions you want to prioritise.",
    body: [
      "Join 10 minutes early with your coordinator and interpreter so audio, translation, and scan sharing work smoothly.",
    ],
  },
  {
    tag: "AFTERCARE",
    readTime: "3 MIN READ",
    title: "Your discharge information",
    desc: "The records and follow-up details worth discussing before flying home.",
    body: [
      "Ensure translated discharge summaries, medication schedules, and scheduled tele-monitoring dates are in your dossier before departure.",
    ],
  },
];

export function InsightsPage() {
  const { setDrawer } = usePublicState();
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Medical Insights"
        eyebrow="MEDICAL INSIGHTS"
        title="Perspective for a better-informed journey."
        intro="Practical reading to help you prepare, compare options and ask clearer questions at every stage."
        ctaLabel="Explore the insights"
        ctaHref="#insight-library"
        image="/figma/pages/specialist-access.png"
      />
      <section className="section shell">
        <div className="records-banner" style={{ background: "#fff", border: "1px solid var(--line)", padding: 28 }}>
          <div>
            <div className="eyebrow">FEATURED INSIGHT · PLANNING YOUR CARE · 4 MIN READ</div>
            <h2 style={{ font: "500 32px/1.15 var(--serif)", color: "var(--navy)", margin: "0 0 8px" }}>
              Before you choose a hospital abroad.
            </h2>
            <p style={{ margin: 0, color: "var(--muted)", maxWidth: 640 }}>
              Seven questions worth asking: Who will lead your care? What are the alternatives? What does the recovery timeline look like?
            </p>
          </div>
          <button
            type="button"
            className="button"
            onClick={() =>
              setDrawer({
                type: "insight",
                tag: "PLANNING YOUR CARE",
                readTime: "4 MIN READ",
                title: "Before you choose a hospital abroad: Seven questions worth asking",
                body: [
                  "1. Which specialist department head will personally review and lead my case?",
                  "2. Are there non-surgical or minimally invasive alternatives to compare?",
                  "3. What is the expected inpatient stay, recovery duration in India, and fit-to-fly milestone?",
                  "4. How are hospital charges, diagnostics, and coordination fees separated on the estimate?",
                ],
              })
            }
          >
            Read the checklist →
          </button>
        </div>

        <div id="insight-library" className="section-heading" style={{ marginTop: 48 }}>
          <div className="eyebrow">INSIGHT LIBRARY</div>
          <h2>Practical reading for every stage.</h2>
        </div>
        <div className="feature-grid">
          {INSIGHTS_LIST.map((item, i) => (
            <article className="feature-card" key={item.title}>
              <span className="feature-number">0{i + 1} · {item.readTime}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button
                type="button"
                className="card-drawer-link green"
                style={{ marginTop: 14 }}
                onClick={() => setDrawer({ type: "insight", ...item })}
              >
                Read insight →
              </button>
            </article>
          ))}
        </div>
        <p style={{ marginTop: 28, fontSize: 13, color: "var(--muted)" }}>
          <strong>Editorial approach:</strong> Insights are general educational material, not a diagnosis or clinical recommendation.
        </p>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

const RETREATS = [
  { type: "Ayurveda & Panchakarma", days: 7, place: "Kerala · Detox", title: "Detox & Reset", desc: "A gentle yet profound reset of digestion, metabolism and the nervous system through Ayurvedic cleansing and sattvic nutrition.", usd: [1450, 2400] as [number, number] },
  { type: "Yoga & Meditation", days: 14, place: "Rishikesh · Stress & Sleep", title: "Stress & Sleep Restoration", desc: "Recalibrate cortisol rhythms, restore deep sleep and rebuild resilience through yoga nidra, Shirodhara and sleep-lab guidance.", usd: [2600, 4200] as [number, number] },
  { type: "Post-Surgical Rehab", days: 21, place: "Bengaluru · Rehabilitation", title: "Post-Surgical Rehabilitation", desc: "Structured recovery after joint, cardiac or oncology surgery with physiotherapy, nutrition and Ayurvedic healing support.", usd: [3800, 6500] as [number, number] },
];

export function WellnessLongevityPage() {
  const { formatUsdRange } = usePublicState();
  const [programType, setProgramType] = useState("All");
  const visible = programType === "All" ? RETREATS : RETREATS.filter((r) => r.type === programType);

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Wellness & Longevity"
        parentBreadcrumb={{ label: "Treatments", href: "/treatments" }}
        eyebrow="WELLNESS & LONGEVITY RETREATS"
        title="Restore, Rejuvenate & Recover in India's Healing Sanctuaries"
        intro="Physician-led retreats blending Ayurvedic and yogic wisdom with modern diagnostics, personalised nutrition and clinical-grade recovery care."
        ctaLabel="Explore Retreat Programs"
        ctaHref="/request-consultation?specialty=Wellness%20Retreat"
        image="/figma/journey-bg.png"
      />
      <section className="section shell">
        <div className="section-heading row">
          <div>
            <div className="eyebrow">SIGNATURE RETREAT PROGRAMS</div>
            <h2>Featured Retreat Itineraries</h2>
          </div>
          <select
            aria-label="Filter retreat program"
            value={programType}
            onChange={(e) => setProgramType(e.target.value)}
            style={{ border: "1px solid var(--line)", padding: "9px 14px", borderRadius: 6 }}
          >
            <option value="All">All Retreat Disciplines</option>
            {RETREATS.map((r) => (
              <option key={r.type} value={r.type}>{r.type}</option>
            ))}
          </select>
        </div>
        <div className="feature-grid">
          {visible.map((r) => (
            <article className="feature-card wellness-itinerary-card" key={r.title}>
              <img src={`/figma/card-${RETREATS.indexOf(r) + 1}.png`} alt="" />
              <span className="feature-number">{r.days} DAYS · {r.place}</span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #eef0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ color: "var(--navy)", fontSize: 15 }}>{formatUsdRange(r.usd[0], r.usd[1])}</strong>
                <Link className="text-link" href={`/treatment-estimate?procedure=${encodeURIComponent(r.title)}`}>
                  Request Itinerary →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "#f5f2e9", padding: "76px 0" }}>
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">SIX PILLARS OF HEALING</div>
            <h2>Wellness Designed Around Your Physiology</h2>
          </div>
          <div className="feature-grid">
            {[
              ["01", "Ayurveda & Panchakarma", "Prakriti-based assessment and classical Panchakarma prescribed by MD (Ayurveda) physicians."],
              ["02", "Yoga & Meditation", "Therapeutic Hatha, pranayama and Yoga Nidra guided by clinical yoga therapists."],
              ["03", "Integrative Oncology Recovery", "Gentle supportive care alongside your oncologist's plan: anti-inflammatory nutrition and fatigue management."],
              ["04", "Cardiac & Metabolic Reversal", "Cardiologist-guided lifestyle medicine for hypertension and metabolic health."],
              ["05", "Executive Longevity Screening", "Whole-body MRI, coronary calcium scoring and biomarker panels with a 12-month roadmap."],
              ["06", "Naturopathy & Detox", "Hydrotherapy, gut-microbiome restoration and nutrition protocols."],
            ].map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span className="feature-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wellness-day-section">
        <div className="shell">
          <div className="wellness-heading">
            <div className="eyebrow">A DAY AT THE RETREAT</div>
            <h2>A Sample Day of Healing</h2>
            <p>Each day is paced around your energy, clinical needs and the rest your body requires.</p>
          </div>
          <div className="wellness-day-grid">
            {[
              ["7:00", "Dawn awakening", "Gentle movement and a quiet start"],
              ["8:00", "Physician review", "Daily wellbeing check-in"],
              ["10:00", "Therapeutic session", "A treatment chosen for your plan"],
              ["13:00", "Nourishing lunch", "Personalised restorative nutrition"],
              ["16:00", "Restorative practice", "Yoga, hydrotherapy or rest"],
              ["20:00", "Wind-down ritual", "A calm evening recovery routine"],
            ].map(([time, title, copy]) => (
              <article className="wellness-day-step" key={time}>
                <span>{time}</span><strong>{title}</strong><small>{copy}</small>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wellness-clinical-section">
        <div className="shell wellness-clinical-grid">
          <div>
            <div className="eyebrow light">MEDICAL-GRADE WELLNESS</div>
            <h2>Where Ancient Healing Meets Clinical Rigor</h2>
            <p>Every programme is coordinated around your records, health goals and recovery needs—so care feels considered, not generic.</p>
            <ul>
              <li><IconCheck size={17} /> Physician-led assessment</li>
              <li><IconCheck size={17} /> Personalised recovery pathway</li>
              <li><IconCheck size={17} /> Nutrition and movement support</li>
              <li><IconCheck size={17} /> Ongoing coordinator contact</li>
            </ul>
          </div>
          <img src="/figma/card-4.png" alt="Wellness consultation" />
        </div>
      </section>
      <section className="wellness-landscapes-section shell">
        <div className="wellness-heading">
          <div className="eyebrow">HEALING DESTINATIONS</div>
          <h2>Five Landscapes, Five Ways to Heal</h2>
          <p>Choose the setting that supports the pace and character of your recovery.</p>
        </div>
        <div className="wellness-landscapes-grid">
          {[
            ["Kerala", "/figma/why-india/ayurveda-figma.png"],
            ["Rishikesh", "/figma/why-india/yoga-figma.png"],
            ["Varkala", "/figma/why-india/somatheeram-photo.png"],
            ["Bengaluru", "/figma/why-india/soukya-photo.png"],
            ["Himalayan foothills", "/figma/why-india/retreats-figma.png"],
          ].map(([name, image]) => <article className="wellness-landscape" key={name}><img src={image} alt="" /><strong>{name}</strong></article>)}
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

const ADVANCED_TABS = {
  "Cosmetic Surgery": [
    ["Facial Rejuvenation & Rhinoplasty", "Board-certified plastic surgeons in private recovery suites with discreet aftercare."],
    ["Body Contouring & Reconstruction", "Consultation-led anatomical planning, transparent package scope and private nursing."],
  ],
  Dental: [
    ["Full-Mouth Implants & Prosthodontics", "3D CBCT scan planning, Nobel/Straumann implants and staged stay coordination."],
    ["Porcelain Veneers & Smile Design", "Digital smile design completed within structured 7–10 day international visits."],
  ],
  "Stem Cell Therapy": [
    ["Regenerative & Orthopaedic Protocols", "Reviewed strictly for medical appropriateness and institutional regulatory ethics."],
  ],
  "IVF & Fertility": [
    ["Individualised IVF & ICSI Pathways", "Coordinated cycle planning, donor/embryology standards and private suite support."],
  ],
} as const;

export function AdvancedCarePage() {
  const [tab, setTab] = useState<keyof typeof ADVANCED_TABS>("Cosmetic Surgery");
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Cosmetic, Dental, Stem Cell & IVF"
        parentBreadcrumb={{ label: "Treatments", href: "/treatments" }}
        eyebrow="RESTORATIVE & FAMILY CARE"
        title="Smile, Restore & Begin Families with Confidence"
        intro="Internationally trained surgeons, established dental and fertility centres, and carefully reviewed regenerative programmes with clear package planning."
        ctaLabel="Get a Treatment Plan"
        ctaHref="/treatment-estimate"
        image="/figma/card-4.png"
      />
      <section className="section shell">
        <div className="portfolio-pills">
          {(Object.keys(ADVANCED_TABS) as (keyof typeof ADVANCED_TABS)[]).map((k) => (
            <button type="button" key={k} className={`portfolio-pill ${tab === k ? "active" : ""}`} onClick={() => setTab(k)}>
              {k}
            </button>
          ))}
        </div>
        <div className="feature-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
          {ADVANCED_TABS[tab].map(([title, desc], idx) => (
            <article className="feature-card" key={title}>
              <span className="feature-number">0{idx + 1} · {tab}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <Link className="text-link" style={{ marginTop: 14 }} href={`/treatment-estimate?procedure=${encodeURIComponent(title)}`}>
                Request Fixed-Scope Estimate →
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

const FAQ_ITEMS = [
  { topic: "Getting started", q: "Is AarogyaElite a hospital?", a: "No. AarogyaElite coordinates access to healthcare and related travel support. Treating hospitals and clinicians provide medical care." },
  { topic: "Getting started", q: "How do I start?", a: "Request a consultation and share your country, contact preference and care area. A coordinator will respond personally." },
  { topic: "Estimates & payments", q: "Is the first consultation free?", a: "The initial coordinator enquiry is free. Specialist video consultations or formal second opinions may involve a fee confirmed before proceeding." },
  { topic: "Clinical care", q: "Can you arrange a second opinion?", a: "Yes. We help organise your records and coordinate a specialist review so you can evaluate treatment options clearly." },
  { topic: "Clinical care", q: "Can you guarantee treatment outcomes?", a: "No. Suitability, risks, recovery and clinical outcomes depend on individual assessment by the treating clinicians." },
  { topic: "Clinical care", q: "How are hospitals and doctors proposed?", a: "Shortlists reflect your clinical needs, relevant sub-specialty experience, availability and practical stay preferences." },
  { topic: "Estimates & payments", q: "What is included in a treatment estimate?", a: "We request an itemised scope showing hospital and clinician charges separately from travel, accommodation and coordination support." },
  { topic: "Estimates & payments", q: "Can international patients pay online?", a: "Yes. Once an estimate is agreed, payments can be reviewed via an itemised invoice before proceeding to the payment provider." },
  { topic: "Travel & visas", q: "Can you guarantee a medical visa?", a: "No. Immigration authorities decide eligibility and visa approvals. We coordinate the hospital invitation documentation and checklist." },
  { topic: "Travel & visas", q: "Can my family travel with me?", a: "Yes. Tell us who will accompany you so medical attendant visa guidance, family accommodation and transfers are included." },
  { topic: "Privacy & aftercare", q: "How do I share medical reports?", a: "Use the Medical Reports Upload route for PDF, JPG or PNG files. Share only relevant clinical records." },
  { topic: "Privacy & aftercare", q: "What happens after I return home?", a: "Your coordinator helps organise translated discharge summaries and scheduled tele-monitoring follow-up with your treating team." },
];

export function FaqsPage() {
  const topics = ["All", "Getting started", "Clinical care", "Travel & visas", "Estimates & payments", "Privacy & aftercare"];
  const [topic, setTopic] = useState("All");
  const visible = topic === "All" ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.topic === topic);

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="FAQs"
        eyebrow="HELP & GUIDANCE"
        title="Clear answers. A more confident next step."
        intro="Find practical guidance on clinical access, travel, estimates and privacy before you begin."
        image="/figma/card-1.png"
      />
      <section className="shell" style={{ paddingTop: 48 }}>
        <div className="eyebrow">TOPIC NAVIGATION</div>
        <div className="portfolio-pills">
          {topics.map((t) => (
            <button type="button" key={t} className={`portfolio-pill ${topic === t ? "active" : ""}`} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
      </section>
      <section className="shell faq-list" style={{ paddingTop: 12 }}>
        {visible.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q} <span>+</span>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
      <CtaBand />
    </PublicFrame>
  );
}

export function ExploreSitemapPage() {
  const groups = [
    {
      title: "Discover AarogyaElite",
      links: [
        ["Home", "/"],
        ["About Us", "/about"],
        ["Why India", "/why-india"],
        ["Patient Stories", "/patient-stories"],
      ],
    },
    {
      title: "Explore clinical care",
      links: [
        ["Treatments", "/treatments"],
        ["Specialties", "/specialties"],
        ["Medical Procedures", "/medical-procedures"],
        ["Hospitals", "/hospitals"],
        ["Doctors", "/doctors"],
      ],
    },
    {
      title: "Plan your journey",
      links: [
        ["International Patient Services", "/international-patient-services"],
        ["Countries We Serve", "/countries-we-serve"],
        ["Patient Journey", "/patient-journey"],
        ["Visa Assistance", "/visa-assistance"],
        ["Travel & Accommodation", "/travel-accommodation"],
      ],
    },
    {
      title: "Guidance & support",
      links: [
        ["FAQs", "/faqs"],
        ["Medical Insights", "/insights"],
        ["Contact Us", "/contact"],
      ],
    },
    {
      title: "Begin your enquiry",
      links: [
        ["Request a Consultation", "/request-consultation"],
        ["Request a Second Opinion", "/second-opinion"],
        ["Get a Treatment Estimate", "/treatment-estimate"],
        ["Medical Reports Upload", "/upload-reports"],
      ],
    },
    {
      title: "Specialist collections & payment demo",
      links: [
        ["Wellness & Longevity", "/wellness-longevity"],
        ["Cosmetic, Dental, Stem Cell & IVF", "/advanced-care"],
        ["Review & Pay (Demo)", "/review-pay"],
      ],
    },
  ];

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Explore AarogyaElite"
        eyebrow="EXPLORE AAROGYAELITE"
        title="Find your path to care."
        intro="Explore specialist care, plan your travel or speak with our international patient desk."
        image="/figma/hero-suite.png"
      />
      <section className="section shell">
        <div className="section-heading">
          <div className="eyebrow">PUBLIC SITEMAP</div>
          <h2>Everything you need, thoughtfully organised.</h2>
        </div>
        <div className="feature-grid">
          {groups.map((g) => (
            <article className="feature-card" key={g.title}>
              <h3 style={{ marginTop: 0 }}>{g.title}</h3>
              <ul style={{ marginTop: 14 }}>
                {g.links.map(([label, href]) => (
                  <li key={href} style={{ margin: "10px 0" }}>
                    <Link href={href} className="text-link">
                      {label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}
