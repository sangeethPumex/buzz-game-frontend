"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Live game" },
  { href: "/admin/questions", label: "Questions" },
  { href: "/admin/history", label: "History" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-2.5">
        <span className="text-base font-semibold text-ink">Quiz master</span>
        <nav className="flex gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-sd px-3 py-1.5 text-sm font-medium ${path === l.href ? "bg-tint text-ink" : "text-muted hover:text-ink"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a href="/display" target="_blank" className="ml-auto text-sm font-medium text-info hover:underline">Open display ↗</a>
      </div>
    </header>
  );
}
