import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2, type LucideIcon } from "lucide-react";
import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";
import { ICON_STROKE } from "./icons";

export const brandButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Ação principal (ex.: "Entrar"). Gradiente da marca. */
        primary:
          "bg-action-gradient text-on-brand shadow-brand hover:brightness-105 active:brightness-95",
        /** Cor sólida, para ações em sequência ou listas. */
        solid: "bg-primary text-primary-foreground hover:bg-primary-deep",
        /** Contorno teal. */
        outline: "border border-primary/60 bg-card text-primary hover:bg-accent",
        /** Fundo suave, para ações de apoio. */
        soft: "bg-primary-soft text-accent-foreground hover:bg-primary-soft/70",
        ghost: "text-primary hover:bg-accent",
        /** Link de texto (ex.: "Esqueci minha senha"). */
        link: "h-auto px-0 text-primary underline-offset-4 hover:underline",
        /** Sobre o painel em gradiente. */
        inverse: "bg-card text-primary shadow-soft hover:bg-card/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
      },
      block: { true: "w-full" },
    },
    compoundVariants: [{ variant: "link", class: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface BrandButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof brandButtonVariants> {
  icon?: LucideIcon | undefined;
  iconRight?: LucideIcon | undefined;
  loading?: boolean | undefined;
}

export const BrandButton = React.forwardRef<HTMLButtonElement, BrandButtonProps>(
  (
    {
      className,
      variant,
      size,
      block,
      icon: Icon,
      iconRight: IconRight,
      loading,
      disabled,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      className={cn(brandButtonVariants({ variant, size, block }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <Loader2 className="animate-spin" />
      ) : (
        Icon && <Icon strokeWidth={ICON_STROKE + 0.25} />
      )}
      {children}
      {!loading && IconRight && <IconRight strokeWidth={ICON_STROKE + 0.25} />}
    </button>
  ),
);
BrandButton.displayName = "BrandButton";
