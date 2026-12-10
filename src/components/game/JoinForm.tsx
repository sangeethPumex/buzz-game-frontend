"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorText } from "@/components/ui/ErrorText";
import { Input } from "@/components/ui/Field";

interface Props {
  slotsLeft: number;
  error?: string;
  onSubmit: (name: string) => void;
}

/** Capitals and digits with at most one space, never leading. A trailing one is trimmed on submit. */
function cleanName(raw: string) {
  const [first, ...rest] = raw.toUpperCase().replace(/[^A-Z0-9 ]/g, "").trimStart().split(" ");
  return rest.length ? `${first} ${rest.join("")}` : first;
}

export function JoinForm({ slotsLeft, error, onSubmit }: Props) {
  const [name, setName] = useState("");
  const closed = slotsLeft <= 0;

  return (
    <Card title={closed ? "Registration closed" : `Enter your team name · ${slotsLeft} spot${slotsLeft === 1 ? "" : "s"} left`}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(name.trim());
        }}
      >
        <Input label="Team name" value={name} onChange={(e) => setName(cleanName(e.target.value))} autoCapitalize="characters" maxLength={40} required disabled={closed} autoFocus />
        <ErrorText>{error}</ErrorText>
        <Button type="submit" size="lg" className="w-full" disabled={closed}>
          Join
        </Button>
      </form>
    </Card>
  );
}
