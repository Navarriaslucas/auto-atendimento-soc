import * as React from "react";
import { Moon, ShieldCheck, Sun, type LucideIcon } from "lucide-react";
import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";
import { ICON_STROKE } from "./icons";
import logo from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/assets/altamed-logo.png.asset.json";

/* ---------------------------------------------------------------- */
/* BrandMark · logo + "GRUPO ALTAMED / Saúde ocupacional"            */
/* ---------------------------------------------------------------- */

export function BrandMark({
  tone = "light",
  className,
}: {
  tone?: "light" | "brand";
  className?: string;
}) {
  const onDark = tone === "light";
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative size-10 shrink-0 overflow-hidden rounded-lg bg-card",
          onDark ? "shadow-soft" : "border",
        )}
      >
        <img
          src={logo.url}
          alt=""
          className="absolute inset-0 size-full scale-[2.6] object-cover"
        />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-brand text-sm font-semibold tracking-[0.08em]",
            onDark ? "text-on-brand" : "text-primary-deep",
          )}
        >
          GRUPO ALTAMED
        </span>
        <span
          className={cn(
            "block text-xs italic",
            onDark ? "text-on-brand/85" : "text-muted-foreground",
          )}
        >
          Saúde ocupacional
        </span>
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* FeatureItem · ícone em círculo translúcido + texto (painel)       */
/* ---------------------------------------------------------------- */

export function FeatureItem({
  icon: Icon,
  children,
  tone = "light",
}: {
  icon: LucideIcon;
  children: React.ReactNode;
  tone?: "light" | "brand";
}) {
  return (
    <li className="flex items-center gap-3 text-sm">
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          tone === "light"
            ? "bg-on-brand/15 text-on-brand ring-1 ring-on-brand/20"
            : "bg-primary-soft text-primary",
        )}
      >
        <Icon className="size-4" strokeWidth={ICON_STROKE} />
      </span>
      <span className={tone === "light" ? "text-on-brand/95" : "text-foreground"}>{children}</span>
    </li>
  );
}

/* ---------------------------------------------------------------- */
/* InfoCallout · aviso menta com ícone (ex.: acesso por convite)     */
/* ---------------------------------------------------------------- */

const calloutTone = {
  brand: "border-primary/25 bg-primary-soft/60 text-foreground [&_svg]:text-primary",
  warning: "border-warning/30 bg-warning/10 text-foreground [&_svg]:text-warning",
  danger: "border-destructive/30 bg-destructive/5 text-destructive [&_svg]:text-destructive",
} as const;

export function InfoCallout({
  icon: Icon = ShieldCheck,
  tone = "brand",
  children,
  className,
}: {
  icon?: LucideIcon;
  tone?: keyof typeof calloutTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed",
        calloutTone[tone],
        className,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" strokeWidth={ICON_STROKE} />
      <div className="[&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2">{children}</div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* ThemeToggle · botão redondo claro/escuro                          */
/* ---------------------------------------------------------------- */

export function ThemeToggle({
  dark,
  onToggle,
  className,
}: {
  dark: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const Icon = dark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={dark ? "Modo claro" : "Modo escuro"}
      className={cn(
        "flex size-9 items-center justify-center rounded-full border bg-card text-foreground shadow-soft outline-none transition hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50",
        className,
      )}
    >
      <Icon className="size-4" strokeWidth={ICON_STROKE} />
    </button>
  );
}

/* ---------------------------------------------------------------- */
/* BrandWordmark · "OrkeSSTra" com "SST" sublinhado                  */
/* ---------------------------------------------------------------- */

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      Orke<span className="underline decoration-2 underline-offset-[6px]">SST</span>ra
    </span>
  );
}
