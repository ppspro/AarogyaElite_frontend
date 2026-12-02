"use client";

import React, { createContext, useContext, useState } from "react";
import {
  adminApi,
  type ActivityEntry,
  type AdminCase,
  type CaseStage,
  type CommunicationTemplate,
  type Coordinator,
  type DirectoryEntry,
  type InvoiceRecord,
  type ScheduleItem,
  type WorkflowRule,
} from "@/lib/api/admin";
import {
  initialActivities,
  initialCases,
  initialCoordinators,
  initialDirectory,
  initialInvoices,
  initialSchedule,
  initialTemplates,
  initialWorkflows,
} from "@/lib/admin-data";

export type ActiveOverlay =
  | { type: "new-enquiry" }
  | { type: "assign-coordinator"; caseId: string }
  | { type: "preview-template"; templateName?: string; recipient?: string; caseId?: string }
  | { type: "create-payment-link"; caseId?: string }
  | { type: "consent-review"; entryId: string }
  | { type: "record-details"; title: string; subtitle: string; rows: [string, string][] }
  | { type: "edit-record"; title: string; tab?: DirectoryEntry["tab"] }
  | { type: "action-result"; title: string; message: string }
  | null;

interface AdminContextValue {
  cases: AdminCase[];
  coordinators: Coordinator[];
  activities: Record<string, ActivityEntry[]>;
  schedule: ScheduleItem[];
  workflows: WorkflowRule[];
  templates: CommunicationTemplate[];
  invoices: InvoiceRecord[];
  directory: DirectoryEntry[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  overlay: ActiveOverlay;
  setOverlay: (o: ActiveOverlay) => void;
  createEnquiry: (payload: Partial<AdminCase>) => Promise<void>;
  assignCoordinator: (caseId: string, coordinatorName: string) => Promise<void>;
  updateCaseStage: (caseId: string, stage: CaseStage) => Promise<void>;
  addCaseNote: (caseId: string, text: string, kind?: ActivityEntry["kind"]) => Promise<void>;
  toggleWorkflow: (id: string) => Promise<void>;
  createPaymentLink: (payload: Omit<InvoiceRecord, "id" | "status">) => Promise<void>;
  approveStoryConsent: (id: string) => Promise<void>;
  addDirectoryItem: (item: Omit<DirectoryEntry, "id">) => void;
  addScheduleItem: (item: Omit<ScheduleItem, "id">) => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [cases, setCases] = useState<AdminCase[]>(initialCases);
  const [coordinators] = useState<Coordinator[]>(initialCoordinators);
  const [activities, setActivities] = useState<Record<string, ActivityEntry[]>>({
    "AE-2026-041": initialActivities,
  });
  const [schedule, setSchedule] = useState<ScheduleItem[]>(initialSchedule);
  const [workflows, setWorkflows] = useState<WorkflowRule[]>(initialWorkflows);
  const [templates] = useState<CommunicationTemplate[]>(initialTemplates);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(initialInvoices);
  const [directory, setDirectory] = useState<DirectoryEntry[]>(initialDirectory);
  const [searchQuery, setSearchQuery] = useState("");
  const [overlay, setOverlay] = useState<ActiveOverlay>(null);

  async function createEnquiry(payload: Partial<AdminCase>) {
    const res = await adminApi.createEnquiry(payload);
    setCases((prev) => [res.data, ...prev]);
    setOverlay({
      type: "action-result",
      title: "Enquiry Saved",
      message: `Case ${res.data.id} for ${res.data.patient} has been added to the New Enquiry lane.`,
    });
  }

  async function assignCoordinator(caseId: string, coordinatorName: string) {
    await adminApi.assignCoordinator(caseId, coordinatorName);
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? { ...c, coordinator: coordinatorName, updatedLabel: "Just now", stale48h: false }
          : c
      )
    );
    setOverlay({
      type: "action-result",
      title: "Coordinator Assigned",
      message: `${caseId} is now assigned to ${coordinatorName}.`,
    });
  }

  async function updateCaseStage(caseId: string, stage: CaseStage) {
    await adminApi.updateCaseStage(caseId, stage);
    setCases((prev) => prev.map((c) => (c.id === caseId ? { ...c, stage, updatedLabel: "Just now" } : c)));
  }

  async function addCaseNote(caseId: string, text: string, kind: ActivityEntry["kind"] = "Internal Note") {
    const res = await adminApi.addCaseNote(caseId, text, kind);
    setActivities((prev) => ({
      ...prev,
      [caseId]: [res.data as ActivityEntry, ...(prev[caseId] || [])],
    }));
  }

  async function toggleWorkflow(id: string) {
    const target = workflows.find((w) => w.id === id);
    if (!target) return;
    await adminApi.toggleWorkflow(id, !target.enabled);
    setWorkflows((prev) => prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w)));
  }

  async function createPaymentLink(payload: Omit<InvoiceRecord, "id" | "status">) {
    const res = await adminApi.createPaymentLink(payload);
    setInvoices((prev) => [res.data, ...prev]);
    setOverlay({
      type: "action-result",
      title: "Invoice Draft Saved",
      message: `Invoice ${res.data.invoiceNo} (${res.data.currency} ${res.data.amount.toLocaleString()}) has been saved. Connect your payment provider in Settings to issue live links.`,
    });
  }

  async function approveStoryConsent(id: string) {
    await adminApi.approveStoryConsent(id);
    setDirectory((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "Published", consentUploaded: true, meta: "Approved by Alex Morgan" } : d
      )
    );
    setOverlay({
      type: "action-result",
      title: "Publishing Unlocked",
      message: "Consent verified and clinical redaction confirmed. The sample story is now marked Published.",
    });
  }

  function addDirectoryItem(item: Omit<DirectoryEntry, "id">) {
    setDirectory((prev) => [{ id: `dir-${Date.now()}`, ...item }, ...prev]);
    setOverlay({
      type: "action-result",
      title: "Draft Saved",
      message: `${item.name} has been saved as a draft in Content & Directory.`,
    });
  }

  function addScheduleItem(item: Omit<ScheduleItem, "id">) {
    setSchedule((prev) => [{ id: `sch-${Date.now()}`, ...item }, ...prev]);
    setOverlay({
      type: "action-result",
      title: "Arrangement Added",
      message: `${item.title} (${item.dayLabel} · ${item.timeLabel}) has been added to Schedule & Travel.`,
    });
  }

  return (
    <AdminContext.Provider
      value={{
        cases,
        coordinators,
        activities,
        schedule,
        workflows,
        templates,
        invoices,
        directory,
        searchQuery,
        setSearchQuery,
        overlay,
        setOverlay,
        createEnquiry,
        assignCoordinator,
        updateCaseStage,
        addCaseNote,
        toggleWorkflow,
        createPaymentLink,
        approveStoryConsent,
        addDirectoryItem,
        addScheduleItem,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
  return ctx;
}
