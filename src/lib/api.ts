export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://backend.galkar.com"
    : "http://127.0.0.1:8010");

export class ApiError extends Error {
  status: number;
  errorCode?: string;
  errors?: Record<string, string[]>;
  data?: Record<string, unknown>;

  constructor(
    message: string,
    status: number,
    options?: {
      errorCode?: string;
      errors?: Record<string, string[]>;
      data?: Record<string, unknown>;
    }
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errorCode = options?.errorCode;
    this.errors = options?.errors;
    this.data = options?.data;
  }
}

/**
 * Purges any legacy localStorage token left behind by pre-v8 logins.
 * Web sessions use encrypted HttpOnly cookies set by the backend.
 */
export function clearLegacyStoredToken(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem("verbaprep_token");
    window.localStorage.removeItem("visaprep_token");
  } catch {
    // Ignore storage access restrictions
  }
}

export function getOrCreateDeviceId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const key = "vp_web_device_id";
    let existing = window.sessionStorage.getItem(key);
    if (!existing) {
      existing =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? `web-${crypto.randomUUID()}`
          : `web-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      window.sessionStorage.setItem(key, existing);
    }
    return existing;
  } catch {
    return "web-ephemeral";
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const { headers, ...rest } = options;
  const isFormData =
    typeof FormData !== "undefined" && rest.body instanceof FormData;

  const mergedHeaders: Record<string, string> = {
    Accept: "application/json",
    "X-Client-Type": "web",
    ...(rest.body && !isFormData ? { "Content-Type": "application/json" } : {}),
    ...(headers as Record<string, string>),
  };

  const baseUrl = typeof window !== "undefined" ? "" : API_BASE_URL;
  const response = await fetch(`${baseUrl}/api/v1${path}`, {
    ...rest,
    credentials: "include",
    headers: mergedHeaders,
    cache: "no-store",
  });

  const text = await response.text();
  let json: Record<string, unknown> = {};
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      json = { message: text };
    }
  }

  if (!response.ok) {
    throw new ApiError(
      (json.message as string) || `Request failed (${response.status})`,
      response.status,
      {
        errorCode: json.error_code as string | undefined,
        errors: json.errors as Record<string, string[]> | undefined,
        data: json,
      }
    );
  }

  return json as T;
}
