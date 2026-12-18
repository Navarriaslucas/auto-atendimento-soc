/**
 * Biblioteca de ícones Altamed · OrkeSSTra
 *
 * Ícones de linha (lucide-react) com traço 1.5, agrupados por domínio.
 * Use sempre os nomes deste catálogo para manter o mesmo ícone para o
 * mesmo conceito em todas as telas (ex.: WhatsApp = MessageCircle).
 */
import {
  // Acesso e conta
  ShieldCheck,
  Lock,
  KeyRound,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  UserRound,
  UsersRound,
  CircleCheck,
  // Empresas e portal
  Building2,
  ClipboardList,
  MonitorSmartphone,
  LayoutDashboard,
  FolderOpen,
  // SST e saúde
  Stethoscope,
  HeartPulse,
  HardHat,
  ShieldAlert,
  Syringe,
  FileHeart,
  Activity,
  // Agenda e exames
  CalendarCheck,
  CalendarClock,
  Clock,
  Bell,
  BellRing,
  // Comercial e financeiro
  Megaphone,
  Handshake,
  FileSignature,
  Wallet,
  Receipt,
  BarChart3,
  TrendingUp,
  // Treinamento e documentos
  Award,
  GraduationCap,
  FileText,
  FileCheck2,
  BookOpen,
  // Comunicação
  MessageCircle,
  Send,
  Globe,
  AtSign,
  Phone,
  // Interface
  Moon,
  Sun,
  Search,
  Settings,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Plus,
  Info,
  AlertCircle,
  CircleHelp,
  type LucideIcon,
} from "lucide-react";

import * as Orquestra from "../../icones/src";

/** Qualquer ícone da marca: Lucide (traço 1.5) ou da família própria do OrkeSSTra (src/icones, linha suave). */
export type IconeMarca = LucideIcon | import("react").ComponentType<{ className?: string; size?: number | string }>;

export interface BrandIcon {
  name: string;
  label: string;
  icon: IconeMarca;
}

export interface BrandIconGroup {
  title: string;
  icons: BrandIcon[];
}

/** Traço padrão dos ícones da marca. */
export const ICON_STROKE = 1.5;

