"use client";

import { FormEvent, useState } from "react";
import { IconCheck, IconX } from "@tabler/icons-react";
import { useAdmin } from "@/components/admin-provider";
import { adminApi, type CaseSource, type InvoiceRecord, type RequestType } from "@/lib/api/admin";

export function AdminOverlays() {
  const { overlay, setOverlay } = useAdmin();
  if (!overlay) return null;

  return (
    <div className="modal-backdrop" onClick={() => setOverlay(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {overlay.type === "new-enquiry" && <NewEnquiryModal />}
        {overlay.type === "assign-coordinator" && <AssignCoordinatorModal caseId={overlay.caseId} />}
        {overlay.type === "preview-template" && (
          <PreviewTemplateModal
            defaultTemplate={overlay.templateName}
            defaultRecipient={overlay.recipient}
            caseId={overlay.caseId}
          />
        )}
        {overlay.type === "create-payment-link" && <CreatePaymentLinkModal defaultCaseId={overlay.caseId} />}
        {overlay.type === "consent-review" && <ConsentReviewModal entryId={overlay.entryId} />}
        {overlay.type === "record-details" && (
          <RecordDetailsModal title={overlay.title} subtitle={overlay.subtitle} rows={overlay.rows} />
        )}
        {overlay.type === "edit-record" && <EditRecordModal title={overlay.title} tab={overlay.tab} />}
        {overlay.type === "action-result" && <ActionResultModal title={overlay.title} message={overlay.message} />}
      </div>
    </div>
  );
}

function NewEnquiryModal() {
  const { setOverlay, createEnquiry, coordinators } = useAdmin();
  const [patient, setPatient] = useState("");
  const [country, setCountry] = useState("Kenya");
  const [source, setSource] = useState<CaseSource>("Phone");
  const [type, setType] = useState<RequestType>("Consultation");
  const [specialty, setSpecialty] = useState("Orthopaedics");
  const [phone, setPhone] = useState("");
  const [coordinator, setCoordinator] = useState("Unassigned");
  const [notes, setNotes] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await createEnquiry({ patient, country, source, type, specialty, phone, coordinator, notes });
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="modal-head">
        <div>
          <h2>+ New Enquiry</h2>
          <small style={{ color: "#7c5b10" }}>SAMPLE DATA · Manual entry for phone or WhatsApp enquiries.</small>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <div className="modal-grid">
        <label className="modal-field">
          Patient name
          <input required value={patient} onChange={(e) => setPatient(e.target.value)} placeholder="Daniel O. · sample patient" />
        </label>
        <label className="modal-field">
          Country
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option>Kenya</option>
            <option>UAE</option>
            <option>Saudi Arabia</option>
            <option>Nigeria</option>
            <option>Oman</option>
            <option>United Kingdom</option>
            <option>Kazakhstan</option>
          </select>
        </label>
        <label className="modal-field">
          Source
          <select value={source} onChange={(e) => setSource(e.target.value as CaseSource)}>
            <option>Phone</option>
            <option>WhatsApp</option>
            <option>Website</option>
            <option>Email</option>
          </select>
        </label>
        <label className="modal-field">
          Request Type
          <select value={type} onChange={(e) => setType(e.target.value as RequestType)}>
            <option>Consultation</option>
            <option>Second opinion</option>
            <option>Estimate</option>
          </select>
        </label>
        <label className="modal-field">
          Specialty
          <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
            <option>Orthopaedics</option>
            <option>Cardiac care</option>
            <option>Oncology</option>
            <option>Neurosciences</option>
            <option>Fertility</option>
            <option>Dental care</option>
          </select>
        </label>
        <label className="modal-field">
          Phone number
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Country code and contact number" />
        </label>
      </div>
      <label className="modal-field">
        Assigned Coordinator
        <select value={coordinator} onChange={(e) => setCoordinator(e.target.value)}>
          <option value="Unassigned">Unassigned</option>
          {coordinators
            .filter((c) => c.role === "Coordinator")
            .map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} ({c.status} · {c.activeCases}/{c.capacity})
              </option>
            ))}
        </select>
      </label>
      <label className="modal-field">
        Notes
        <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Patient asked for a callback after 14:00 EAT." />
      </label>
      <small style={{ color: "var(--muted)" }}>The case ID is assigned when saved. Source options: Phone, WhatsApp, Email, or Website.</small>
      <div className="modal-foot">
        <button type="button" className="btn-outline" onClick={() => setOverlay(null)}>Cancel</button>
        <button type="submit" className="btn-primary">Save Enquiry</button>
      </div>
    </form>
  );
}

