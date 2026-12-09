import { apiUrl } from "./config";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** JSON fetch that always sends the admin cookie (API lives on another domain). */
export async function api<T = void>(path: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(`${apiUrl()}${path}`, {
    method,
    credentials: "include",
    headers: body === undefined ? undefined : { "Content-Type": typeof body === "string" ? "text/csv" : "application/json" },
    body: body === undefined || typeof body === "string" ? body : JSON.stringify(body),
  });
  if (!res.ok) throw new ApiError(res.status, (await res.text()).trim() || res.statusText);
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}
