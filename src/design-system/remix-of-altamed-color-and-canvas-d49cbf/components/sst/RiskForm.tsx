import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";

export interface RiskFormValues {
  kind: "risco" | "pendencia";
  sector: string;
  description: string;
}

export function RiskForm({ onSubmit, loading }: { onSubmit: (v: RiskFormValues) => void; loading?: boolean }) {
  const [v, setV] = useState<RiskFormValues>({ kind: "risco", sector: "", description: "" });
  const valid = v.description.trim().length >= 10;

  return (
    <form
      className="space-y-5 rounded-2xl border bg-card p-6 shadow-soft"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid && !loading) onSubmit(v);
      }}
    >
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted p-1">
        {(["risco", "pendencia"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setV({ ...v, kind: k })}
            className={cn(
              "h-9 rounded-md text-sm font-medium transition",
              v.kind === k ? "bg-card text-primary shadow-soft" : "text-muted-foreground",
            )}
          >
            {k === "risco" ? "Risco" : "Pendência"}
          </button>
        ))}
      </div>

      <Field label="Setor / local (opcional)">
        <input
          value={v.sector}
          onChange={(e) => setV({ ...v, sector: e.target.value })}
          placeholder="Ex.: Almoxarifado, Linha de produção 2"
          maxLength={120}
          className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/40"
        />
      </Field>

      <Field label={v.kind === "risco" ? "Descreva o risco" : "Descreva a pendência"}>
        <textarea
          value={v.description}
          onChange={(e) => setV({ ...v, description: e.target.value })}
          rows={6}
          maxLength={4000}
          placeholder="Ex.: Prensa hidráulica sem proteção nas partes móveis; operadores trabalham sem luva anticorte."
          className="w-full resize-none rounded-lg border border-input bg-background p-3.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/40"
        />
      </Field>

      <button
        type="submit"
        disabled={!valid || loading}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground shadow-brand transition hover:opacity-90 disabled:opacity-50"
      >
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" strokeWidth={1.75} />}
        {loading ? "Analisando..." : "Sugerir ações corretivas"}
      </button>
    </form>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
