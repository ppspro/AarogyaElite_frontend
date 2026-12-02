const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

export class ApiError extends Error {
  constructor(public status: number, message: string, public details?: unknown) {
    super(message);
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, payload?.message || "Request failed", payload);
  return payload as T;
}

export const api = {
  createEnquiry: (data: unknown) => apiRequest("/enquiries", { method: "POST", body: JSON.stringify(data) }),
  requestConsultation: (data: unknown) => apiRequest("/consultations", { method: "POST", body: JSON.stringify(data) }),
  requestSecondOpinion: (data: unknown) => apiRequest("/second-opinions", { method: "POST", body: JSON.stringify(data) }),
  requestEstimate: (data: unknown) => apiRequest("/treatment-estimates", { method: "POST", body: JSON.stringify(data) }),
  contact: (data: unknown) => apiRequest("/contact", { method: "POST", body: JSON.stringify(data) }),
};
