"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { AdminShell, AdminTitle, Status } from "@/components/admin";
import { useAdmin } from "@/components/admin-provider";

export default function PaymentsPage() {
  const { invoices, setOverlay } = useAdmin();
  const paidCount = invoices.filter((i) => i.status === "Paid").length;
  const pendingCount = invoices.filter((i) => i.status === "Pending" || i.status === "Draft").length;
  const failedCount = invoices.filter((i) => i.status === "Unsuccessful").length;

  return (
    <AdminShell>
      <AdminTitle title="Payments & Setup" subtitle="Review invoices and prepare payment methods for setup." />

      <div className="metric-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <article className="metric m3">
          <span>Paid Invoices</span>
          <strong>{paidCount}</strong>
          <small>This week</small>
        </article>
        <article className="metric m1">
          <span>Pending Invoices</span>
          <strong>{pendingCount}</strong>
          <small>Payment not confirmed</small>
        </article>
        <article className="metric m2">
          <span>Unsuccessful Payments</span>
          <strong>{failedCount}</strong>
          <small>Needs coordinator follow-up</small>
        </article>
      </div>

      <div className="flow-strip" style={{ marginBottom: 0 }}>
        <span>1. Clinical Estimate Approved</span> → <span>2. Payment Link Issued in Patient Currency</span> →{" "}
        <span>3. Receipt Logged & Travel Unlocked</span>
      </div>

      <section className="admin-card">
        <div className="card-head">
          <h2>Invoices & Payments</h2>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setOverlay({ type: "create-payment-link" })}
          >
            <IconPlus size={16} /> Create Invoice
          </button>
        </div>

        <div className="case-table">
          <div className="table-row table-label" style={{ gridTemplateColumns: "1fr 1fr 1.3fr 1fr 1fr 1.2fr" }}>
            <span>Case ID</span>
            <span>Invoice #</span>
            <span>Patient</span>
            <span>Amount & Currency</span>
            <span>Status</span>
            <span>Action</span>
          </div>
          {invoices.map((inv) => (
            <div className="table-row" style={{ gridTemplateColumns: "1fr 1fr 1.3fr 1fr 1fr 1.2fr" }} key={inv.id}>
              <Link href={`/admin/cases/${inv.caseId}`} style={{ fontWeight: 650, color: "var(--navy)" }}>
                {inv.caseId}
              </Link>
              <span>
                <b>{inv.invoiceNo}</b>
                <small>Sample invoice</small>
              </span>
              <span>{inv.patient}</span>
              <strong>
                {inv.currency} {inv.amount.toLocaleString()}
              </strong>
              <span>
                <Status>{inv.status}</Status>
              </span>
              <span>
                {inv.status === "Paid" ? (
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() =>
                      setOverlay({
                        type: "record-details",
                        title: `Receipt · ${inv.invoiceNo}`,
                        subtitle: "Sample payment receipt",
                        rows: [
                          ["Case ID", inv.caseId],
                          ["Patient", inv.patient],
                          ["Amount", `${inv.currency} ${inv.amount.toLocaleString()}`],
                          ["Status", inv.status],
                        ],
                      })
                    }
                  >
                    View Receipt
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setOverlay({ type: "create-payment-link", caseId: inv.caseId })}
                  >
                    Resend Payment Link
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
