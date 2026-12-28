import { handleMockRequest } from "@/lib/mockApi";

const API_BASE = import.meta.env.VITE_API_BASE || "/api/v1";

let csrfToken = "";
let demoModeActive = import.meta.env.VITE_DEMO_MODE === "true";

export function isDemoMode(): boolean {
  return demoModeActive;
}

export function setCsrfToken(token: string) {
  csrfToken = token;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (demoModeActive) {
    return handleMockRequest<T>(path, options);
  }

  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (csrfToken && options.method && options.method !== "GET") {
    headers.set("X-CSRF-Token", csrfToken);
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      credentials: "include",
    });

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      // Static preview host (e.g. Vercel without PHP backend) returns HTML 404/200
      demoModeActive = true;
      return handleMockRequest<T>(path, options);
    }

    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(payload.error || `Request failed (${res.status})`);
    }
    return payload as T;
  } catch (err) {
    if (err instanceof TypeError) {
      demoModeActive = true;
      return handleMockRequest<T>(path, options);
    }
    throw err;
  }
}

export function getExportUrl(type: "clients" | "payments") {
  return `${API_BASE}/reports/export?type=${type}`;
}
