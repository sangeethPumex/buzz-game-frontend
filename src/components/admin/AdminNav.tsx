"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, clearAdminToken } from "@/lib/api";

export function AdminNav() {
  const router = useRouter();
  const logout = async () => {
    await api("/api/admin/logout", "POST").catch(() => {}); // clear the cookie; token is dropped regardless
    clearAdminToken();
    router.replace("/admin/login");
  };
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-2.5">
        <Link href="/admin" className="text-base font-semibold text-ink">Quiz master</Link>
        <a href="/display" target="_blank" className="ml-auto text-sm font-medium text-info hover:underline">Open display</a>
        <button onClick={logout} className="text-sm font-medium text-muted hover:underline">Log out</button>
      </div>
    </header>
  );
}
