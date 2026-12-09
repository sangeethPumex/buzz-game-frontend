import type { ConnStatus } from "@/hooks/useGameSocket";

export function ConnectionBanner({ status }: { status: ConnStatus }) {
  if (status === "open") return null;
  return (
    <div role="status" className="bg-bad px-4 py-2 text-center text-xs font-medium text-white">
      {status === "connecting" ? "Connecting…" : "Connection lost — reconnecting…"}
    </div>
  );
}
