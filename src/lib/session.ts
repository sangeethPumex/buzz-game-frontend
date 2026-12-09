import { useSyncExternalStore } from "react";

const KEY = "quiz-team-session";
export interface TeamSession { teamId: string; token: string }

export const loadSession = (): TeamSession | null => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
};
export const saveSession = (s: TeamSession) => localStorage.setItem(KEY, JSON.stringify(s));
export const clearSession = () => localStorage.removeItem(KEY);

const noop = () => () => {};

/** Stored reconnect token: `undefined` during SSR/hydration, then string or null. */
export function useStoredToken(): string | null | undefined {
  return useSyncExternalStore(noop, () => loadSession()?.token ?? null, () => undefined);
}
