import * as React from "react";
import { Check, Eye, EyeOff, type LucideIcon } from "lucide-react";
import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";
import { ICON_STROKE } from "./icons";

/* ---------------------------------------------------------------- */
/* SegmentedTabs · seletor de perfil (ex.: Colaboradores / Empresas) */
/* ---------------------------------------------------------------- */

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: LucideIcon | undefined;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  className,
  "aria-label": ariaLabel,
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn("grid gap-1 rounded-xl border border-primary/30 bg-card p-1", className)}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map(({ value: v, label, icon: Icon }) => {
        const active = v === value;
        return (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(v)}
            className={cn(
              "inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-[13px] sm:text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              active
                ? "bg-primary-deep text-on-brand shadow-soft"
                : "text-primary-deep hover:bg-accent dark:text-primary",
            )}
          >
            {Icon && <Icon className="size-4" strokeWidth={ICON_STROKE} />}
            <span className="truncate">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* TextField · campo com rótulo, ícone opcional e senha com olho     */
/* ---------------------------------------------------------------- */

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: LucideIcon | undefined;
  hint?: string | undefined;
  error?: string | undefined;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, icon: Icon, hint, error, type = "text", className, id, ...props }, ref) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;
    const [show, setShow] = React.useState(false);
    const isPassword = type === "password";
    const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

    return (
      <div className={cn("space-y-1.5", className)}>
        <label htmlFor={inputId} className="block text-sm font-semibold">
          {label}
        </label>
        <div className="relative">
          {Icon && (
            <Icon
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={ICON_STROKE}
            />
          )}
          <input
            ref={ref}
            id={inputId}
            type={isPassword && show ? "text" : type}
            aria-invalid={!!error || undefined}
            aria-describedby={describedBy}
            className={cn(
              "h-11 w-full rounded-lg border border-input bg-field px-3.5 text-sm outline-none transition placeholder:text-muted-foreground/80 focus:border-primary focus:bg-card focus:ring-2 focus:ring-ring/25",
              Icon && "pl-10",
              isPassword && "pr-11",
              error && "border-destructive focus:border-destructive focus:ring-destructive/20",
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Ocultar senha" : "Mostrar senha"}
              className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-primary-deep outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40 dark:text-primary"
            >
              {show ? (
                <EyeOff className="size-4" strokeWidth={ICON_STROKE} />
              ) : (
                <Eye className="size-4" strokeWidth={ICON_STROKE} />
              )}
            </button>
          )}
        </div>
        {error ? (
          <p id={`${inputId}-error`} className="text-xs text-destructive">
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-xs text-muted-foreground">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);
TextField.displayName = "TextField";

/* ---------------------------------------------------------------- */
/* CheckOption · checkbox redondo (ex.: "Lembrar de mim")            */
/* ---------------------------------------------------------------- */

export function CheckOption({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  className?: string;
}) {
  return (
    <label
      className={cn("inline-flex cursor-pointer select-none items-center gap-2 text-sm", className)}
    >
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className={cn(
          "flex size-4.5 items-center justify-center rounded-full border transition peer-focus-visible:ring-2 peer-focus-visible:ring-ring/50",
          checked ? "border-primary bg-primary text-on-brand" : "border-input bg-card",
        )}
      >
        {checked && <Check className="size-3" strokeWidth={3} />}
      </span>
      {label}
    </label>
  );
}
