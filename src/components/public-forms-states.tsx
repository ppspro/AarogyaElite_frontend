"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconMail,
  IconPaperclip,
  IconPhone,
  IconShieldCheck,
  IconUpload,
  IconX,
} from "@tabler/icons-react";
import { CtaBand, InnerHero, PublicFrame } from "@/components/public-site";
import { usePublicState } from "@/components/public-state";
import { api } from "@/lib/api/client";

type FormKind = "consultation" | "second-opinion" | "estimate" | "contact";

function EnquiryFormInner({ kind }: { kind: FormKind }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefilledProcedure = searchParams.get("procedure") || "";
  const prefilledSpecialty = searchParams.get("specialty") || "";

  const [procedure, setProcedure] = useState(prefilledProcedure);
  const [specialty, setSpecialty] = useState(prefilledSpecialty || "Select specialty or not sure");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (prefilledProcedure) setProcedure(prefilledProcedure);
    if (prefilledSpecialty) setSpecialty(prefilledSpecialty);
  }, [prefilledProcedure, prefilledSpecialty]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      if (kind === "consultation") await api.requestConsultation(data);
      else if (kind === "second-opinion") await api.requestSecondOpinion(data);
      else if (kind === "estimate") await api.requestEstimate(data);
      else await api.contact(data);
    } catch {
      // Demo fallback when backend is not connected
    }
    router.push(`/enquiry-received?type=${kind}`);
  }

  return (
    <form className="enquiry-form" onSubmit={onSubmit}>
      {kind === "consultation" && (
        <div className="form-stepper">
          <span className="active">1 · Your details</span>
          <i>—</i>
          <span>2 · Care preferences</span>
        </div>
      )}

      <div className="form-grid">
        <label>
          Full name *
          <input required name="name" placeholder="Your full name" />
        </label>
        <label>
          Email address *
          <input required type="email" name="email" placeholder="you@example.com" />
        </label>
        <label>
          Country of residence *
          <select required name="country">
            <option value="">Select country</option>
            <option>United Arab Emirates</option>
            <option>Saudi Arabia</option>
            <option>Oman</option>
            <option>Kenya</option>
            <option>Nigeria</option>
            <option>United Kingdom</option>
            <option>Kazakhstan</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Phone with country code
          <input name="phone" placeholder="+ Country code and number" />
        </label>

        {kind === "second-opinion" && (
          <>
            <label>
              Enquiring for *
              <select name="enquiringFor">
                <option>Myself</option>
                <option>Family member</option>
              </select>
            </label>
            <label>
              Patient age or age range *
              <input required name="ageRange" placeholder="Enter age or range" />
            </label>
          </>
        )}

        {kind !== "second-opinion" && (
          <label>
            Preferred contact method *
            <select name="contactMethod">
              <option>WhatsApp</option>
              <option>Email</option>
              <option>Phone</option>
            </select>
          </label>
        )}

        {kind === "consultation" && (
          <>
            <label>
              Clinical area
              <select name="specialty" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                <option>Select specialty or not sure</option>
                <option>Cardiac care</option>
                <option>Oncology</option>
                <option>Orthopaedics</option>
                <option>Neurosciences</option>
                <option>Organ transplantation</option>
                <option>Fertility</option>
                <option>Dental care</option>
                <option>Wellness Retreat</option>
              </select>
            </label>
            <label>
              Preferred language
              <select name="language">
                <option>English</option>
                <option>Arabic</option>
                <option>French</option>
                <option>Russian</option>
                <option>Swahili</option>
              </select>
            </label>
            <label>
              Expected travel dates
              <select name="travelDates">
                <option>Flexible / select month</option>
                <option>Within 2 weeks</option>
                <option>Next 1–2 months</option>
                <option>3+ months</option>
              </select>
            </label>
          </>
        )}

        {kind === "estimate" && (
          <>
            <label>
              Treatment or diagnosis *
              <input
                required
                name="procedure"
                value={procedure}
                onChange={(e) => setProcedure(e.target.value)}
                placeholder="Procedure name, diagnosis or not yet sure"
              />
            </label>
            <label>
              Preferred city
              <select name="city">
                <option>Any city / select</option>
                <option>Delhi NCR</option>
                <option>Mumbai</option>
                <option>Chennai</option>
                <option>Bengaluru</option>
                <option>Hyderabad</option>
              </select>
            </label>
            <label>
              Accommodation preference
              <select name="accommodation">
                <option>Hotel / residence / need advice</option>
                <option>5-star partner hotel</option>
                <option>Serviced family residence</option>
                <option>Recovery sanctuary</option>
              </select>
            </label>
            <label>
              Accompanying guests
              <input name="guests" placeholder="Number of guests" />
            </label>
          </>
        )}

        {kind === "contact" && (
          <>
            <label>
              I need help with *
              <select name="enquiryType" required>
                <option>General consultation enquiry</option>
                <option>Second opinion</option>
                <option>Treatment estimate</option>
                <option>Visa &amp; travel support</option>
                <option>Payment assistance</option>
              </select>
            </label>
            <label>
              Preferred callback time &amp; time zone
              <input name="callbackTime" placeholder="For example, afternoon · UTC +04:00" />
            </label>
          </>
        )}
      </div>

      {kind === "second-opinion" ? (
        <>
          <label>
            Current diagnosis or clinical concern *
            <textarea required name="diagnosis" rows={3} placeholder="Describe the diagnosis or concern" />
          </label>
          <label>
            What question should the specialist review? *
            <textarea required name="question" rows={3} placeholder="For example, understanding proposed treatment or alternatives" />
          </label>
          <label>
            Previous treatment &amp; current medication
            <textarea name="history" rows={2} placeholder="Share a brief summary. Avoid unnecessary identifying details." />
          </label>
        </>
      ) : (
        <label>
          {kind === "estimate" ? "Questions or additional needs" : "What would you like help with? *"}
          <textarea
            required={kind !== "estimate"}
            name="message"
            rows={4}
            placeholder={
              kind === "estimate"
                ? "Accessibility, preferred hospital or other considerations"
                : "Briefly describe your diagnosis, questions or care goals."
            }
          />
        </label>
      )}

      <label className="consent">
        <input type="checkbox" required />
        <span>I agree to be contacted about this enquiry and have read how AarogyaElite handles personal details.</span>
      </label>
      <label className="consent">
        <input type="checkbox" required />
        <span>I have permission to share the patient&apos;s details, if enquiring on behalf of someone else.</span>
      </label>

      <button className="button form-submit" type="submit" disabled={sending}>
        {sending
          ? "Submitting…"
          : kind === "consultation"
          ? "Get a Free Consultation →"
          : kind === "second-opinion"
          ? "Request Second Opinion →"
          : kind === "estimate"
          ? "Get a Treatment Estimate →"
          : "Send enquiry →"}
      </button>
    </form>
  );
}

