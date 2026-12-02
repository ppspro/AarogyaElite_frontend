import { ApiError, apiRequest } from "@/lib/api/client";

export type CaseStage =
  | "New Enquiry"
  | "Documents Requested"
  | "Clinical Review"
  | "Estimate Sent"
  | "Payment Pending"
  | "Confirmed for Travel";

export type CaseSource = "Website" | "WhatsApp" | "Email" | "Phone";
export type RequestType = "Consultation" | "Second opinion" | "Estimate";

export interface AdminCase {
  id: string;
  patient: string;
  country: string;
  specialty: string;
  procedure: string;
  source: CaseSource;
  type: RequestType;
  language: string;
  coordinator: string;
  stage: CaseStage;
  nextAction: string;
  updatedLabel: string;
  stale48h?: boolean;
  phone?: string;
  email?: string;
  notes?: string;
}

export interface Coordinator {
  id: string;
  name: string;
  initials: string;
  role: string;
  activeCases: number;
  capacity: number;
  status: "Available" | "Away";
  backup: string;
  recommended?: boolean;
}

export interface ActivityEntry {
  id: string;
  dateGroup: string;
  kind: "Internal Note" | "Email Draft" | "WhatsApp Log" | "System";
  time: string;
  text: string;
}

export interface InvoiceRecord {
  id: string;
  caseId: string;
  patient: string;
  invoiceNo: string;
  description: string;
  amount: number;
  currency: "USD" | "AED" | "GBP" | "EUR";
  dueDate: string;
  status: "Paid" | "Pending" | "Unsuccessful" | "Draft";
}

export interface ScheduleItem {
  id: string;
  category: "Doctor Video Calls" | "Visa Deadlines" | "Airport Pickups";
  dayLabel: string;
  timeLabel: string;
  patient: string;
  caseId: string;
  title: string;
  subtitle: string;
  status: "Confirmed" | "Reschedule Requested" | "Reminder Sent" | "Pickup Assigned";
}

export interface WorkflowRule {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

export interface CommunicationTemplate {
  id: string;
  name: string;
  description: string;
  channel: "Email" | "WhatsApp";
  subject: string;
  body: string;
}

export interface DirectoryEntry {
  id: string;
  tab: "Hospitals" | "Doctors" | "Specialties & Procedures" | "Patient Stories" | "Medical Insights";
  name: string;
  subtitle: string;
  locationOrScope: string;
  meta: string;
  status: "Verified" | "Draft" | "Consent Pending" | "Published";
  consentUploaded?: boolean;
  storyPreview?: string;
}

async function withFallback<T>(fn: () => Promise<T>, fallback: T): Promise<{ data: T; live: boolean }> {
  try {
    const data = await fn();
    return { data, live: true };
  } catch (err) {
    if (err instanceof ApiError || err instanceof TypeError) {
      return { data: fallback, live: false };
    }
    return { data: fallback, live: false };
  }
}

export const adminApi = {
  signIn: (email: string, password: string) =>
    withFallback(
      () => apiRequest<{ token: string; user: { name: string; role: string } }>("/admin/auth/sign-in", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
      { token: "demo-session", user: { name: "Alex Morgan", role: "Super Admin" } }
    ),

  createEnquiry: (payload: Partial<AdminCase>) =>
    withFallback(
      () => apiRequest<AdminCase>("/admin/enquiries", { method: "POST", body: JSON.stringify(payload) }),
      {
        id: `AE-2026-${Math.floor(53 + Math.random() * 40)}`,
        patient: payload.patient || "New Patient",
        country: payload.country || "Kenya",
        specialty: payload.specialty || "General Consultation",
        procedure: payload.type || "Consultation",
        source: (payload.source as CaseSource) || "Phone",
        type: (payload.type as RequestType) || "Consultation",
        language: "English",
        coordinator: payload.coordinator || "Unassigned",
        stage: "New Enquiry",
        nextAction: "Assign owner; verify contact",
        updatedLabel: "Just now",
        notes: payload.notes,
      }
    ),

  assignCoordinator: (caseId: string, coordinator: string) =>
    withFallback(
      () => apiRequest(`/admin/cases/${caseId}/assign`, { method: "PATCH", body: JSON.stringify({ coordinator }) }),
      { caseId, coordinator }
    ),

  updateCaseStage: (caseId: string, stage: CaseStage) =>
    withFallback(
      () => apiRequest(`/admin/cases/${caseId}/stage`, { method: "PATCH", body: JSON.stringify({ stage }) }),
      { caseId, stage }
    ),

  addCaseNote: (caseId: string, text: string, kind: ActivityEntry["kind"] = "Internal Note") =>
    withFallback(
      () => apiRequest(`/admin/cases/${caseId}/notes`, { method: "POST", body: JSON.stringify({ text, kind }) }),
      { id: String(Date.now()), dateGroup: "23 November 2026", kind, time: "Just now", text }
    ),

  sendTemplateMessage: (payload: { caseId?: string; template: string; channel: string; recipient: string; body: string; draftOnly?: boolean }) =>
    withFallback(
      () => apiRequest("/admin/messages/send", { method: "POST", body: JSON.stringify(payload) }),
      { savedAsDraft: true, ...payload }
    ),

  createPaymentLink: (payload: Omit<InvoiceRecord, "id" | "status">) =>
    withFallback(
      () => apiRequest<InvoiceRecord>("/admin/payments/invoices", { method: "POST", body: JSON.stringify(payload) }),
      { id: `inv-${Date.now()}`, status: "Pending" as const, ...payload }
    ),

  toggleWorkflow: (id: string, enabled: boolean) =>
    withFallback(
      () => apiRequest(`/admin/automations/${id}`, { method: "PATCH", body: JSON.stringify({ enabled }) }),
      { id, enabled }
    ),

  approveStoryConsent: (id: string) =>
    withFallback(
      () => apiRequest(`/admin/content/stories/${id}/approve`, { method: "POST" }),
      { id, status: "Published" as const }
    ),
};
