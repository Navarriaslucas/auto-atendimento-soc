import * as React from "react";
import { MoreHorizontal, Search, type LucideIcon } from "lucide-react";
import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";
import { ICON_STROKE } from "./icons";

/* ---------------------------------------------------------------- */
/* Formatação                                                         */
/* ---------------------------------------------------------------- */

/** 68666531000151 → 68.666.531/0001-51 (devolve o texto original se não tiver 14 dígitos). */
export function formatCNPJ(value: string) {
  const d = value.replace(/\D/g, "");
  if (d.length !== 14) return value;
  return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}

/* ---------------------------------------------------------------- */
/* PageHeader · trilha, título, contagem e ações                     */
/* ---------------------------------------------------------------- */

export function PageHeader({
  eyebrow,
  title,
  meta,
  actions,
  className,
}: {
  eyebrow?: string | undefined;
  title: string;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string | undefined;
}) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="min-w-0">
        {eyebrow && <p className="text-sm text-muted-foreground">{eyebrow}</p>}
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {meta && (
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {meta}
          </div>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

/* ---------------------------------------------------------------- */
/* Tag · selo neutro pequeno (ex.: "Cloud", "Admin master")          */
/* ---------------------------------------------------------------- */

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-primary/30 bg-primary-soft px-2 py-0.5 text-xs font-semibold text-accent-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- */
/* StatusBadge · status de cadastro, legível no claro e no escuro    */
/* ---------------------------------------------------------------- */

export type RecordStatus = "ativa" | "inativa" | "suspensa" | "prospect";

const statusMap: Record<RecordStatus, { label: string; cls: string }> = {
  ativa: { label: "Ativa", cls: "bg-success/12 text-success ring-success/30" },
  inativa: { label: "Inativa", cls: "bg-muted text-muted-foreground ring-border" },
  suspensa: { label: "Suspensa", cls: "bg-destructive/12 text-destructive ring-destructive/30" },
  prospect: { label: "Prospect", cls: "bg-info/12 text-info ring-info/30" },
};

export function StatusBadge({ status, className }: { status: RecordStatus; className?: string }) {
  const s = statusMap[status] ?? statusMap.inativa;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        s.cls,
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
}

/* ---------------------------------------------------------------- */
/* Células                                                            */
/* ---------------------------------------------------------------- */

/** Valor ausente sempre igual em toda a tabela. */
export function EmptyValue({ label = "Não informado" }: { label?: string }) {
  return (
    <span className="text-muted-foreground/70" title={label}>
      <span aria-hidden>—</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Duas linhas: principal + apoio, com corte em uma linha cada. */
export function CellStack({
  primary,
  secondary,
  mono,
  className,
}: {
  primary: React.ReactNode;
  secondary?: React.ReactNode;
  mono?: boolean | undefined;
  className?: string | undefined;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className={cn("truncate", mono && "font-mono text-[13px] tabular-nums")}>{primary}</div>
      {secondary != null && (
        <div
          className={cn(
            "mt-0.5 truncate text-xs text-muted-foreground",
            mono && "font-mono tabular-nums",
          )}
        >
          {secondary}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* FilterBar · busca + filtros                                       */
/* ---------------------------------------------------------------- */

export function FilterBar({
  placeholder,
  value,
  onChange,
  children,
  className,
}: {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  children?: React.ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row sm:items-center", className)}>
      <label className="relative flex-1">
        <span className="sr-only">{placeholder}</span>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          strokeWidth={ICON_STROKE}
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 w-full rounded-lg border border-input bg-card pl-10 pr-3.5 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25"
        />
      </label>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

/** Botão de filtro com contagem opcional. */
export function FilterButton({
  icon: Icon,
  children,
  count,
  onClick,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
  count?: number | undefined;
  onClick?: (() => void) | undefined;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 items-center gap-2 rounded-lg border bg-card px-3.5 text-sm font-medium outline-none transition hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <Icon className="size-4 text-muted-foreground" strokeWidth={ICON_STROKE} />
      {children}
      {count ? (
        <span className="rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground">
          {count}
        </span>
      ) : null}
    </button>
  );
}

/* ---------------------------------------------------------------- */
/* DataTable · tabela em cartão com cabeçalho fixo                   */
/* ---------------------------------------------------------------- */

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  /** Largura fixa (ex.: "8rem"). Deixe a coluna principal sem largura para ela ocupar o resto. */
  width?: string;
  align?: "left" | "right" | "center";
  /** Some abaixo deste breakpoint para a tabela não apertar. */
  hideBelow?: "lg" | "xl" | "2xl";
}

const hideCls = {
  lg: "hidden lg:table-cell",
  xl: "hidden xl:table-cell",
  "2xl": "hidden 2xl:table-cell",
};
const alignCls = { left: "text-left", right: "text-right", center: "text-center" };

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  caption,
  empty,
  renderCard,
  className,
}: {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  caption: string;
  empty?: React.ReactNode;
  /** Cartão usado abaixo de 768px no lugar da tabela. */
  renderCard?: ((row: T) => React.ReactNode) | undefined;
  className?: string | undefined;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card shadow-soft", className)}>
      {renderCard && (
        <ul aria-label={caption} className="divide-y md:hidden">
          {rows.length === 0 ? (
            <li className="px-4 py-12 text-center text-muted-foreground">
              {empty ?? "Nenhum registro encontrado."}
            </li>
          ) : (
            rows.map((row) => (
              <li key={rowKey(row)} className="p-4">
                {renderCard(row)}
              </li>
            ))
          )}
        </ul>
      )}
      <div className={cn("overflow-x-auto", renderCard && "hidden md:block")}>
        <table className="w-full table-fixed border-collapse text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="sticky top-0 z-10 bg-muted/60 backdrop-blur">
            <tr className="border-b">
              {columns.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  style={{ width: c.width }}
                  className={cn(
                    "px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
                    alignCls[c.align ?? "left"],
                    c.hideBelow && hideCls[c.hideBelow],
                  )}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-14 text-center text-muted-foreground"
                >
                  {empty ?? "Nenhum registro encontrado."}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="border-b transition last:border-0 hover:bg-accent/40"
                >
                  {columns.map((c) => (
                    <td
                      key={c.key}
                      className={cn(
                        "px-4 py-3.5 align-middle",
                        alignCls[c.align ?? "left"],
                        c.hideBelow && hideCls[c.hideBelow],
                      )}
                    >
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* RowActions · ação principal + menu "mais"                         */
/* ---------------------------------------------------------------- */

export function RowActions({
  primaryLabel,
  primaryIcon: Icon,
  onPrimary,
  onMore,
  moreLabel = "Mais ações",
}: {
  primaryLabel: string;
  primaryIcon?: LucideIcon | undefined;
  onPrimary?: (() => void) | undefined;
  onMore?: (() => void) | undefined;
  moreLabel?: string;
}) {
  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={onPrimary}
        className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-sm font-semibold text-primary outline-none transition hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        {Icon && <Icon className="size-4" strokeWidth={ICON_STROKE} />}
        {primaryLabel}
      </button>
      <button
        type="button"
        onClick={onMore}
        aria-label={moreLabel}
        title={moreLabel}
        className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <MoreHorizontal className="size-4" strokeWidth={ICON_STROKE} />
      </button>
    </div>
  );
}