export function FigmaFormPage({ kind }: { kind: FormKind }) {
  const meta = {
    consultation: {
      breadcrumb: "Request a Consultation",
      eyebrow: "PRIVATE ENQUIRY",
      title: "Your care journey starts with a conversation.",
      intro: "Share a few details so we can connect you with the right patient coordinator.",
      sideTitle: "What your first call covers.",
      sidePoints: [
        "Your goals, clinical questions and preferred language.",
        "Available specialist pathways and next steps for medical records.",
        "Medical advice comes from the reviewing clinician.",
      ],
    },
    "second-opinion": {
      breadcrumb: "Request a Second Opinion",
      eyebrow: "A FRESH CLINICAL PERSPECTIVE",
      title: "Request a second opinion.",
      intro: "We help organise your records and coordinate a specialist clinical review in India.",
      sideTitle: "Useful records to prepare.",
      sidePoints: [
        "Diagnosis and recent medical summary.",
        "Recent investigation reports, imaging and pathology.",
        "A second opinion is not emergency care.",
      ],
    },
    estimate: {
      breadcrumb: "Get a Treatment Estimate",
      eyebrow: "PERSONALISED PLANNING",
      title: "Clarity before commitment.",
      intro: "Request an itemised treatment estimate shaped by your medical needs, city and stay preferences.",
      sideTitle: "Your estimate should show.",
      sidePoints: [
        "Proposed service, hospital and clinician scope.",
        "Clear inclusions, exclusions and billing currency.",
        "Separate hospital charges from concierge & travel arrangements.",
      ],
    },
    contact: {
      breadcrumb: "Contact Us",
      eyebrow: "CONTACT AAROGYAELITE",
      title: "A conversation is a good place to start.",
      intro: "Tell us what you need help with. Your patient coordinator will respond using your preferred channel.",
      sideTitle: "Your enquiry, considered.",
      sidePoints: [
        "Your message is acknowledged and assigned to a coordinator.",
        "Avoid sharing card details, passwords or urgent medical emergencies.",
      ],
    },
  }[kind];

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb={meta.breadcrumb}
        eyebrow={meta.eyebrow}
        title={meta.title}
        intro={meta.intro}
        ctaLabel="Upload Medical Reports"
        ctaHref="/upload-reports"
        image="/figma/hero-suite.png"
      />
      {kind === "contact" && (
        <section className="section shell" style={{ paddingBottom: 0 }}>
          <div className="section-heading">
            <h2>Choose a comfortable way to connect.</h2>
            <p style={{ color: "var(--muted)", marginTop: 6 }}>
              Contact methods and availability will be confirmed by your coordinator.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-number">01 · WHATSAPP</span>
              <h3>WhatsApp</h3>
              <p>Start with a brief message. Please avoid sending sensitive identity documents in initial chat.</p>
              <a className="text-link" href="https://wa.me/919800000098" target="_blank" rel="noreferrer">
                WhatsApp enquiry →
              </a>
            </article>
            <article className="feature-card">
              <span className="feature-number">02 · PHONE</span>
              <h3>Phone</h3>
              <p>Request a callback at a suitable time in your local time zone.</p>
              <a className="text-link" href="tel:+919800000098">
                <IconPhone size={15} /> +91 24/7 International Desk →
              </a>
            </article>
            <article className="feature-card">
              <span className="feature-number">03 · EMAIL</span>
              <h3>Email</h3>
              <p>Send a general enquiry. Use the dedicated upload route for medical reports.</p>
              <Link className="text-link" href="/upload-reports">
                <IconMail size={15} /> Upload medical reports →
              </Link>
            </article>
          </div>
        </section>
      )}
      <section className="form-page">
        <div className="shell form-layout">
          <aside>
            <div className="eyebrow">{meta.eyebrow}</div>
            <h2>{meta.sideTitle}</h2>
            <ul className="check-list">
              {meta.sidePoints.map((pt) => (
                <li key={pt}>
                  <IconCheck size={16} />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="privacy-note">
              <strong>Your information stays private.</strong>
              <span>Details are used only to respond to your request and coordinate care.</span>
            </div>
          </aside>
          <Suspense fallback={<div className="enquiry-form">Loading form…</div>}>
            <EnquiryFormInner kind={kind} />
          </Suspense>
        </div>
      </section>
    </PublicFrame>
  );
}

interface UploadedDemoFile {
  name: string;
  sizeLabel: string;
  valid: boolean;
  note: string;
}

export function UploadReportsPage() {
  const router = useRouter();
  const [reference, setReference] = useState("AE-DEMO-001");
  const [code, setCode] = useState("");
  const [files, setFiles] = useState<UploadedDemoFile[]>([
    { name: "Medical-summary-sample.pdf", sizeLabel: "2.4 MB", valid: true, note: "Ready to submit" },
    { name: "Imaging-report-sample.pdf", sizeLabel: "1.8 MB", valid: true, note: "Ready to submit" },
  ]);

  function onFileSelect(fileList: FileList | null) {
    if (!fileList) return;
    const next: UploadedDemoFile[] = Array.from(fileList).map((f) => {
      const ok = /\.(pdf|jpe?g|png)$/i.test(f.name) && f.size <= 10 * 1024 * 1024;
      return {
        name: f.name,
        sizeLabel: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
        valid: ok,
        note: ok ? "Ready to submit" : "Not accepted. Use PDF, JPG or PNG (max 10 MB).",
      };
    });
    setFiles((prev) => [...prev, ...next]);
  }

  function submitReports(e: FormEvent) {
    e.preventDefault();
    router.push("/reports-received");
  }

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Medical Reports Upload"
        eyebrow="YOUR MEDICAL DOCUMENTS"
        title="Share the details that matter."
        intro="Add relevant reports to your enquiry. Your coordinator confirms once records are readable for specialist review."
        ctaLabel="Return to Enquiry"
        ctaHref="/request-consultation"
        image="/figma/card-1.png"
      />
      <section className="form-page">
        <div className="shell form-layout">
          <aside>
            <div className="eyebrow">SHARE WITH CARE</div>
            <h2>Your records support a clinical conversation.</h2>
            <p>Only share relevant medical documents. Remove unrelated identity or financial pages.</p>
            <div className="privacy-note">
              <strong>Illustrative upload state</strong>
              <span>Submission in this frontend preview demonstrates file validation without transmitting medical files.</span>
            </div>
          </aside>

          <form className="enquiry-form" onSubmit={submitReports}>
            <h3 style={{ marginTop: 0, font: "500 24px var(--serif)", color: "var(--navy)" }}>
              Add reports to your enquiry.
            </h3>
            <div className="form-grid">
              <label>
                Enquiry reference *
                <input required value={reference} onChange={(e) => setReference(e.target.value)} />
              </label>
              <label>
                Verification code *
                <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter the code sent to your email" />
              </label>
            </div>

            <label className="upload-dropzone" style={{ marginTop: 18 }}>
              <IconUpload size={22} />
              <strong>Choose reports or drag them here.</strong>
              <small>PDF, JPG or PNG · up to 10 MB per file · up to 5 files</small>
              <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => onFileSelect(e.target.files)} />
            </label>

            <div className="upload-file-list">
              {files.map((f, idx) => (
                <div className={`upload-file-row ${f.valid ? "" : "invalid"}`} key={`${f.name}-${idx}`}>
                  <IconPaperclip size={16} />
                  <div style={{ flex: 1 }}>
                    <strong>{f.name}</strong>
                    <small>{f.note} · {f.sizeLabel}</small>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    style={{ border: 0, background: "transparent", color: "var(--muted)" }}
                  >
                    <IconX size={16} />
                  </button>
                </div>
              ))}
            </div>

            <label>
              Note for the reviewing team
              <textarea rows={3} placeholder="Optional context for these reports" />
            </label>
            <label className="consent">
              <input type="checkbox" required />
              <span>I confirm I have permission to share these records for clinical review coordination.</span>
            </label>
            <button type="submit" className="button form-submit">
              Submit medical reports →
            </button>
          </form>
        </div>
      </section>
    </PublicFrame>
  );
}

