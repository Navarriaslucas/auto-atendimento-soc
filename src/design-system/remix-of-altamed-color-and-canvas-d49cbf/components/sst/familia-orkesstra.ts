/**
 * Família de ícones própria do OrkeSSTra ("linha suave", grade 24, traço 1.75 + tom suave da cor primária).
 *
 * A lista vem de src/icones/manifest.json (gerado pelo generate-icons a partir de icones/gerar_icones.py):
 * para trocar ou acrescentar um ícone, edite o script, gere de novo e copie a pasta; este arquivo não muda.
 */
import * as React from "react";
import * as Orquestra from "../../icones/src";
import manifest from "../../icones/manifest.json";

export type ComponenteIcone = React.ComponentType<{ className?: string; size?: number | string; title?: string; style?: React.CSSProperties }>;

export interface IconeFamilia {
  /** Nome do arquivo e do SVG, ex.: "calendar-plus". */
  name: string;
  /** Nome em português, ex.: "Agendar". */
  label: string;
  /** Grupo (chave), ex.: "agendas". */
  group: string;
  /** Nome do componente React, ex.: "CalendarPlusIcon". */
  component: string;
  tags: string[];
  Icon: ComponenteIcone;
}

const NOMES_DOS_GRUPOS: Record<string, string> = {
  paineis: "Painéis e relatórios",
  comercial: "Comercial",
  agendas: "Agendas",
  saude: "Saúde e treinamentos",
  documentos: "Documentos e parceiros",
  esocial: "eSocial e alertas",
  campo: "Campo",
  agentes: "Robôs e agentes",
  comunicacao: "Comunicação",
  financeiro: "Financeiro",
  compras: "Compras",
  administracao: "Administração e sistema",
  suporte: "Ajuda e suporte",
};

const componentes = Orquestra as unknown as Record<string, ComponenteIcone | undefined>;

export const familiaOrkesstra: IconeFamilia[] = manifest.icons.flatMap((i) => {
  const Icon = componentes[i.component];
  return Icon ? [{ name: i.name, label: i.label, group: i.group, component: i.component, tags: i.tags, Icon }] : [];
});

export const gruposFamilia: { key: string; title: string; icons: IconeFamilia[] }[] = Object.keys(NOMES_DOS_GRUPOS)
  .map((key) => ({
    key,
    title: NOMES_DOS_GRUPOS[key] ?? key,
    icons: familiaOrkesstra.filter((i) => i.group === key),
  }))
  .filter((g) => g.icons.length > 0);
