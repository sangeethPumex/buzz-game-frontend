import { apiUrl } from "./config";

export const clearAdminToken = () => localStorage.removeItem(KEY);

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

const KEY = "admin_auth";
/** Bearer fallback: mobile browsers drop the cross-site admin cookie. */
export const adminToken = () => (typeof window === "undefined" ? null : localStorage.getItem(KEY));

/** JSON fetch that always sends the admin cookie (API lives on another domain). */
export async function api<T = void>(path: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(`${apiUrl()}${path}`, {
    method,
    credentials: "include",
    headers: {
      ...(body === undefined ? {} : { "Content-Type": typeof body === "string" ? "text/csv" : "application/json" }),
      ...(adminToken() ? { Authorization: `Bearer ${adminToken()}` } : {}),
    },
    body: body === undefined || typeof body === "string" ? body : JSON.stringify(body),
  });
  if (res.status === 401) clearAdminToken();
  if (!res.ok) throw new ApiError(res.status, (await res.text()).trim() || res.statusText);
  if (res.status === 204) return undefined as T;
  const data = (await res.json()) as T; // read the body once only
  if (path === "/api/admin/login") localStorage.setItem(KEY, (data as { token: string }).token);
  return data;
}
