import { apiUrl } from "./config";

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
  if (res.status === 401) localStorage.removeItem(KEY);
  if (!res.ok) throw new ApiError(res.status, (await res.text()).trim() || res.statusText);
  if (path === "/api/admin/login") localStorage.setItem(KEY, ((await res.json()) as { token: string }).token);
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}
