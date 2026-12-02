"use client";

import { use, useState } from "react";
import { AdminShell, AdminTitle, Status } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";
import type { CaseStage } from "@/lib/api/admin";

const STAGES: { step: string; stage: CaseStage }[] = [
  { step: "01 New Enquiry", stage: "New Enquiry" },
  { step: "02 Documents Requested", stage: "Documents Requested" },
  { step: "03 Clinical Review", stage: "Clinical Review" },
  { step: "04 Estimate Sent", stage: "Estimate Sent" },
  { step: "05 Payment Pending", stage: "Payment Pending" },
  { step: "06 Confirmed for Travel", stage: "Confirmed for Travel" },
];

type DossierTab = "Medical Reports" | "Hospital & Doctor Options" | "Treatment Estimate" | "Visa & Travel";

export default function CaseDossierPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { cases, activities, updateCaseStage, addCaseNote, setOverlay } = useAdmin();
  const caseRecord = cases.find((c) => c.id === id) || cases[0];
  const [tab, setTab] = useState<DossierTab>("Medical Reports");
  const [note, setNote] = useState("");
  const [templateChoice, setTemplateChoice] = useState("");

  const stageIndex = STAGES.findIndex((s) => s.stage === caseRecord.stage);
  const logEntries = activities[caseRecord.id] || activities["AE-2026-041"] || [];
  const initials = caseRecord.patient
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function saveNote() {
    if (!note.trim()) return;
    await addCaseNote(caseRecord.id, note.trim(), "Internal Note");
    setNote("");
  }

  return (
    <AdminShell>
      <AdminTitle title="Patient Case Dossier" subtitle="Records, care options and travel details in one place." />

      <section className="dossier-top">
        <div className="case-avatar">{initials}</div>
        <div className="dossier-meta">
          <h2>{caseRecord.id}</h2>
          <p>
            {caseRecord.patient} · {caseRecord.country} · sample patient
          </p>
          <div className="pill-row">
            <span>{caseRecord.specialty}</span>
            <span>{caseRecord.type}</span>
            <span>Source: {caseRecord.source}</span>
            <span>{caseRecord.language}</span>
          </div>
        </div>
        <div className="dossier-actions">
          <button
            type="button"
            className="btn-outline"
            onClick={() => setOverlay({ type: "assign-coordinator", caseId: caseRecord.id })}
          >
            Coordinator: {caseRecord.coordinator} ▾
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              setOverlay({
                type: "preview-template",
                caseId: caseRecord.id,
                recipient: caseRecord.email || `${caseRecord.patient} · sample`,
              })
            }
          >
            Send Message
          </button>
        </div>
        <div className="case-progress">
          {STAGES.map((s, i) => (
            <button
              type="button"
              key={s.step}
              className={i === stageIndex ? "current" : i < stageIndex ? "done" : ""}
              onClick={() => updateCaseStage(caseRecord.id, s.stage)}
            >
              {s.step}
            </button>
          ))}
        </div>
      </section>

      <div className="dossier-layout">
        <section className="admin-card">
          <div className="tabs">
            {(["Medical Reports", "Hospital & Doctor Options", "Treatment Estimate", "Visa & Travel"] as DossierTab[]).map(
              (t) => (
                <button type="button" key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
                  {t}
                </button>
              )
            )}
          </div>

          {tab === "Medical Reports" && (
            <div>
              <div className="card-head">
                <h2>Medical Reports</h2>
                <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
                  Last received 23 Nov 2026 · Case {caseRecord.id} · 3 files attached
                </span>
              </div>
              {[
                ["PDF", "Cardiology summary.pdf", "PDF · 2.1 MB · Uploaded 22 Nov 2026", "Verified"],
                ["PDF", "ECG report.pdf", "PDF · 1.4 MB · Uploaded 22 Nov 2026", "Verified"],
                ["JPG", "Imaging summary.jpg", "JPG · 840 KB · Uploaded 22 Nov 2026", "Needs Re-upload"],
              ].map(([ext, name, meta, status]) => (
                <div className="file-row" key={name}>
                  <div className="file-badge">{ext}</div>
                  <div className="file-info">
                    <strong>{name}</strong>
                    <small>{meta}</small>
                  </div>
                  <Status>{status}</Status>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() =>
                      setOverlay({
                        type: "record-details",
                        title: name,
                        subtitle: "Sample clinical document preview",
                        rows: [
                          ["Case ID", caseRecord.id],
                          ["Document", name],
                          ["Metadata", meta],
                          ["Review Status", status],
                        ],
                      })
                    }
                  >
                    Preview
                  </button>
                </div>
              ))}
              <div className="alert-banner">
                <strong>Imaging summary needs a clearer copy</strong> — The scan is unreadable. Request a high-resolution PDF before clinical review.
              </div>
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  setOverlay({
                    type: "preview-template",
                    templateName: "Medical Document Request",
                    caseId: caseRecord.id,
                    recipient: caseRecord.email || `${caseRecord.patient} · sample`,
                  })
                }
              >
                Request Missing Reports
              </button>
            </div>
          )}

          {tab === "Hospital & Doctor Options" && (
            <div>
              <div className="card-head">
                <h2>Hospital & Doctor Options</h2>
                <span style={{ fontSize: 12.5, color: "var(--muted)" }}>Owner: Dr Nisha Kapoor · Clinical liaison</span>
              </div>
              <div className="flow-strip">
                <span>1. Reports Verified</span> → <span>2. Specialist Shortlist Reviewed</span> →{" "}
                <span>3. Options Shared With Patient</span>
              </div>
              {[
                {
                  name: "Riverside Specialist Hospital · Delhi NCR · Dr. Anika Rao",
                  status: "Ready to Share",
                  scope: "Proposed scope: Cardiac assessment and planned angiography; procedure timing confirmed after in-person evaluation.",
                  stay: "Estimated stay: 7–10 days in India · final duration after assessment.",
                  note: "Internal clinical liaison note: Readable reports reviewed. Share option with patient.",
                },
                {
                  name: "Harbour Medical Centre · Mumbai · Dr. Rohan Sen",
                  status: "Awaiting Doctor Slot",
                  scope: "Proposed scope: Cardiac specialist review and diagnostic assessment.",
                  stay: "Estimated stay: 5–7 days in India · subject to doctor review.",
                  note: "Internal clinical liaison note: Hospital has the reports. Confirming video slot.",
                },
              ].map((opt) => (
                <div key={opt.name} style={{ border: "1px solid var(--line)", borderRadius: 8, padding: 14, marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <strong style={{ color: "var(--navy)", fontSize: 14 }}>{opt.name}</strong>
                    <Status>{opt.status}</Status>
                  </div>
                  <p style={{ margin: "4px 0", fontSize: 13 }}>{opt.scope}</p>
                  <p style={{ margin: "4px 0", fontSize: 12.5, color: "var(--muted)" }}>{opt.stay}</p>
                  <small style={{ color: "var(--green)", fontWeight: 600 }}>{opt.note}</small>
                </div>
              ))}
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  setOverlay({
                    type: "preview-template",
                    templateName: "Hospital Recommendation",
                    caseId: caseRecord.id,
                    recipient: caseRecord.email || `${caseRecord.patient} · sample`,
                  })
                }
              >
                Share Options With Patient
              </button>
            </div>
          )}

          {tab === "Treatment Estimate" && (
            <div>
              <div className="card-head">
                <h2>Treatment Estimate · EST-S041</h2>
                <Status>Draft Ready</Status>
              </div>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 0 }}>
                Owner: {caseRecord.coordinator} · Indicative sample estimate, subject to hospital confirmation.
              </p>
              <div style={{ border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden", marginBottom: 14 }}>
                {[
                  ["Hospital & procedure package", "USD 8,000"],
                  ["Specialist & diagnostics", "USD 3,100"],
                  ["Airport transfers & coordination fee", "USD 350"],
                ].map(([label, amt]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "11px 14px", borderBottom: "1px solid #eef0f0", fontSize: 13.5 }}>
                    <span>{label}</span>
                    <strong>{amt}</strong>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", background: "#f5f8fa", fontWeight: 700, color: "var(--navy)" }}>
                  <span>Total Indicative Estimate</span>
                  <span>USD 11,450</span>
                </div>
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>
                <div><strong>Included:</strong> hospital package, specialist review, diagnostics and airport pickup & interpreter.</div>
                <div><strong>Excluded:</strong> international flights, accommodation extensions and care outside agreed scope.</div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    setOverlay({
                      type: "preview-template",
                      templateName: "Treatment Estimate",
                      caseId: caseRecord.id,
                      recipient: caseRecord.email || `${caseRecord.patient} · sample`,
                    })
                  }
                >
                  Send Estimate for Approval
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setOverlay({ type: "create-payment-link", caseId: caseRecord.id })}
                >
                  Create Payment Link
                </button>
              </div>
            </div>
          )}

          {tab === "Visa & Travel" && (
            <div>
              <div className="card-head">
                <h2>Visa & Travel</h2>
                <span style={{ fontSize: 12.5, color: "var(--muted)" }}>Owner: {caseRecord.coordinator}</span>
              </div>
              {[
                ["1. Hospital Visa Invitation Letter", "Issued", "Unlocked after estimate approval. Hospital issues the invitation; coordinator verifies passport details."],
                ["2. Medical Visa Application", "In Progress", "Starts after invitation is issued. Patient submits application with embassy/e-Medical Visa desk."],
                ["3. Flight Arrival Details", "Confirmed", "02 Dec 2026, 10:30 IST · Delhi T3 · Verified arrival details."],
                ["4. Driver & Recovery Stay Assignment", "Issued", "Driver: Arun Mehta · Garden Residence assigned."],
              ].map(([stepTitle, st, desc]) => (
                <div key={stepTitle} style={{ border: "1px solid var(--line)", borderRadius: 8, padding: 12, marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <strong style={{ fontSize: 13.5, color: "var(--navy)" }}>{stepTitle}</strong>
                    <Status>{st}</Status>
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)" }}>{desc}</p>
                </div>
              ))}
              <small style={{ color: "var(--muted)" }}>
                Visa decisions remain with the relevant authority. AarogyaElite coordinates hospital invitation documentation.
              </small>
            </div>
          )}
        </section>

        <aside className="admin-card">
          <div className="card-head">
            <h2>Activity & Message Log</h2>
            <small style={{ color: "var(--muted)" }}>23 November 2026</small>
          </div>
          {logEntries.map((entry) => (
            <div className="activity-entry" key={entry.id}>
              <div className="activity-entry-head">
                <Status>{entry.kind}</Status>
                <span>{entry.time}</span>
              </div>
              <p>{entry.text}</p>
            </div>
          ))}

          <div className="activity-composer">
            <select
              value={templateChoice}
              onChange={(e) => {
                setTemplateChoice(e.target.value);
                if (e.target.value) setNote(e.target.value);
              }}
            >
              <option value="">Insert Template ▾</option>
              <option value="Requested high-resolution PDF copy of imaging summary.">Request clearer imaging PDF</option>
              <option value="Confirmed doctor video consultation availability in IST.">Confirm IST consultation slot</option>
              <option value="Hospital visa invitation letter verified and shared.">Visa invitation verified</option>
            </select>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note for the team..."
            />
            <button type="button" className="btn-navy" onClick={saveNote}>
              Save Note
            </button>
          </div>
        </aside>
      </div>
    </AdminShell>
  );
}
