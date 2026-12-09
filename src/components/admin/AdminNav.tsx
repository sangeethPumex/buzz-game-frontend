import Link from "next/link";

export function AdminNav() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-2.5">
        <Link href="/admin" className="text-base font-semibold text-ink">Quiz master</Link>
        <a href="/display" target="_blank" className="ml-auto text-sm font-medium text-info hover:underline">Open display</a>
      </div>
    </header>
  );
}