function AssignCoordinatorModal({ caseId }: { caseId: string }) {
  const { cases, coordinators, assignCoordinator, setOverlay } = useAdmin();
  const targetCase = cases.find((c) => c.id === caseId);
  const assignable = coordinators.filter((c) => c.role === "Coordinator");
  const [selected, setSelected] = useState("Meera Shah");

  return (
    <>
      <div className="modal-head">
        <div>
          <h2>Assign or Reassign Coordinator</h2>
          <small style={{ color: "#7c5b10" }}>SAMPLE DATA · Patients and workloads are fictional.</small>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      {targetCase && (
        <div className="flow-strip" style={{ marginBottom: 0 }}>
          <div>
            <small style={{ display: "block", color: "var(--muted)", fontWeight: 500 }}>Case to assign</small>
            <strong>{targetCase.id} · {targetCase.patient} · {targetCase.country} · {targetCase.specialty}</strong>
            <small style={{ display: "block", color: "var(--muted)", fontWeight: 400 }}>
              Current owner: {targetCase.coordinator}
            </small>
          </div>
        </div>
      )}
      <div>
        <strong style={{ fontSize: 13, display: "block", marginBottom: 4 }}>Current workload</strong>
        <small style={{ color: "var(--muted)", display: "block", marginBottom: 10 }}>
          Choose an available coordinator. Capacity below uses a six-case per coordinator guideline.
        </small>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {assignable.map((c) => {
            const away = c.status === "Away";
            return (
              <button
                type="button"
                key={c.id}
                disabled={away}
                onClick={() => setSelected(c.name)}
                className={`coordinator-option ${selected === c.name ? "selected" : ""} ${away ? "disabled" : ""}`}
              >
                <div>
                  <strong style={{ display: "block", fontSize: 13.5 }}>{c.name}</strong>
                  <small style={{ color: "var(--muted)" }}>
                    {c.status} · {c.activeCases} of {c.capacity} active cases
                    {c.recommended ? " · Recommended" : ""}
                    {away ? " · Do not assign" : ""}
                  </small>
                </div>
                <span className={`status ${c.status.toLowerCase()}`}>{c.status}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="alert-banner" style={{ margin: 0 }}>
        <strong>Recommended backup: Meera Shah</strong>
        <div>Meera is Luis Pereira’s recorded backup and has room for two cases.</div>
      </div>
      <div className="modal-foot">
        <button type="button" className="btn-outline" onClick={() => setOverlay(null)}>Cancel</button>
        <button type="button" className="btn-primary" onClick={() => assignCoordinator(caseId, selected)}>
          Confirm Assignment
        </button>
      </div>
    </>
  );
}

function PreviewTemplateModal({
  defaultTemplate,
  defaultRecipient,
  caseId,
}: {
  defaultTemplate?: string;
  defaultRecipient?: string;
  caseId?: string;
}) {
  const { templates, setOverlay, addCaseNote } = useAdmin();
  const initial = templates.find((t) => t.name === defaultTemplate) || templates[0];
  const [templateName, setTemplateName] = useState(initial.name);
  const [channel, setChannel] = useState<"Email" | "WhatsApp">(initial.channel);
  const [recipient, setRecipient] = useState(defaultRecipient || "daniel.patient@example.com · sample");
  const [body, setBody] = useState(initial.body);

  function handleTemplateChange(name: string) {
    setTemplateName(name);
    const found = templates.find((t) => t.name === name);
    if (found) {
      setChannel(found.channel);
      setBody(found.body);
    }
  }

  async function saveDraft(draftOnly: boolean) {
    await adminApi.sendTemplateMessage({ caseId, template: templateName, channel, recipient, body, draftOnly });
    if (caseId) {
      await addCaseNote(caseId, `${templateName} (${channel}) saved as draft for ${recipient}.`, "Email Draft");
    }
    setOverlay({
      type: "action-result",
      title: draftOnly ? "Draft Saved" : "Queued as Draft",
      message: `${templateName} via ${channel} was saved to the case log. Outbound delivery stays off until channel credentials are connected.`,
    });
  }

  return (
    <>
      <div className="modal-head">
        <div>
          <h2>Preview & Send Template</h2>
          <small style={{ color: "var(--muted)" }}>Review message wording before logging or sending.</small>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <div className="modal-grid">
        <label className="modal-field">
          Template
          <select value={templateName} onChange={(e) => handleTemplateChange(e.target.value)}>
            {templates.map((t) => (
              <option key={t.id} value={t.name}>{t.name}</option>
            ))}
          </select>
        </label>
        <label className="modal-field">
          Channel
          <select value={channel} onChange={(e) => setChannel(e.target.value as "Email" | "WhatsApp")}>
            <option>Email</option>
            <option>WhatsApp</option>
          </select>
        </label>
      </div>
      <label className="modal-field">
        Recipient
        <input value={recipient} onChange={(e) => setRecipient(e.target.value)} />
      </label>
      <label className="modal-field">
        Message preview
        <textarea rows={6} value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      <div className="alert-banner" style={{ margin: 0 }}>
        <strong>Not Connected — Configure During Development</strong>
        <div>{channel} is not connected. Save this message as a draft.</div>
      </div>
      <div className="modal-foot">
        <button type="button" className="btn-outline" onClick={() => setOverlay(null)}>Cancel</button>
        <button type="button" className="btn-outline" onClick={() => saveDraft(true)}>Save Draft</button>
        <button type="button" className="btn-primary" onClick={() => saveDraft(false)}>Send Message</button>
      </div>
    </>
  );
}

function CreatePaymentLinkModal({ defaultCaseId }: { defaultCaseId?: string }) {
  const { setOverlay, createPaymentLink } = useAdmin();
  const [caseId, setCaseId] = useState(defaultCaseId || "AE-2026-044");
  const [invoiceNo, setInvoiceNo] = useState(`INV-S0${Math.floor(50 + Math.random() * 40)}`);
  const [amount, setAmount] = useState("11450");
  const [currency, setCurrency] = useState<InvoiceRecord["currency"]>("USD");
  const [dueDate, setDueDate] = useState("30 Nov 2026");

  async function submit(e: FormEvent) {
    e.preventDefault();
    await createPaymentLink({
      caseId,
      patient: "Omar K. · sample",
      invoiceNo,
      description: "Treatment & coordination deposit",
      amount: Number(amount) || 0,
      currency,
      dueDate,
    });
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="modal-head">
        <div>
          <h2>Create Payment Link</h2>
          <small style={{ color: "var(--muted)" }}>Recipient: Omar K. · sample patient</small>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <div className="modal-grid">
        <label className="modal-field">
          Case ID
          <input value={caseId} onChange={(e) => setCaseId(e.target.value)} />
        </label>
        <label className="modal-field">
          Invoice #
          <input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} />
        </label>
        <label className="modal-field">
          Amount
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label className="modal-field">
          Currency
          <select value={currency} onChange={(e) => setCurrency(e.target.value as InvoiceRecord["currency"])}>
            <option>USD</option>
            <option>AED</option>
            <option>GBP</option>
            <option>EUR</option>
          </select>
        </label>
      </div>
      <label className="modal-field">
        Due date
        <input value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      </label>
      <div className="alert-banner" style={{ margin: 0 }}>
        <strong>Not Connected — Configure During Development</strong>
        <div>Payment provider setup is pending. Save the invoice now and create a live link once connected.</div>
      </div>
      <div className="modal-foot">
        <button type="button" className="btn-outline" onClick={() => setOverlay(null)}>Cancel</button>
        <button type="submit" className="btn-primary">Save Invoice Draft</button>
      </div>
    </form>
  );
}

function ConsentReviewModal({ entryId }: { entryId: string }) {
  const { directory, approveStoryConsent, setOverlay } = useAdmin();
  const entry = directory.find((d) => d.id === entryId) || directory.find((d) => d.tab === "Patient Stories");
  const [consentUploaded, setConsentUploaded] = useState(Boolean(entry?.consentUploaded));
  const [checks, setChecks] = useState([true, true, true, true]);
  const allChecked = consentUploaded && checks.every(Boolean);

  return (
    <>
      <div className="modal-head">
        <div>
          <h2>Consent & Story Review</h2>
          <small style={{ color: "#7c5b10" }}>SAMPLE DATA · Fictional story and consent record. No real patient data.</small>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <div>
        <strong style={{ fontSize: 13.5, color: "var(--navy)" }}>{entry?.name || "AE-2026-034 · Nadia R. · sample patient"}</strong>
        <p style={{ fontSize: 13, color: "var(--muted)", background: "#f9fafb", padding: 12, borderRadius: 6, border: "1px solid var(--line)" }}>
          {entry?.storyPreview || "AarogyaElite helped me arrange appointments, prepare hospital documents, and coordinate calm airport transfers."}
        </p>
      </div>
      <div style={{ border: "1px solid var(--line)", borderRadius: 8, padding: 12 }}>
        <strong style={{ fontSize: 13, display: "block", marginBottom: 4 }}>1. Uploaded signed consent</strong>
        <small style={{ color: "var(--muted)", display: "block", marginBottom: 8 }}>
          The coordinator must check the signature, patient identity and permission before publishing.
        </small>
        <button type="button" className="btn-outline" onClick={() => setConsentUploaded(!consentUploaded)}>
          {consentUploaded ? "✓ Signed consent attached (22 Nov 2026)" : "Attach Sample Consent Record"}
        </button>
      </div>
      <div style={{ border: "1px solid var(--line)", borderRadius: 8, padding: 12 }}>
        <strong style={{ fontSize: 13, display: "block", marginBottom: 6 }}>2. Clinical redaction checklist</strong>
        {[
          "Diagnosis, reports and treatment identifiers removed",
          "Contact details and full patient name removed",
          "No treatment claims or hospital endorsement added",
          "Clinical liaison reviewed the final text",
        ].map((label, idx) => (
          <label key={label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, margin: "6px 0" }}>
            <input
              type="checkbox"
              checked={checks[idx]}
              onChange={() => setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))}
            />
            {label}
          </label>
        ))}
        <small style={{ color: "var(--muted)" }}>Reviewed by Dr Nisha Kapoor · sample review</small>
      </div>
      {!allChecked && (
        <div className="alert-banner" style={{ margin: 0 }}>
          Publishing blocked: written patient consent has not been uploaded.
        </div>
      )}
      <div className="modal-foot">
        <button type="button" className="btn-outline" onClick={() => setOverlay(null)}>Cancel</button>
        <button
          type="button"
          className="btn-primary"
          disabled={!allChecked}
          style={!allChecked ? { opacity: 0.5, cursor: "not-allowed" } : undefined}
          onClick={() => approveStoryConsent(entry?.id || entryId)}
        >
          Approve & Unlock Publishing
        </button>
      </div>
    </>
  );
}

