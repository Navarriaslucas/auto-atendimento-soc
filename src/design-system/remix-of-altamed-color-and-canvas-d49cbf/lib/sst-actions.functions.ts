import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type Priority = "alta" | "media" | "baixa";
export interface CorrectiveAction {
  title: string;
  description: string;
  priority: Priority;
  deadline: string;
  responsible: string;
  norm: string;
}
export interface SuggestionResult {
  summary: string;
  severity: Priority;
  actions: CorrectiveAction[];
  error?: string;
}

const inputSchema = z.object({
  description: z.string().trim().min(10, "Descreva com pelo menos 10 caracteres").max(4000),
  kind: z.enum(["risco", "pendencia"]),
  sector: z.string().trim().max(120).optional(),
});

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "severity", "actions"],
  properties: {
    summary: { type: "string" },
    severity: { type: "string", enum: ["alta", "media", "baixa"] },
    actions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "description", "priority", "deadline", "responsible", "norm"],
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          priority: { type: "string", enum: ["alta", "media", "baixa"] },
          deadline: { type: "string" },
          responsible: { type: "string" },
          norm: { type: "string" },
        },
      },
    },
  },
} as const;

export const suggestCorrectiveActions = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }): Promise<SuggestionResult> => {
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "Você é um especialista em Saúde e Segurança do Trabalho (SST) no Brasil. A partir do relato, gere de 3 a 6 ações corretivas práticas, ordenadas da mais prioritária para a menos prioritária (hierarquia de controles: eliminação, substituição, engenharia, administrativo, EPI). Cite a NR aplicável (ex.: NR-1, NR-6, NR-12) quando houver, ou 'N/A'. Prazo em texto curto (ex.: 'Imediato', '7 dias'). Responda em português do Brasil.",
        input: `Tipo: ${data.kind}\nSetor: ${data.sector || "não informado"}\nRelato: ${data.description}`,
        text: { format: { type: "json_schema", name: "acoes_corretivas", strict: true, schema } },
      });
      let text = "";
      for (const item of res.output ?? []) {
        if (item.type === "message") {
          for (const c of item.content) if (c.type === "output_text") text += c.text;
        }
      }
      const parsed = JSON.parse(text) as SuggestionResult;
      return parsed;
    } catch (err) {
      console.error("suggestCorrectiveActions failed", err);
      let msg = "Não foi possível gerar sugestões agora. Tente novamente.";
      if (err instanceof GatewayError) {
        if (err.code === "payment_required" || err.httpStatus === 402) msg = "Créditos de IA esgotados. Adicione créditos para continuar.";
        else if (err.httpStatus === 429) msg = "Muitas solicitações. Aguarde um momento e tente novamente.";
      }
      return { summary: "", severity: "baixa", actions: [], error: msg };
    }
  });
