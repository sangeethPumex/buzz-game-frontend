export function ErrorText({ children }: { children?: React.ReactNode }) {
  return children ? <p role="alert" className="rounded-sd bg-bad/10 px-3 py-2 text-sm text-bad">{children}</p> : null;
}
