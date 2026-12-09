"use client";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ApiError, api } from "@/lib/api";

const TEMPLATE = `type,question,options,answer,points,arm_delay_ms
text,Who painted the Mona Lisa?,,Leonardo da Vinci,10,1500
mcq,Which planet is closest to the Sun?,Venus|Mercury|Mars|Earth,B,10,1500
`;

function downloadTemplate() {
  const url = URL.createObjectURL(new Blob([TEMPLATE], { type: "text/csv" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "questions-template.csv" });
  a.click();
  URL.revokeObjectURL(url);
}

/** Uploads a CSV; the server validates every row and imports all or nothing. */
export function CsvImport({ onImported }: { onImported: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState("");

  async function upload(file: File) {
    setErrors([]);
    setDone("");
    try {
      const r = await api<{ imported: number }>("/api/admin/questions/import", "POST", await file.text());
      setDone(`Imported ${r.imported} question${r.imported === 1 ? "" : "s"}.`);
      onImported();
    } catch (e) {
      if (e instanceof ApiError && e.status === 422) setErrors((JSON.parse(e.message) as { errors: string[] }).errors);
      else setErrors([(e as Error).message]);
    }
    if (input.current) input.current.value = "";
  }

  return (
    <Card title="Import from CSV">
      <p className="mb-3 text-sm text-sub">
        Columns: <code>type</code> (text or mcq), <code>question</code>, <code>options</code> (mcq only, separated by <code>|</code>),{" "}
        <code>answer</code> (mcq: letter A-F, number, or option text; text: optional reference), <code>points</code>, <code>arm_delay_ms</code> (optional).
        Nothing is imported unless every row is valid.
      </p>
      <div className="flex gap-2">
        <input ref={input} type="file" accept=".csv,text/csv" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <Button onClick={() => input.current?.click()}>Choose CSV file</Button>
        <Button variant="secondary" onClick={downloadTemplate}>Download template</Button>
      </div>
      {done && <p className="mt-3 text-sm text-good">{done}</p>}
      {errors.length > 0 && (
        <ul role="alert" className="mt-3 max-h-40 list-disc space-y-0.5 overflow-auto rounded-sd bg-bad/10 py-2 pl-6 pr-3 text-sm text-bad">
          {errors.map((e, i) => <li key={i}>{e}</li>)}
        </ul>
      )}
    </Card>
  );
}
