"use client";

import Link from "next/link";
import { AdminShell, AdminTitle, CaseTable } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";

export default function DashboardPage() {
  const { cases, invoices, schedule, coordinators, setOverlay } = useAdmin();
  const newCount = cases.filter((c) => c.stage === "New Enquiry").length;
  const reportsNeededCount = cases.filter((c) => c.stage === "Documents Requested").length + 1;
  const pendingInvoicesCount = invoices.filter((i) => i.status === "Pending" || i.status === "Unsuccessful").length;
  const arrivalsCount = schedule.filter((s) => s.category === "Airport Pickups").length + 1;

  const metrics = [
    ["New Enquiries", String(newCount), "Awaiting first review"],
    ["Reports Needed", String(reportsNeededCount), "2 missing · 1 unreadable"],
    ["Payments Pending", String(pendingInvoicesCount), "2 pending · 1 unsuccessful"],
    ["Arrivals This Week", String(arrivalsCount), "Both pickups assigned"],
  ];

  return (
    <AdminShell>
      <AdminTitle title="Dashboard" subtitle="A clear view of enquiries, appointments and arrivals." />

      <div className="metric-grid">
        {metrics.map(([label, val, sub], i) => (
          <article className={`metric m${i}`} key={label}>
            <span>{label}</span>
            <strong>{val}</strong>
            <small>{sub}</small>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="admin-card">
          <div className="card-head">
            <h2>Recent Enquiries</h2>
            <Link href="/admin/enquiries">View all →</Link>
          </div>
          <CaseTable limit={5} />
        </section>

        <aside className="dashboard-aside">
          <section className="admin-card agenda">
            <h3>Upcoming Agenda · 23–29 Nov 2026</h3>
            <div>
              <b>Mon 23</b>
              <span>1 Video consultation</span>
            </div>
            <div>
              <b>Tue 24</b>
              <span>Airport arrival · Mariam A.</span>
            </div>
          </section>

          <section className="admin-card due">
            <h2>Due Today</h2>
            <p>10:00 IST</p>
            <b>□ Request imaging report</b>
            <small>AE-2026-045 · Amina N. · sample</small>
            <p>11:30 IST</p>
            <b>□ Doctor video call</b>
            <small>AE-2026-041 · Mariam A. · sample</small>
          </section>

          <section className="setup-note">
            <b>Communication setup pending</b>
            <p>WhatsApp, email and phone are not connected. Log patient messages manually for now.</p>
            <Link href="/admin/team">Review settings →</Link>
          </section>

          <section className="admin-card approvals">
            <h3>Pending Super Admin Approvals</h3>
            <p>Compliance & directory items awaiting review</p>
            <button
              type="button"
              className="approval-item"
              onClick={() => setOverlay({ type: "consent-review", entryId: "dir-st1" })}
            >
              <span>Patient Story Draft (Uzbekistan)</span>
              <b>Written Consent Pending</b>
            </button>
            <button
              type="button"
              className="approval-item"
              onClick={() =>
                setOverlay({
                  type: "record-details",
                  title: "Hospital Draft · Verification",
                  subtitle: "Sample directory record · Super Admin review",
                  rows: [
                    ["Hospital", "Garden City Care Centre"],
                    ["City", "Bengaluru"],
                    ["Specialties", "Dental care"],
                    ["Status", "Verification Required"],
                  ],
                })
              }
            >
              <span>Hospital Draft (Bengaluru)</span>
              <b>Verification Required</b>
            </button>
            <button
              type="button"
              className="approval-item"
              onClick={() => setOverlay({ type: "assign-coordinator", caseId: "AE-2026-042" })}
            >
              <span>Case AE-2026-042 (Kenya)</span>
              <b>Inactive 48+ Hours</b>
            </button>
          </section>

          <section className="admin-card workload-card">
            <h3>Coordinator Workload &amp; Routing</h3>
            <p>Active cases vs capacity · Auto-route when away</p>
            <div className="workload-list">
              {coordinators.filter((person) => person.role !== "Super Admin").map((person) => {
                const pct = Math.min(100, Math.round((person.activeCases / person.capacity) * 100));
                return <div className={`workload-row ${person.status === "Away" ? "away" : ""}`} key={person.id}>
                  <div><strong>{person.name}</strong><span>{person.activeCases} / {person.capacity} cases · {person.status}</span></div>
                  <i><b style={{ width: `${pct}%` }} /></i>
                </div>;
              })}
            </div>
          </section>
        </aside>
      </div>
    </AdminShell>
  );
}
