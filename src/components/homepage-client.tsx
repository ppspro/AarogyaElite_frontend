"use client";

import { PointerEvent, useEffect, useRef, useState } from "react";
import { IconHeartHandshake } from "@tabler/icons-react";
import { usePublicState } from "@/components/public-state";

const conciergeCards = [
  {
    id: "coordinator",
    icon: "/figma/icon-card-1.svg",
    title: "1-on-1 Patient Coordinator",
    text: "Personal single point of contact",
    img: "/figma/card-1.png",
  },
  {
    id: "multilingual",
    icon: "/figma/icon-card-2.svg",
    title: "Multi-Lingual 24/7 Support",
    text: "Fluency in clinical nuances",
    img: "/figma/card-2.png",
  },
  {
    id: "casemanager",
    icon: "/figma/icon-card-3.svg",
    title: "Lifetime Medical Case Manager",
    text: "Continuous global continuity",
    img: "/figma/card-3.png",
  },
  {
    id: "liaison",
    icon: "/figma/icon-card-4.svg",
    title: "Priority Hospital Liaison",
    text: "Express registration pathway",
    img: "/figma/card-4.png",
  },
  {
    id: "warranty",
    icon: "/figma/icon-card-5.svg",
    title: "Travel & Clinical Warranty",
    text: "Total peace of mind",
    img: "/figma/card-5.png",
  },
];

const journeySteps = [
  { num: "01", title: "Initial Enquiry", desc: "Share your medical needs and records privately with our international desk." },
  { num: "02", title: "Specialist Review", desc: "Receive shortlisted hospital options, treatment plan and indicative estimate." },
  { num: "03", title: "Visa & Travel Invitation", desc: "Hospital invitation letter and M-Visa documentation prepared for your travel." },
  { num: "04", title: "Arrival & Treatment", desc: "VIP airport reception, priority admission and dedicated clinical liaison." },
  { num: "05", title: "Luxury Recovery Stay", desc: "Private recuperation sanctuary with physiotherapy and family support." },
  { num: "06", title: "Follow-Up Care At Home", desc: "Continuity with your Indian specialist after you return home." },
];

const testimonials = [
  {
    initials: "A.R.",
    title: "A thoughtful welcome",
    quote: "“A thoughtful welcome, with every practical detail considered before we arrived.”",
    author: "A.R.",
    meta: "UAE · Cardiac Care",
    body: "From our first call with the international desk to arriving in Delhi, every appointment, interpreter and transfer was arranged calmly.",
  },
  {
    initials: "P.A.",
    title: "Informed and supported throughout",
    quote: "“Having a dedicated coordinator helped our family feel informed and supported throughout the journey.”",
    author: "P.A.",
    meta: "United Kingdom · Oncology",
    body: "Our coordinator reviewed specialist options within 24 hours, organised hospital documentation for our medical visa, and stayed in touch through recovery.",
  },
  {
    initials: "S.M.",
    title: "Listened to and supported",
    quote: "“Our family felt listened to and supported at every stage of the stay.”",
    author: "S.M.",
    meta: "Kenya · Orthopaedics",
    body: "Having one named point of contact meant we never had to repeat our story between departments or worry about hotel and transport logistics.",
  },
  {
    initials: "K.H.",
    title: "Clear follow-up back home",
    quote: "“Discreet, unhurried coordination and clear follow-up notes when we returned home.”",
    author: "K.H.",
    meta: "Oman · Neurosciences",
    body: "Translated discharge summaries and scheduled tele-consultations made continuing care with our local doctor effortless.",
  },
];

export function ConciergeCardsInteractive() {
  const { setDrawer } = usePublicState();
  return (
    <div className="service-cards">
      {conciergeCards.map((s) => (
        <article
          key={s.title}
          className="service-card"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(250,249,245,.32) 0%, rgba(250,249,245,.76) 42%, rgba(250,249,245,.96) 100%), url(${s.img})`,
          }}
        >
          <span className="service-icon">
            <img src={s.icon} alt="" style={{ width: 22, height: 22, objectFit: "contain" }} />
          </span>
          <h3>{s.title}</h3>
          <button
            type="button"
            className="card-drawer-link"
            onClick={() => setDrawer({ type: "service", id: s.id })}
          >
            Learn more
          </button>
          <p>
            <img src="/figma/icon-check.svg" alt="" style={{ width: 13, height: 13 }} />
            {s.text}
          </p>
        </article>
      ))}
    </div>
  );
}

export function JourneyStepsInteractive() {
  const { setDrawer } = usePublicState();
  return (
    <div className="figma-journey-grid">
      {journeySteps.map((st) => (
        <article className="figma-journey-card" key={st.num}>
          <div className="journey-card-top">
            <span className="pill-badge" style={{ marginBottom: 0 }}>
              {st.num}
            </span>
            <IconHeartHandshake size={18} style={{ color: "var(--muted)" }} />
          </div>
          <h3>{st.title}</h3>
          <p>{st.desc}</p>
          <button
            type="button"
            className="card-drawer-link green"
            onClick={() => setDrawer({ type: "process", step: st.num })}
          >
            Learn more →
          </button>
        </article>
      ))}
    </div>
  );
}

export function StoriesMarqueeInteractive() {
  const { setDrawer } = usePublicState();
  const [activeIndex, setActiveIndex] = useState(1);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const total = testimonials.length;
  const changeSlide = (direction: number) => setActiveIndex((current) => (current + direction + total) % total);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [total]);

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    dragStart.current = event.clientX;
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragStart.current !== null && Math.abs(event.clientX - dragStart.current) > 6) {
      dragged.current = true;
    }
  }
  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) > 38) changeSlide(distance > 0 ? -1 : 1);
  }

  function getPosition(index: number) {
    let offset = index - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return offset;
  }

  return (
    <div className="perspectives-wrap">
      <div className="perspectives-stage"
        role="region"
        aria-label="Patient stories carousel"
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerCancel={() => { dragStart.current = null; dragged.current = false; }}
      >
        <div className="perspectives-rail">
        {testimonials.map((item, index) => {
          const position = getPosition(index);
          return (
          <button
            type="button"
            key={item.initials}
            className={`perspective-card perspective-slot-${position} ${position === 0 ? "perspective-featured" : ""}`}
            onClick={() => {
              if (dragged.current) {
                dragged.current = false;
              } else if (position === 0) {
                setDrawer({
                  type: "story",
                  title: item.title,
                  patient: item.author,
                  meta: item.meta,
                  body: item.body,
                });
              } else if (position !== 0) {
                setActiveIndex(index);
              }
            }}
          >
            <span className="perspective-avatar">{item.initials}</span>
            <div className="perspective-stars">★★★★★</div>
            <p className="perspective-quote">{item.quote}</p>
            <span className="perspective-caption">ILLUSTRATIVE REVIEW</span>
          </button>
          );
        })}
        </div>
        <div
          className="perspectives-controls"
          aria-label="Carousel controls"
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={(event) => event.stopPropagation()}
        >
          <button type="button" aria-label="Previous story" onClick={() => changeSlide(-1)}>←</button>
          <span aria-live="polite">{activeIndex + 1} / {total}</span>
          <button type="button" aria-label="Next story" onClick={() => changeSlide(1)}>→</button>
        </div>
      </div>
    </div>
  );
}
