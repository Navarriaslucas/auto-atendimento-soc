import { useState } from "react";
import {
  Award,
  ClipboardList,
  Globe,
  AtSign,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { cn } from "@/design-system/remix-of-altamed-color-and-canvas-d49cbf/lib/utils";
import { BrandButton } from "./BrandButton";
import { BrandMark, BrandWordmark, FeatureItem, InfoCallout, ThemeToggle } from "./BrandElements";
import { CheckOption, SegmentedTabs, TextField } from "./FormElements";
import { ICON_STROKE } from "./icons";

export type AccessProfile = "colaboradores" | "empresas";

export interface LoginValues {
  profile: AccessProfile;
  email: string;
  password: string;
  remember: boolean;
}

const features = [
  { icon: MessageCircle, label: "Agendamento automático de exames pelo WhatsApp" },
  { icon: MonitorSmartphone, label: "Portal do cliente" },
  { icon: Wallet, label: "Financeiro integrado" },
  { icon: Award, label: "Emissão de certificados de treinamento" },
  { icon: Megaphone, label: "Módulo comercial e CRM" },
];

/**
 * Tela de acesso OrkeSSTra (identidade 2026).
 * Layout dividido: painel da marca em gradiente + área menta com o cartão de login.
 * Em telas pequenas o painel vira um cabeçalho compacto.
 */
export function LoginScreen({
  onSubmit,
  onForgotPassword,
  loading,
  error,
  defaultDark = false,
}: {
  onSubmit?: ((v: LoginValues) => void) | undefined;
  onForgotPassword?: (() => void) | undefined;
  loading?: boolean | undefined;
  error?: string | undefined;
  defaultDark?: boolean | undefined;
}) {
  const [dark, setDark] = useState(defaultDark);
  const [v, setV] = useState<LoginValues>({
    profile: "colaboradores",
    email: "",
    password: "",
    remember: true,
  });
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailError =
    touched.email && !/^\S+@\S+\.\S+$/.test(v.email)
      ? "Digite um e-mail válido, como nome@empresa.com.br."
      : undefined;
  const passwordError =
    touched.password && v.password.length === 0 ? "Digite sua senha para continuar." : undefined;

  return (
    <div className={cn(dark && "dark")}>
      <div className="grid min-h-screen bg-mint text-foreground lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)]">
        {/* Painel da marca */}
        <aside className="relative isolate overflow-hidden bg-panel-gradient text-on-brand">
          <div aria-hidden className="absolute inset-0 -z-10 bg-dot-wave" />
          <div className="flex h-full flex-col gap-8 px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
            <BrandMark />
            <div className="hidden lg:block lg:mt-16">
              <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
                Olá, bem-vindo ao <br />
                <BrandWordmark />
              </h1>
              <h2 className="mt-10 font-semibold">Gestão de SST completa</h2>
              <ul className="mt-5 space-y-3.5">
                {features.map((f) => (
                  <FeatureItem key={f.label} icon={f.icon}>
                    {f.label}
                  </FeatureItem>
                ))}
              </ul>
            </div>
            <h1 className="text-2xl font-bold tracking-tight lg:hidden">
              Olá, bem-vindo ao <BrandWordmark />
            </h1>
            <p className="mt-auto hidden text-xs text-on-brand/75 lg:block">
              © {new Date().getFullYear()} Grupo Altamed · Saúde ocupacional
            </p>
          </div>
        </aside>

        {/* Área de acesso */}
        <main className="relative flex flex-col bg-dots px-4 py-8 sm:px-8">
          <div className="flex justify-end">
            <ThemeToggle dark={dark} onToggle={() => setDark((d) => !d)} />
          </div>

          <div className="flex flex-1 items-center justify-center py-6">
            <form
              noValidate
              className="w-full max-w-[30rem] space-y-5 rounded-2xl border bg-card p-6 shadow-soft sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                setTouched({ email: true, password: true });
                if (/^\S+@\S+\.\S+$/.test(v.email) && v.password && !loading) onSubmit?.(v);
              }}
            >
              <header className="text-center">
                <h2 className="font-brand text-lg font-semibold uppercase tracking-wide text-primary-deep dark:text-primary sm:text-xl">
                  Acesse sua conta para continuar
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Seu trabalho, conectado em um só lugar.
                </p>
              </header>

              <SegmentedTabs
                aria-label="Tipo de acesso"
                value={v.profile}
                onChange={(profile) => setV({ ...v, profile })}
                options={[
                  { value: "colaboradores", label: "Acesso colaboradores", icon: ShieldCheck },
                  { value: "empresas", label: "Empresas clientes", icon: ClipboardList },
                ]}
              />

              <TextField
                label="E-mail"
                type="email"
                autoComplete="email"
                placeholder={
                  v.profile === "colaboradores"
                    ? "seu.email@altamed.com.br"
                    : "contato@suaempresa.com.br"
                }
                value={v.email}
                error={emailError}
                onChange={(e) => setV({ ...v, email: e.target.value })}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              />
              <TextField
                label="Senha"
                type="password"
                autoComplete="current-password"
                placeholder="Digite sua senha"
                value={v.password}
                error={passwordError}
                onChange={(e) => setV({ ...v, password: e.target.value })}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              />

              <div className="flex items-center justify-between gap-3">
                <CheckOption
                  checked={v.remember}
                  onChange={(remember) => setV({ ...v, remember })}
                  label="Lembrar de mim"
                />
                <BrandButton type="button" variant="link" size="sm" onClick={onForgotPassword}>
                  Esqueci minha senha
                </BrandButton>
              </div>

              {error && <InfoCallout tone="danger">{error}</InfoCallout>}

              <BrandButton type="submit" block loading={loading}>
                {loading ? "Entrando..." : "Entrar"}
              </BrandButton>

              <InfoCallout>
                O acesso é por convite. Recebeu um convite por e-mail? Abra o link recebido para
                criar sua conta.{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onForgotPassword?.();
                  }}
                >
                  Esqueci minha senha
                </a>
              </InfoCallout>
            </form>
          </div>

          <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <a
              href="https://grupoaltamed.com.br"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <Globe className="size-3.5" strokeWidth={ICON_STROKE} /> grupoaltamed.com.br
            </a>
            <span className="inline-flex items-center gap-1.5">
              <AtSign className="size-3.5" strokeWidth={ICON_STROKE} /> @grupoaltamed
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}
