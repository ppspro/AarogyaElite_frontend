"use client";

import { useState } from "react";
import { IconPlus } from "@tabler/icons-react";
import { AdminShell, AdminTitle, Status } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";
import type { DirectoryEntry } from "@/lib/api/admin";

const TABS: DirectoryEntry["tab"][] = [
  "Hospitals",
  "Doctors",
  "Specialties & Procedures",
  "Patient Stories",
  "Medical Insights",
];

export default function ContentDirectoryPage() {
  const { directory, setOverlay } = useAdmin();
  const [activeTab, setActiveTab] = useState<DirectoryEntry["tab"]>("Hospitals");
  const rows = directory.filter((d) => d.tab === activeTab);

  return (
    <AdminShell>
      <AdminTitle title="Content & Directory" subtitle="Review directory information and publication permissions." />

      <section className="admin-card">
        <div className="tabs">
          {TABS.map((t) => (
            <button type="button" key={t} className={activeTab === t ? "active" : ""} onClick={() => setActiveTab(t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="card-head">
          <div>
            <h2>{activeTab}</h2>
            <small style={{ color: "var(--muted)" }}>
              Review and verify directory entries before publication.
            </small>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              setOverlay({
                type: "edit-record",
                title: `Add ${activeTab.replace(/s$/, "")}`,
                tab: activeTab,
              })
            }
          >
            <IconPlus size={16} /> Add Entry
          </button>
        </div>

        <div className="case-table">
          <div className="table-row table-label" style={{ gridTemplateColumns: "1.5fr 1fr 1.2fr 1fr 1.1fr" }}>
            <span>Entry</span>
            <span>Location / Scope</span>
            <span>Details</span>
            <span>Verification</span>
            <span>Action</span>
          </div>
          {rows.map((item) => (
            <div className="table-row" style={{ gridTemplateColumns: "1.5fr 1fr 1.2fr 1fr 1.1fr" }} key={item.id}>
              <span>
                <b>{item.name}</b>
                <small>{item.subtitle}</small>
              </span>
              <span>{item.locationOrScope}</span>
              <span>{item.meta}</span>
              <span>
                <Status>{item.status}</Status>
              </span>
              <span>
                {item.tab === "Patient Stories" ? (
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setOverlay({ type: "consent-review", entryId: item.id })}
                  >
                    Consent Review →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() =>
                      setOverlay({
                        type: "record-details",
                        title: item.name,
                        subtitle: "Sample directory record · Super Admin review",
                        rows: [
                          ["Category", item.tab],
                          ["Location / Scope", item.locationOrScope],
                          ["Details", item.meta],
                          ["Status", item.status],
                        ],
                      })
                    }
                  >
                    Review details →
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
