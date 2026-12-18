import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";
import type { Priority } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/sst-actions.functions";

const map: Record<Priority, { label: string; cls: string }> = {
  alta: { label: "Alta", cls: "bg-destructive/10 text-destructive" },
  media: { label: "Média", cls: "bg-warning/15 text-warning" },
  baixa: { label: "Baixa", cls: "bg-success/15 text-success" },
};

export function PriorityBadge({ priority, className }: { priority: Priority; className?: string }) {
  const p = map[priority] ?? map.baixa;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold", p.cls, className)}>
      <span className="size-1.5 rounded-full bg-current" />
      {p.label}
    </span>
  );
}
