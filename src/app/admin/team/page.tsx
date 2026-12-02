"use client";

import { Fragment, useState } from "react";
import { AdminShell, AdminTitle, Status } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";

type TeamTab = "Staff & Channels" | "Roles & Permissions" | "Audit Log & Governance";

export default function TeamSettingsPage() {
  const { coordinators, setOverlay } = useAdmin();
  const [tab, setTab] = useState<TeamTab>("Staff & Channels");

  return (
    <AdminShell>
      <AdminTitle title="Team & Settings" subtitle="Manage case ownership, staff availability and contact channels." />

      <section className="admin-card">
        <div className="tabs">
          {(["Staff & Channels", "Roles & Permissions", "Audit Log & Governance"] as TeamTab[]).map((t) => (
            <button type="button" key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>

        {tab === "Staff & Channels" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <div className="card-head">
                <div>
                  <h2>Staff & Coordinators</h2>
                  <small style={{ color: "var(--muted)" }}>12 assigned cases · 1 unassigned enquiry · sample workspace</small>
                </div>
              </div>
              <div className="case-table">
                <div className="table-row table-label" style={{ gridTemplateColumns: "1.3fr 1fr 0.8fr 0.9fr 1fr 1fr" }}>
                  <span>Name</span>
                  <span>Role</span>
                  <span>Active Cases</span>
                  <span>Status</span>
                  <span>Backup Coordinator</span>
                  <span>Action</span>
                </div>
                {coordinators.map((c) => (
                  <div className="table-row" style={{ gridTemplateColumns: "1.3fr 1fr 0.8fr 0.9fr 1fr 1fr" }} key={c.id}>
                    <strong>{c.name}</strong>
                    <span>{c.role}</span>
                    <span>{c.activeCases}</span>
                    <span>
                      <Status>{c.status}</Status>
                    </span>
                    <span>{c.backup}</span>
                    <span>
                      {c.status === "Away" ? (
                        <button
                          type="button"
                          className="inline-assign-btn"
                          onClick={() => setOverlay({ type: "assign-coordinator", caseId: "AE-2026-044" })}
                        >
                          Reassign Cases →
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() =>
                            setOverlay({
                              type: "record-details",
                              title: c.name,
                              subtitle: `${c.role} · Sample profile`,
                              rows: [
                                ["Active Cases", `${c.activeCases} of ${c.capacity}`],
                                ["Availability", c.status],
                                ["Backup Coordinator", c.backup],
                              ],
                            })
                          }
                        >
                          Manage →
                        </button>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="setup-note">
              <b>Communication Channels (Not Connected)</b>
              <p>
                WhatsApp Business API, SMTP/Email, and Telephony webhooks are configured as environment placeholders.
                Connect your backend endpoints at <code>NEXT_PUBLIC_API_BASE_URL</code> to enable live outbound messaging.
              </p>
            </div>
          </div>
        )}

        {tab === "Roles & Permissions" && (
          <div>
            <h2>Roles & Permissions</h2>
            <p style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 4 }}>
              Role-based access boundaries across operations
            </p>
            <div className="permission-table">
              <b>Permission / Capability</b>
              <b>Super Admin</b>
              <b>Senior Coordinator</b>
              <b>Clinical Liaison</b>
              <b>Finance Lead</b>
              {[
                ["Patient Intake & Case Routing", "Full Access", "Full Access", "Read Only", "No Access"],
                ["Medical Reports & Clinical Notes", "Full Access", "Full Access", "Full Access", "No Access"],
                ["Estimates & Payment Link Invoicing", "Full Access", "Read Only", "No Access", "Full Access"],
                ["Patient Story Verification & Publishing Consent", "Full Access", "Draft Only", "Redaction Review", "No Access"],
              ].map(([cap, a, b, c, d]) => (
                <Fragment key={cap}>
                  <span>{cap}</span>
                  <strong>{a}</strong>
                  <span>{b}</span>
                  <span>{c}</span>
                  <span>{d}</span>
                </Fragment>
              ))}
            </div>
          </div>
        )}

        {tab === "Audit Log & Governance" && (
          <div>
            <h2>Audit Log & Governance</h2>
            <p style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 4 }}>
              Recent administrative actions in the sample workspace
            </p>
            {[
              ["23 Nov 2026 · 09:30 IST", "Alex Morgan", "Reviewed pending consent story AE-2026-034"],
              ["23 Nov 2026 · 09:12 IST", "Sana Farooq", "Flagged Imaging summary.jpg for re-upload on AE-2026-041"],
              ["22 Nov 2026 · 16:40 IST", "Meera Shah", "Prepared indicative estimate EST-S041 (USD 11,450)"],
            ].map(([time, actor, action]) => (
              <div
                key={time + actor}
                style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #eef0f0", fontSize: 13 }}
              >
                <div>
                  <strong style={{ color: "var(--navy)" }}>{actor}</strong> — {action}
                </div>
                <span style={{ color: "var(--muted)" }}>{time}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </AdminShell>
  );
}
