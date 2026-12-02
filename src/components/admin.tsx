"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconBell,
  IconBolt,
  IconCalendar,
  IconClipboardText,
  IconCreditCard,
  IconFileText,
  IconFolder,
  IconLayoutDashboard,
  IconPlus,
  IconSearch,
  IconUsers,
} from "@tabler/icons-react";
import { useAdmin } from "@/components/admin-provider";
import { AdminOverlays } from "@/components/admin-overlays";

const links = [
  ["Dashboard", "/admin", IconLayoutDashboard],
  ["Enquiries & Pipeline", "/admin/enquiries", IconClipboardText],
  ["Patient Case Dossier", "/admin/cases/AE-2026-041", IconFolder],
  ["Schedule & Travel", "/admin/schedule", IconCalendar],
  ["Automations & Templates", "/admin/automations", IconBolt],
  ["Payments & Setup", "/admin/payments", IconCreditCard],
  ["Content & Directory", "/admin/content", IconFileText],
  ["Team & Settings", "/admin/team", IconUsers],
] as const;

export function AdminLogo() {
  return (
    <Link href="/admin" className="admin-logo" aria-label="AarogyaElite Operations">
      <img src="/figma/logo.png" alt="AarogyaElite" style={{ height: 40, width: "auto", objectFit: "contain" }} />
    </Link>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { searchQuery, setSearchQuery, setOverlay } = useAdmin();
  const activeTitle =
    links.find((x) => (x[1] === "/admin" ? path === "/admin" : path.startsWith(x[1])))?.[0] || "Dashboard";

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <AdminLogo />
        <p className="side-label">OPERATIONS</p>
        <nav>
          {links.map(([name, href, Icon]) => {
            const isActive = href === "/admin" ? path === "/admin" : path.startsWith(href);
            return (
              <Link href={href} className={isActive ? "active" : ""} key={href}>
                <Icon size={18} />
                {name}
              </Link>
            );
          })}
        </nav>
        <div className="side-bottom">
          <span>Internal access only</span>
          <Link href="/">← Public website</Link>
          <Link href="/admin/team">Help & support</Link>
          <Link className="signout" href="/admin/sign-in">
            Sign out
          </Link>
        </div>
      </aside>

      <div className="admin-content">
        <header className="admin-head">
          <div className="admin-breadcrumb">
            Operations / <strong>{activeTitle}</strong>
          </div>
          <label className="admin-search">
            <IconSearch size={16} />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cases, patients, doctors..."
            />
          </label>
          <button
            type="button"
            className="notification"
            aria-label="Notifications"
            onClick={() =>
              setOverlay({
                type: "record-details",
                title: "Pending Notifications",
                subtitle: "Sample operational alerts",
                rows: [
                  ["AE-2026-042 · Daniel O.", "Unassigned for 48+ hours"],
                  ["AE-2026-045 · Amina N.", "Imaging summary needs re-upload"],
                  ["AE-2026-034 · Nadia R.", "Story consent awaiting Super Admin review"],
                ],
              })
            }
          >
            <IconBell size={18} />
            <i />
          </button>
          <button type="button" className="new-enquiry" onClick={() => setOverlay({ type: "new-enquiry" })}>
            <IconPlus size={16} /> New Enquiry
          </button>
          <div className="admin-person">
            <b>AM</b>
            <span>
              Alex Morgan
              <small>Super Admin</small>
            </span>
          </div>
        </header>
        <div className="admin-main">{children}</div>
      </div>
      <AdminOverlays />
    </div>
  );
}

export function AdminTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="admin-title">
      <small>SAMPLE DATA · Patient names, cases and invoices are fictional.</small>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

export function Status({ children }: { children: React.ReactNode }) {
  const v = String(children);
  return <span className={`status ${v.toLowerCase().replaceAll(" ", "-")}`}>{children}</span>;
}

export function CaseTable({ limit }: { limit?: number }) {
  const { cases, searchQuery, setOverlay } = useAdmin();
  const filtered = cases.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.id.toLowerCase().includes(q) ||
      c.patient.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q) ||
      c.specialty.toLowerCase().includes(q)
    );
  });
  const rows = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="case-table">
      <div className="table-row table-label">
        <span>Case ID</span>
        <span>Patient & Country</span>
        <span>Source</span>
        <span>Request Type</span>
        <span>Assigned Coordinator</span>
        <span>Status</span>
      </div>
      {rows.map((c) => (
        <div className="table-row" key={c.id}>
          <Link href={`/admin/cases/${c.id}`} style={{ fontWeight: 650, color: "var(--navy)" }}>
            {c.id}
          </Link>
          <Link href={`/admin/cases/${c.id}`}>
            <b>{c.patient}</b>
            <small>{c.country} · sample</small>
          </Link>
          <span>{c.source}</span>
          <span>{c.type}</span>
          <span className={c.coordinator === "Unassigned" ? "warning" : ""}>
            {c.coordinator}
            {c.coordinator === "Unassigned" && (
              <button
                type="button"
                className="inline-assign-btn"
                onClick={() => setOverlay({ type: "assign-coordinator", caseId: c.id })}
              >
                Assign
              </button>
            )}
          </span>
          <span>
            <Status>{c.stage}</Status>
          </span>
        </div>
      ))}
      <small className="table-foot">
        Showing {rows.length} of {cases.length} active sample cases · Updated 09:30 IST
      </small>
    </div>
  );
}
