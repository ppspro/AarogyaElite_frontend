"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminShell, AdminTitle, Status } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";
import type { CaseStage } from "@/lib/api/admin";

const STAGES: CaseStage[] = [
  "New Enquiry",
  "Documents Requested",
  "Clinical Review",
  "Estimate Sent",
  "Payment Pending",
  "Confirmed for Travel",
];

export default function EnquiriesPage() {
  const { cases, setOverlay } = useAdmin();
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [view, setView] = useState<"board" | "table">("board");

  const filtered = cases.filter((c) => {
    if (sourceFilter !== "All" && c.source !== sourceFilter) return false;
    if (typeFilter !== "All" && c.type !== typeFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        c.id.toLowerCase().includes(q) ||
        c.patient.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.specialty.toLowerCase().includes(q)
      );
    }
    return true;
  });

  function resetFilters() {
    setQuery("");
    setSourceFilter("All");
    setTypeFilter("All");
  }

  return (
    <AdminShell>
      <AdminTitle title="Enquiries & Pipeline" subtitle="Track each enquiry from first contact to confirmed travel." />

      <div className="pipeline-filters">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search case ID or patient"
        />
        <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
          <option value="All">Source: All</option>
          <option value="Website">Website</option>
          <option value="WhatsApp">WhatsApp</option>
          <option value="Email">Email</option>
          <option value="Phone">Phone</option>
        </select>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="All">Request Type: All</option>
          <option value="Consultation">Consultation</option>
          <option value="Second opinion">Second opinion</option>
          <option value="Estimate">Estimate</option>
        </select>
        <div className="view-toggle">
          <button type="button" className={view === "table" ? "active" : ""} onClick={() => setView("table")}>
            Table
          </button>
          <button type="button" className={view === "board" ? "active" : ""} onClick={() => setView("board")}>
            Board
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: 48 }}>
          <h3>No matching enquiries</h3>
          <p style={{ color: "var(--muted)", fontSize: 13.5 }}>
            No sample cases match the current search or filter criteria.
          </p>
          <button type="button" className="btn-outline" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      ) : view === "board" ? (
        <div className="board">
          {STAGES.map((stage) => {
            const laneCases = filtered.filter((c) => c.stage === stage);
            return (
              <section className="board-lane" key={stage}>
                <div className="board-lane-head">
                  <span>{stage}</span>
                  <i>{laneCases.length}</i>
                </div>
                {laneCases.map((c) => (
                  <article className="board-card" key={c.id}>
                    <div className="board-card-top">
                      <Link href={`/admin/cases/${c.id}`} style={{ fontWeight: 650, color: "var(--navy)" }}>
                        {c.id}
                      </Link>
                      <em>{c.source}</em>
                    </div>
                    <Link href={`/admin/cases/${c.id}`}>
                      <b>
                        {c.patient} · {c.country}
                      </b>
                    </Link>
                    <p>
                      {c.specialty} · {c.procedure}
                    </p>
                    {c.stale48h && <Status>No update for 48h</Status>}
                    <div className="board-card-foot">
                      <span style={{ color: c.coordinator === "Unassigned" ? "#b45309" : "var(--ink)", fontWeight: 600 }}>
                        {c.coordinator}
                      </span>
                      {c.coordinator === "Unassigned" ? (
                        <button
                          type="button"
                          className="inline-assign-btn"
                          onClick={() => setOverlay({ type: "assign-coordinator", caseId: c.id })}
                        >
                          Assign
                        </button>
                      ) : (
                        <small style={{ color: "var(--muted)" }}>{c.updatedLabel}</small>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            );
          })}
        </div>
      ) : (
        <section className="admin-card">
          <div className="case-table">
            <div className="table-row table-label" style={{ gridTemplateColumns: "1fr 1.2fr 1fr 1.1fr 1.4fr 1.1fr 0.8fr 0.9fr" }}>
              <span>Case ID</span>
              <span>Patient & Country</span>
              <span>Specialty</span>
              <span>Current Stage</span>
              <span>Next Required Action</span>
              <span>Coordinator</span>
              <span>Updated</span>
              <span>Action</span>
            </div>
            {filtered.map((c) => (
              <div
                className="table-row"
                style={{ gridTemplateColumns: "1fr 1.2fr 1fr 1.1fr 1.4fr 1.1fr 0.8fr 0.9fr" }}
                key={c.id}
              >
                <Link href={`/admin/cases/${c.id}`} style={{ fontWeight: 650, color: "var(--navy)" }}>
                  {c.id}
                </Link>
                <span>
                  <b>{c.patient}</b>
                  <small>{c.country}</small>
                </span>
                <span>{c.specialty}</span>
                <span>
                  <Status>{c.stage}</Status>
                </span>
                <span style={{ color: "var(--muted)", fontSize: 12.5 }}>{c.nextAction}</span>
                <span className={c.coordinator === "Unassigned" ? "warning" : ""}>{c.coordinator}</span>
                <span style={{ color: "var(--muted)" }}>{c.updatedLabel}</span>
                <span>
                  {c.coordinator === "Unassigned" ? (
                    <button
                      type="button"
                      className="inline-assign-btn"
                      onClick={() => setOverlay({ type: "assign-coordinator", caseId: c.id })}
                    >
                      Assign
                    </button>
                  ) : (
                    <Link href={`/admin/cases/${c.id}`} style={{ color: "var(--green)", fontWeight: 650 }}>
                      Open Case →
                    </Link>
                  )}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </AdminShell>
  );
}
