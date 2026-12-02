"use client";

import { AdminShell, AdminTitle } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";

export default function AutomationsPage() {
  const { workflows, templates, toggleWorkflow, setOverlay } = useAdmin();

  return (
    <AdminShell>
      <AdminTitle title="Automations & Templates" subtitle="Manage routine follow-ups and patient messages." />

      <div className="flow-strip">
        <span>1. Trigger Event Detected</span> → <span>2. Draft Prepared From Approved Template</span> →{" "}
        <span>3. Coordinator Reviews & Sends (or Logs Manually)</span>
      </div>

      <div className="dashboard-grid">
        <section className="admin-card">
          <div className="card-head">
            <h2>Workflow Rules</h2>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>
              Design preferences only. Outbound delivery stays off until a channel is connected.
            </span>
          </div>
          {workflows.map((wf) => (
            <div
              key={wf.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "12px 0",
                borderTop: "1px solid #eef0f0",
              }}
            >
              <div>
                <strong style={{ display: "block", fontSize: 14, color: "var(--navy)" }}>{wf.title}</strong>
                <small style={{ color: "var(--muted)" }}>{wf.description}</small>
              </div>
              <button
                type="button"
                className={`switch ${wf.enabled ? "on" : ""}`}
                onClick={() => toggleWorkflow(wf.id)}
              >
                {wf.enabled ? "On" : "Off"}
              </button>
            </div>
          ))}
        </section>

        <section className="admin-card">
          <div className="card-head">
            <h2>Communication Templates</h2>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{templates.length} templates</span>
          </div>
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                padding: "11px 0",
                borderTop: "1px solid #eef0f0",
              }}
            >
              <div>
                <strong style={{ display: "block", fontSize: 13.5, color: "var(--navy)" }}>{tpl.name}</strong>
                <small style={{ color: "var(--muted)" }}>{tpl.description}</small>
              </div>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setOverlay({ type: "preview-template", templateName: tpl.name })}
              >
                Preview
              </button>
            </div>
          ))}
        </section>
      </div>
    </AdminShell>
  );
}
