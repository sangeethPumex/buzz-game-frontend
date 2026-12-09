"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { adminToken } from "@/lib/api";
import { wsUrl } from "@/lib/config";
import type { AdminTeam, Role, ServerEvent, Snapshot } from "@/lib/types";

export type ConnStatus = "connecting" | "open" | "closed";

interface Options {
  role: Role;
  token?: string | null;
  enabled?: boolean;
  onEvent?: (e: ServerEvent) => void;
  onRegistered?: (d: { team_id: string; token: string; name: string }) => void;
}

/** The one WebSocket hook: auto-reconnect with exponential backoff, snapshot-driven state. */
export function useGameSocket({ role, token, enabled = true, onEvent, onRegistered }: Options) {
  const [status, setStatus] = useState<ConnStatus>("connecting");
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [teams, setTeams] = useState<AdminTeam[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const handlers = useRef({ onEvent, onRegistered });
  const tokenRef = useRef(token);
  useEffect(() => {
    handlers.current = { onEvent, onRegistered };
    tokenRef.current = token;
  });

  useEffect(() => {
    if (!enabled) return;
    let stopped = false;
    let attempt = 0;
    let timer: ReturnType<typeof setTimeout>;

    const connect = () => {
      setStatus("connecting");
      const qs = new URLSearchParams({ role });
      if (tokenRef.current) qs.set("token", tokenRef.current);
      if (role === "admin" && adminToken()) qs.set("auth", adminToken()!);
      const ws = new WebSocket(`${wsUrl()}/ws?${qs}`);
      wsRef.current = ws;
      ws.onopen = () => {
        attempt = 0;
        setStatus("open");
      };
      ws.onmessage = (ev) => {
        const m = JSON.parse(ev.data) as { type: string; data: unknown };
        if (m.type === "state") setSnapshot(m.data as Snapshot);
        else if (m.type === "teams") setTeams(m.data as AdminTeam[]);
        else if (m.type === "registered") handlers.current.onRegistered?.(m.data as never);
        else handlers.current.onEvent?.(m as ServerEvent);
      };
      ws.onclose = () => {
        if (stopped) return;
        setStatus("closed");
        timer = setTimeout(connect, Math.min(500 * 2 ** attempt++, 10000));
      };
    };
    connect();
    return () => {
      stopped = true;
      clearTimeout(timer);
      wsRef.current?.close();
    };
  }, [role, enabled]);

  const send = useCallback((type: string, data?: unknown) => {
    const ws = wsRef.current;
    if (ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type, data }));
  }, []);

  return { status, snapshot, teams, send };
}