export const brandIconGroups: BrandIconGroup[] = [
  {
    title: "Menu e navegação (família OrkeSSTra)",
    icons: [
      { name: "menu-painel", label: "Painel", icon: Orquestra.DashboardIcon },
      { name: "menu-empresa", label: "Empresa", icon: Orquestra.BuildingIcon },
      { name: "menu-pessoas", label: "Pessoas", icon: Orquestra.UsersIcon },
      { name: "menu-agenda", label: "Agenda", icon: Orquestra.CalendarIcon },
      { name: "menu-saude", label: "Saúde ocupacional", icon: Orquestra.StethoscopeIcon },
      { name: "menu-treinamentos", label: "Treinamentos", icon: Orquestra.GraduationCapIcon },
      { name: "menu-certificados", label: "Certificados", icon: Orquestra.BadgeCheckIcon },
      { name: "menu-financeiro", label: "Financeiro", icon: Orquestra.WalletIcon },
      { name: "menu-robo", label: "Robô (Beto)", icon: Orquestra.BotIcon },
      { name: "menu-protecao", label: "Proteção e eSocial", icon: Orquestra.ShieldCheckIcon },
      { name: "menu-ajuda", label: "Ajuda", icon: Orquestra.LifeBuoyIcon },
    ],
  },
  {
    title: "Acesso e conta",
    icons: [
      { name: "acesso-colaboradores", label: "Acesso colaboradores", icon: ShieldCheck },
      { name: "senha", label: "Senha", icon: Lock },
      { name: "chave", label: "Convite / chave", icon: KeyRound },
      { name: "email", label: "E-mail", icon: Mail },
      { name: "mostrar-senha", label: "Mostrar senha", icon: Eye },
      { name: "ocultar-senha", label: "Ocultar senha", icon: EyeOff },
      { name: "entrar", label: "Entrar", icon: LogIn },
      { name: "sair", label: "Sair", icon: LogOut },
      { name: "usuario", label: "Usuário", icon: UserRound },
      { name: "equipe", label: "Equipe", icon: UsersRound },
      { name: "confirmado", label: "Confirmado", icon: CircleCheck },
    ],
  },
  {
    title: "Empresas e portal",
    icons: [
      { name: "empresa", label: "Empresa", icon: Building2 },
      { name: "empresas-clientes", label: "Empresas clientes", icon: ClipboardList },
      { name: "portal-cliente", label: "Portal do cliente", icon: MonitorSmartphone },
      { name: "painel", label: "Painel", icon: LayoutDashboard },
      { name: "documentos", label: "Documentos", icon: FolderOpen },
    ],
  },
  {
    title: "SST e saúde",
    icons: [
      { name: "exame-clinico", label: "Exame clínico", icon: Stethoscope },
      { name: "saude", label: "Saúde", icon: HeartPulse },
      { name: "seguranca-trabalho", label: "Segurança do trabalho", icon: HardHat },
      { name: "risco", label: "Risco", icon: ShieldAlert },
      { name: "vacina", label: "Vacina", icon: Syringe },
      { name: "prontuario", label: "Prontuário", icon: FileHeart },
      { name: "indicadores-saude", label: "Indicadores", icon: Activity },
    ],
  },
  {
    title: "Agenda e exames",
    icons: [
      { name: "agendamento", label: "Agendamento", icon: CalendarCheck },
      { name: "reagendar", label: "Reagendar", icon: CalendarClock },
      { name: "prazo", label: "Prazo", icon: Clock },
      { name: "notificacao", label: "Notificação", icon: Bell },
      { name: "lembrete", label: "Lembrete", icon: BellRing },
    ],
  },
  {
    title: "Comercial e financeiro",
    icons: [
      { name: "comercial-crm", label: "Comercial e CRM", icon: Megaphone },
      { name: "proposta", label: "Proposta", icon: Handshake },
      { name: "assinatura", label: "Assinatura", icon: FileSignature },
      { name: "financeiro", label: "Financeiro", icon: Wallet },
      { name: "faturamento", label: "Faturamento", icon: Receipt },
      { name: "relatorios", label: "Relatórios", icon: BarChart3 },
      { name: "crescimento", label: "Crescimento", icon: TrendingUp },
    ],
  },
  {
    title: "Treinamento e documentos",
    icons: [
      { name: "certificado", label: "Certificado", icon: Award },
      { name: "treinamento", label: "Treinamento", icon: GraduationCap },
      { name: "documento", label: "Documento", icon: FileText },
      { name: "documento-aprovado", label: "Documento aprovado", icon: FileCheck2 },
      { name: "norma", label: "Norma (NR)", icon: BookOpen },
    ],
  },
  {
    title: "Comunicação",
    icons: [
      { name: "whatsapp", label: "WhatsApp", icon: MessageCircle },
      { name: "enviar", label: "Enviar", icon: Send },
      { name: "site", label: "Site", icon: Globe },
      { name: "rede-social", label: "Rede social", icon: AtSign },
      { name: "telefone", label: "Telefone", icon: Phone },
    ],
  },
  {
    title: "Interface",
    icons: [
      { name: "modo-escuro", label: "Modo escuro", icon: Moon },
      { name: "modo-claro", label: "Modo claro", icon: Sun },
      { name: "buscar", label: "Buscar", icon: Search },
      { name: "configuracoes", label: "Configurações", icon: Settings },
      { name: "ia", label: "IA", icon: Sparkles },
      { name: "avancar", label: "Avançar", icon: ArrowRight },
      { name: "voltar", label: "Voltar", icon: ArrowLeft },
      { name: "adicionar", label: "Adicionar", icon: Plus },
      { name: "informacao", label: "Informação", icon: Info },
      { name: "alerta", label: "Alerta", icon: AlertCircle },
      { name: "ajuda", label: "Ajuda", icon: CircleHelp },
    ],
  },
];

/** Acesso direto por nome: `brandIcons["whatsapp"]`. */
export const brandIcons: Record<string, IconeMarca> = Object.fromEntries(
  brandIconGroups.flatMap((g) => g.icons.map((i) => [i.name, i.icon])),
);
