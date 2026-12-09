"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { ErrorText } from "@/components/ui/ErrorText";
import { ApiError, api } from "@/lib/api";

/** Guards every admin page except login and renders the shared nav. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isLogin = usePathname() === "/admin/login";
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");

  // The cookie is HttpOnly, so probe an admin route; 401 means go to login.
  useEffect(() => {
    if (isLogin) return;
    api("/api/admin/settings").then(
      () => setAuthed(true),
      (e) => (e instanceof ApiError && e.status === 401 ? router.replace("/admin/login") : setError("Cannot reach the server")),
    );
  }, [isLogin, router]);

  if (isLogin) return children;
  if (!authed) return <ErrorText>{error}</ErrorText>;
  return (
    <>
      <AdminNav />
      {children}
    </>
  );
}
