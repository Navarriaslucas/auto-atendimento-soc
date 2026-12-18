import { Clock, UserRound, BookOpen } from "lucide-react";
import type { CorrectiveAction } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/sst-actions.functions";
import { PriorityBadge } from "./PriorityBadge";

export function ActionCard({ action, index }: { action: CorrectiveAction; index: number }) {
  return (
    <article className="flex gap-4 rounded-xl border bg-card p-5 shadow-soft">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-sm font-bold text-primary">
        {index + 1}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">{action.title}</h3>
          <PriorityBadge priority={action.priority} />
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground">{action.description}</p>
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
          <Meta icon={Clock} label={action.deadline} />
          <Meta icon={UserRound} label={action.responsible} />
          {action.norm && action.norm !== "N/A" && <Meta icon={BookOpen} label={action.norm} />}
        </dl>
      </div>
    </article>
  );
}

function Meta({ icon: Icon, label }: { icon: typeof Clock; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="size-3.5 text-primary" strokeWidth={1.5} />
      {label}
    </span>
  );
}
