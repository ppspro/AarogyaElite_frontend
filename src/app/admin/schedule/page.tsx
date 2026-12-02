"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminShell, AdminTitle, Status } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";

const WEEKS = ["16–22 November 2026", "23–29 November 2026", "30 Nov – 6 Dec 2026"];

export default function SchedulePage() {
  const { schedule, setOverlay } = useAdmin();
  const [weekIdx, setWeekIdx] = useState(1);

  const categories = ["Doctor Video Calls", "Visa Deadlines", "Airport Pickups"] as const;

  return (
    <AdminShell>
      <AdminTitle title="Schedule & Travel" subtitle="Coordinate appointments and travel across time zones." />

      <div className="admin-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <strong style={{ fontSize: 16, color: "var(--navy)" }}>{WEEKS[weekIdx]}</strong>
          <small style={{ display: "block", color: "var(--muted)" }}>All times in IST (UTC+05:30)</small>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className="btn-outline"
            disabled={weekIdx === 0}
            onClick={() => setWeekIdx((i) => Math.max(0, i - 1))}
          >
            ‹ Previous
          </button>
          <button
            type="button"
            className="btn-outline"
            disabled={weekIdx === WEEKS.length - 1}
            onClick={() => setWeekIdx((i) => Math.min(WEEKS.length - 1, i + 1))}
          >
            Next ›
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {categories.map((cat) => {
          const items = schedule.filter((s) => s.category === cat);
          return (
            <section className="admin-card" key={cat}>
              <div className="card-head">
                <h2>{cat}</h2>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>Coordination handoff</span>
              </div>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "150px 1.2fr 1.2fr auto auto",
                    gap: 12,
                    alignItems: "center",
                    padding: "12px 0",
                    borderTop: "1px solid #eef0f0",
                    fontSize: 13.5,
                  }}
                >
                  <div>
                    <strong style={{ color: "var(--navy)", display: "block" }}>{item.dayLabel}</strong>
                    <small style={{ color: "var(--muted)" }}>{item.timeLabel}</small>
                  </div>
                  <div>
                    <strong>{item.patient}</strong>
                    <Link href={`/admin/cases/${item.caseId}`} style={{ display: "block", fontSize: 12, color: "var(--green)" }}>
                      {item.caseId}
                    </Link>
                  </div>
                  <div>
                    <strong style={{ display: "block" }}>{item.title}</strong>
                    <small style={{ color: "var(--muted)" }}>{item.subtitle}</small>
                  </div>
                  <Status>{item.status}</Status>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() =>
                      setOverlay({
                        type: "preview-template",
                        templateName: cat === "Airport Pickups" ? "Airport Pickup" : "Doctor Consultation",
                        caseId: item.caseId,
                        recipient: item.patient,
                      })
                    }
                  >
                    Send Reminder
                  </button>
                </div>
              ))}
            </section>
          );
        })}
      </div>
    </AdminShell>
  );
}
