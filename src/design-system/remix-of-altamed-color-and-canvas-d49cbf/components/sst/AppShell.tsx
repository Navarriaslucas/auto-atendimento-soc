import * as React from "react";
import {
  Bell,
  ChevronDown,
  ChevronsUpDown,
  CircleHelp,
  PanelLeft,
  Search,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";
import { BrandMark, ThemeToggle } from "./BrandElements";
import { ICON_STROKE } from "./icons";

/* ---------------------------------------------------------------- */
/* Sidebar                                                            */
/* ---------------------------------------------------------------- */

export interface NavItem {
  label: string;
  icon: LucideIcon;
  active?: boolean;
}

export interface NavGroup {
  title: string;
  items?: NavItem[];
  /** Grupos fechados mostram só o título com a seta. */
  collapsed?: boolean;
}

export function Sidebar({
  groups,
  className,
}: {
  groups: NavGroup[];
  className?: string | undefined;
}) {
  return (
    <aside
      className={cn(
        "flex h-full w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      <div className="flex h-16 items-center border-b border-sidebar-border px-4">
        <BrandMark tone="brand" />
      </div>
      <nav aria-label="Menu principal" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {groups.map((g) => (
          <div key={g.title}>
            <button
              type="button"
              aria-expanded={!g.collapsed}
              className="flex w-full items-center justify-between rounded-md px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/60 outline-none hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring/50"
            >
              {g.title}
              <ChevronDown
                className={cn("size-3.5 transition", g.collapsed && "-rotate-90")}
                strokeWidth={ICON_STROKE}
              />
            </button>
            {!g.collapsed && g.items && (
              <ul className="mt-1 space-y-0.5">
                {g.items.map(({ label, icon: Icon, active }) => (
                  <li key={label}>
                    <a
                      href="#"
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => e.preventDefault()}
                      className={cn(
                        "flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-sidebar-ring/50",
                        active
                          ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/85 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                      )}
                    >
                      <Icon className="size-4 shrink-0" strokeWidth={ICON_STROKE} />
                      <span className="truncate">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

/* ---------------------------------------------------------------- */
/* Topbar · busca global, um único seletor de unidade, conta         */
/* ---------------------------------------------------------------- */

export function Topbar({
  unitLabel = "Todas as unidades",
  role,
  userName,
  userRole,
  notifications = 0,
  dark,
  onToggleTheme,
}: {
  unitLabel?: string;
  role?: string | undefined;
  userName: string;
  userRole: string;
  notifications?: number;
  dark: boolean;
  onToggleTheme: () => void;
}) {
  const initials = userName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <header className="flex h-16 items-center gap-3 border-b bg-card/80 px-4 backdrop-blur">
      <IconButton label="Recolher menu" icon={PanelLeft} />
      <label className="relative hidden max-w-md flex-1 md:block">
        <span className="sr-only">Buscar</span>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          strokeWidth={ICON_STROKE}
        />
        <input
          type="search"
          placeholder="Buscar empresa, CNPJ, colaborador ou página"
          className="h-10 w-full rounded-lg border border-input bg-field pl-9 pr-14 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25"
        />
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border bg-card px-1.5 font-mono text-[10px] text-muted-foreground">
          Ctrl K
        </kbd>
      </label>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          className="hidden h-10 items-center gap-2.5 rounded-lg border bg-card px-3 text-left outline-none transition hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50 sm:flex"
        >
          <span className="leading-tight">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Unidade
            </span>
            <span className="block text-sm font-semibold">{unitLabel}</span>
          </span>
          <ChevronsUpDown className="size-4 text-muted-foreground" strokeWidth={ICON_STROKE} />
        </button>
        {role && (
          <span className="hidden rounded-full border border-primary/30 bg-primary-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-accent-foreground lg:inline">
            {role}
          </span>
        )}
        <ThemeToggle
          dark={dark}
          onToggle={onToggleTheme}
          className="border-transparent shadow-none"
        />
        <IconButton label="Ajuda" icon={CircleHelp} />
        <span className="relative">
          <IconButton label={`Notificações (${notifications})`} icon={Bell} />
          {notifications > 0 && (
            <span className="pointer-events-none absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
              {notifications}
            </span>
          )}
        </span>
        <div className="ml-1 flex items-center gap-2.5 border-l pl-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-accent-foreground">
            {initials}
          </span>
          <span className="hidden leading-tight xl:block">
            <span className="block text-sm font-semibold">{userName}</span>
            <span className="block text-xs text-muted-foreground">{userRole}</span>
          </span>
        </div>
      </div>
    </header>
  );
}

function IconButton({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="flex size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <Icon className="size-4" strokeWidth={ICON_STROKE} />
    </button>
  );
}

/* ---------------------------------------------------------------- */
/* AppShell                                                           */
/* ---------------------------------------------------------------- */

export function AppShell({
  sidebar,
  topbar,
  children,
}: {
  sidebar: React.ReactNode;
  topbar: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <div className="hidden lg:block">{sidebar}</div>
      <div className="flex min-w-0 flex-1 flex-col">
        {topbar}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1400px] space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
