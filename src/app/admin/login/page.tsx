"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorText } from "@/components/ui/ErrorText";
import { Input } from "@/components/ui/Field";
import { api } from "@/lib/api";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <main className="mx-auto max-w-sm p-6 pt-24">
      <Card title="Quiz master login">
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              await api("/api/admin/login", "POST", { username: username.trim(), password });
              router.replace("/admin");
            } catch (err) {
              setError((err as Error).message);
            }
          }}
        >
          <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false} required />
          <ErrorText>{error}</ErrorText>
          <Button type="submit" className="w-full">Log in</Button>
        </form>
      </Card>
    </main>
  );
}