function RecordDetailsModal({ title, subtitle, rows }: { title: string; subtitle: string; rows: [string, string][] }) {
  const { setOverlay } = useAdmin();
  return (
    <>
      <div className="modal-head">
        <div>
          <h2>{title}</h2>
          <small style={{ color: "var(--muted)" }}>{subtitle}</small>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid #eef0f0", fontSize: 13 }}>
            <span style={{ color: "var(--muted)" }}>{k}</span>
            <strong style={{ color: "var(--navy)" }}>{v}</strong>
          </div>
        ))}
      </div>
      <div className="modal-foot">
        <button type="button" className="btn-primary" onClick={() => setOverlay(null)}>Done</button>
      </div>
    </>
  );
}

function EditRecordModal({ title, tab = "Hospitals" }: { title: string; tab?: "Hospitals" | "Doctors" | "Specialties & Procedures" | "Patient Stories" | "Medical Insights" }) {
  const { setOverlay, addDirectoryItem } = useAdmin();
  const [name, setName] = useState("");
  const [locationOrScope, setLocationOrScope] = useState("Delhi NCR");
  const [meta, setMeta] = useState("Cardiac care");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    addDirectoryItem({
      tab,
      name: name || "New Sample Entry",
      subtitle: "Sample entry",
      locationOrScope,
      meta,
      status: "Draft",
    });
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="modal-head">
        <div>
          <h2>{title}</h2>
          <small style={{ color: "#7c5b10" }}>SAMPLE DATA · Create a sample directory draft. Verification is reviewed separately.</small>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <label className="modal-field">
        Entry Name
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Garden City Care Centre" />
      </label>
      <label className="modal-field">
        City / Scope
        <input value={locationOrScope} onChange={(e) => setLocationOrScope(e.target.value)} />
      </label>
      <label className="modal-field">
        Specialties / Notes
        <input value={meta} onChange={(e) => setMeta(e.target.value)} />
      </label>
      <div className="modal-foot">
        <button type="button" className="btn-outline" onClick={() => setOverlay(null)}>Cancel</button>
        <button type="submit" className="btn-primary">Save Draft</button>
      </div>
    </form>
  );
}

function ActionResultModal({ title, message }: { title: string; message: string }) {
  const { setOverlay } = useAdmin();
  return (
    <>
      <div className="modal-head">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: "#e6f6ec", color: "var(--green)", display: "grid", placeItems: "center" }}>
            <IconCheck size={18} />
          </span>
          <h2>{title}</h2>
        </div>
        <button type="button" className="modal-close" onClick={() => setOverlay(null)} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <p style={{ margin: 0, fontSize: 13.5, color: "var(--muted)", lineHeight: 1.6 }}>{message}</p>
      <div className="modal-foot">
        <button type="button" className="btn-primary" onClick={() => setOverlay(null)}>Done</button>
      </div>
    </>
  );
}