export function ConfirmationStatePage({ mode }: { mode: "enquiry" | "reports" }) {
  return (
    <PublicFrame>
      <InnerHero
        breadcrumb={mode === "reports" ? "Reports Received" : "Enquiry Received"}
        eyebrow="REQUEST CONFIRMATION"
        title="Thank you. Your next step is in thoughtful hands."
        intro="Your enquiry has been received. A patient coordinator will review the details and confirm the next practical step."
        ctaLabel="Return to Home"
        ctaHref="/"
        secondaryLabel="Review & Pay · Demo"
        secondaryHref="/review-pay"
        image="/figma/hero-suite.png"
      />
      <section className="section shell">
        <div className="records-banner" style={{ background: "#fff", border: "1px solid var(--line)", padding: 28 }}>
          <div>
            <div className="eyebrow">REQUEST DETAILS · AE-DEMO-001</div>
            <h2 style={{ font: "500 28px var(--serif)", color: "var(--navy)", margin: "0 0 8px" }}>
              Your enquiry at a glance.
            </h2>
            <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>
              Status: <strong>{mode === "reports" ? "Document status: Received · demo" : "Awaiting coordinator review"}</strong> · Contact preference: Email
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/upload-reports" className="button">
              Upload medical reports →
            </Link>
            <Link href="/review-pay" className="button button-ghost">
              Review &amp; Pay · Demo
            </Link>
          </div>
        </div>

        <div className="section-heading" style={{ marginTop: 48 }}>
          <h2>What happens from here.</h2>
        </div>
        <div className="feature-grid">
          {[
            ["01", "Acknowledgement", "A confirmation is sent to the verified contact address."],
            ["02", "Coordinator assignment", "The enquiry is routed by specialty, language and availability."],
            ["03", "A personal follow-up", "Your coordinator discusses questions, records and appointment timing."],
          ].map(([n, t, d]) => (
            <article className="feature-card" key={n}>
              <span className="feature-number">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
    </PublicFrame>
  );
}

export function ReviewPayPage() {
  const router = useRouter();
  const { formatFromInr } = usePublicState();
  const [method, setMethod] = useState("card");

  function handlePay(e: FormEvent) {
    e.preventDefault();
    router.push("/payment-confirmation");
  }

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb="Review & Pay"
        eyebrow="INVOICE PAYMENT"
        title="Review first. Pay with confidence."
        intro="Check the service, payee and billing currency before continuing to the payment step."
        image="/figma/hero-suite.png"
      />
      <section className="form-page">
        <div className="shell form-layout">
          <aside>
            <div className="eyebrow">YOUR INVOICE, CLEARLY EXPLAINED</div>
            <h2>Sample Invoice AE-DEMO-INV-001</h2>
            <p>All amounts are illustrative for prototype preview. Excludes hospital charges, clinician fees, travel and accommodation.</p>
            <div className="privacy-note">
              <strong>Cancellation &amp; refunds</strong>
              <span>Review the agreed scope and cancellation terms before confirming payment.</span>
            </div>
          </aside>

          <form className="payment-card" onSubmit={handlePay}>
            <h3>Care coordination service</h3>
            <dl>
              <div><dt>Invoice</dt><dd>AE-DEMO-INV-001</dd></div>
              <div><dt>Payee</dt><dd>AarogyaElite · sample merchant</dd></div>
              <div><dt>Coordination fee</dt><dd>{formatFromInr(8000)}</dd></div>
              <div><dt>Applicable taxes · sample</dt><dd>{formatFromInr(500)}</dd></div>
              <div className="total"><dt>Total payable</dt><dd>{formatFromInr(8500)}</dd></div>
            </dl>

            <div style={{ margin: "18px 0", display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5 }}>
              <strong>Choose how to pay</strong>
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input type="radio" name="payMethod" checked={method === "card"} onChange={() => setMethod("card")} />
                Card payment
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input type="radio" name="payMethod" checked={method === "other"} onChange={() => setMethod("other")} />
                Other methods offered by provider
              </label>
            </div>

            <label className="consent" style={{ marginBottom: 16 }}>
              <input type="checkbox" required />
              <span>I have reviewed the invoice, service terms and cancellation policy.</span>
            </label>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button type="submit" className="button">Proceed to Payment →</button>
              <Link href="/payment-pending" className="button button-ghost">Preview Pending</Link>
              <Link href="/payment-not-completed" className="button button-ghost">Preview Incomplete</Link>
            </div>
            <small>Payment details are entered on the provider&apos;s checkout—AarogyaElite does not store card numbers.</small>
          </form>
        </div>
      </section>
    </PublicFrame>
  );
}

export function PaymentStatePage({ state }: { state: "confirmed" | "pending" | "failed" }) {
  const { formatFromInr, setDrawer } = usePublicState();

  return (
    <PublicFrame>
      <InnerHero
        breadcrumb={state === "confirmed" ? "Payment Confirmation" : state === "pending" ? "Payment Pending" : "Payment Not Completed"}
        eyebrow={state === "confirmed" ? "PAYMENT CONFIRMATION" : "PAYMENT SUPPORT"}
        title={
          state === "confirmed"
            ? "Payment received. Your receipt is ready."
            : state === "pending"
            ? "Your payment is being confirmed."
            : "Your payment was not completed."
        }
        intro={
          state === "confirmed"
            ? "Illustrative payment state. Your coordinator will confirm the next service step."
            : "You can try again or ask your coordinator for help. Do not submit a duplicate payment until your bank status is checked."
        }
        image="/figma/hero-suite.png"
      />
      <section className="section shell">
        <div className="payment-card" style={{ maxWidth: 640, margin: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ margin: 0 }}>Payment summary</h3>
            <span className="pill-badge" style={{ marginBottom: 0 }}>
              {state === "confirmed" ? "Paid · example" : state === "pending" ? "Pending · example" : "Not completed"}
            </span>
          </div>
          <dl>
            <div><dt>Invoice</dt><dd>AE-DEMO-INV-001</dd></div>
            <div><dt>Payment reference</dt><dd>PAY-DEMO-001</dd></div>
            <div><dt>Service</dt><dd>Care coordination service</dd></div>
            <div><dt>Amount</dt><dd>{formatFromInr(8500)}</dd></div>
            <div><dt>Paid on</dt><dd>23 November 2026 · sample</dd></div>
          </dl>

          <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
            {state === "confirmed" ? (
              <>
                <button
                  type="button"
                  className="button"
                  onClick={() => setDrawer({ type: "receipt", invoiceNo: "AE-DEMO-INV-001", amountInr: 8500 })}
                >
                  View demo receipt →
                </button>
                <Link href="/contact" className="button button-ghost">Contact my coordinator →</Link>
              </>
            ) : (
              <>
                <Link href="/review-pay" className="button">
                  {state === "pending" ? "Review payment status →" : "Try Again →"}
                </Link>
                <Link href="/contact" className="button button-ghost">
                  <IconClock size={16} /> Ask for payment support
                </Link>
              </>
            )}
          </div>
          <small>
            <IconShieldCheck size={13} style={{ verticalAlign: "middle" }} /> Illustrative state. No live transaction has taken place.
          </small>
        </div>
      </section>
      <CtaBand />
    </PublicFrame>
  );
}
