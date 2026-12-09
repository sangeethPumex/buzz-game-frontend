"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorText } from "@/components/ui/ErrorText";
import { Input } from "@/components/ui/Field";

interface Props {
  slotsLeft: number;
  error?: string;
  onSubmit: (name: string, members: string[]) => void;
}

export function JoinForm({ slotsLeft, error, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [members, setMembers] = useState("");
  const closed = slotsLeft <= 0;

  return (
    <Card title={closed ? "Registration closed" : `Join the quiz · ${slotsLeft} slot${slotsLeft === 1 ? "" : "s"} left`}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(name, members.split(",").map((m) => m.trim()).filter(Boolean));
        }}
      >
        <Input label="Team name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} required disabled={closed} />
        <Input
          label="Members (comma separated)"
          value={members}
          onChange={(e) => setMembers(e.target.value)}
          placeholder="Asha, Ben, Chen"
          required
          disabled={closed}
        />
        <ErrorText>{error}</ErrorText>
        <Button type="submit" size="lg" className="w-full" disabled={closed}>
          Join
        </Button>
      </form>
    </Card>
  );
}
