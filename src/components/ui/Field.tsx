import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const base =
  "w-full rounded-sd border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none";

export function Input({ label, className = "", ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-sub">{label}</span>
      <input {...rest} className={`${base} ${className}`} />
    </label>
  );
}

export function Textarea({ label, className = "", ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-sub">{label}</span>
      <textarea {...rest} className={`${base} ${className}`} />
    </label>
  );
}
