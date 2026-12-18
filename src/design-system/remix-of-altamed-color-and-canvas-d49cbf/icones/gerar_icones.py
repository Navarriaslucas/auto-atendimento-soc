"""Gera icons.json e icon-style.json do OrkeSSTra (estilo: linha 1.75 com tom suave, grade 24)."""
import json, math, sys, os

def oklch_hex(L, C, h):
    a = C * math.cos(math.radians(h)); b = C * math.sin(math.radians(h))
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    def f(x):
        x = max(0, min(1, x))
        x = 12.92 * x if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055
        return round(x * 255)
    return "#%02X%02X%02X" % (f(r), f(g), f(bb))

PRIMARIO = oklch_hex(0.55, 0.09, 181)      # --primary
PRIMARIO_PROFUNDO = oklch_hex(0.49, 0.08, 190)  # --primary-deep
BRILHO = oklch_hex(0.72, 0.12, 178)        # --primary-glow

def line(d): return {"tone": "line", "type": "path", "d": d}
def tint(d): return {"tone": "tint", "type": "path", "d": d, "paint": "fill"}
def both(d): return [tint(d), line(d)]
def rect(x, y, w, h, rx=2): return {"tone": "line", "type": "rect", "x": x, "y": y, "width": w, "height": h, "rx": rx}
def trect(x, y, w, h, rx=2): return {"tone": "tint", "type": "rect", "x": x, "y": y, "width": w, "height": h, "rx": rx, "paint": "fill"}
def brect(*a): return [trect(*a), rect(*a)]
def circ(cx, cy, r): return {"tone": "line", "type": "circle", "cx": cx, "cy": cy, "r": r}
def tcirc(cx, cy, r): return {"tone": "tint", "type": "circle", "cx": cx, "cy": cy, "r": r, "paint": "fill"}
def bcirc(*a): return [tcirc(*a), circ(*a)]
def dot(cx, cy, r=1.1): return {"tone": "line", "type": "circle", "cx": cx, "cy": cy, "r": r, "paint": "fill"}

def rosette(cx=12, cy=12, n=8, r1=9.0, r2=7.7):
    pts = []
    for i in range(n * 2):
        ang = math.pi * i / n - math.pi / 2
        r = r1 if i % 2 == 0 else r2
        pts.append("%.2f %.2f" % (cx + r * math.cos(ang), cy + r * math.sin(ang)))
    return "M" + "L".join(pts) + "z"

DOC = "M6.5 3h7.5l4.5 4.5V19a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
CAL = [*brect(3.5, 5, 17, 15.5, 3), line("M3.5 10h17"), line("M8 3v4"), line("M16 3v4")]

ICONES = [
 # nome, rótulo, grupo, etiquetas, formas
 ("dashboard", "Painel", "paineis", ["dashboard", "inicio"], [*brect(3.5, 3.5, 7, 9, 2), rect(13.5, 3.5, 7, 5, 2), *brect(13.5, 12.5, 7, 8, 2), rect(3.5, 16.5, 7, 4, 2)]),
 ("globe", "Global", "paineis", ["mundo", "global"], [tcirc(12, 12, 9), circ(12, 12, 9), line("M3 12h18"), line("M12 3a13 13 0 0 1 0 18a13 13 0 0 1 0-18z")]),
 ("map", "Mapa", "paineis", ["mapa", "regiao"], [*both("M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13l-5.5 2.5-6-2.5-5.5 2.5z"), line("M9 4v13.5"), line("M15 6.5v13.5")]),
 ("building", "Empresa", "comercial", ["empresa", "cliente"], [*brect(5, 3.5, 10, 17.5, 2), line("M15 9.5h3a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H15"), line("M8.5 8h3"), line("M8.5 12h3"), line("M8.5 21v-3.5h3V21")]),
 ("users", "Pessoas", "comercial", ["pessoas", "leads", "equipe"], [*bcirc(9, 8, 3.2), line("M3.5 20v-1a5 5 0 0 1 5-5h1a5 5 0 0 1 5 5v1"), line("M16 4.9a3.2 3.2 0 0 1 0 6.2"), line("M18 14.2a5 5 0 0 1 2.5 4.3V20")]),
 ("mail", "E-mail", "comercial", ["email", "mensagem"], [*brect(3, 5.5, 18, 13, 3), line("M3.8 7.7l8.2 6 8.2-6")]),
 ("trending-up", "Desempenho", "comercial", ["crescimento", "meta"], [tint("M3.5 17l6-6 4 4 7-8V20.5h-17z"), line("M3.5 17l6-6 4 4 7-8"), line("M15.5 7h5v5")]),
 ("funnel", "Funil", "comercial", ["funil", "vendas"], both("M3.5 4.5h17l-6.5 8v6l-4 2v-8z")),
 ("file-signature", "Proposta", "comercial", ["proposta", "contrato"], [*both(DOC), line("M14 3v4.5h4.5"), line("M8.5 11.5h4"), line("M8 17c1-1.9 1.7-1.9 2.2-.7.5 1.2 1.3 1.1 2.3-.4.5-.7 1-.7 1.5-.1")]),
 ("tags", "Preços", "comercial", ["precos", "tabela"], [*both("M3.5 12.2V5.5a2 2 0 0 1 2-2h6.7a2 2 0 0 1 1.4.6l6.9 6.9a2 2 0 0 1 0 2.8l-6.5 6.5a2 2 0 0 1-2.8 0l-6.9-6.9a2 2 0 0 1-.6-1.4z"), dot(8, 8, 1.2)]),
 ("refresh", "Renovações", "comercial", ["renovar", "atualizar"], [tcirc(12, 12, 5.5), line("M20 11a8 8 0 0 0-14.3-4.4L4 8.5"), line("M4 4v4.5h4.5"), line("M4 13a8 8 0 0 0 14.3 4.4L20 15.5"), line("M20 20v-4.5h-4.5")]),
 ("check-square", "Tarefas", "comercial", ["tarefa", "feito"], [*brect(3.5, 3.5, 17, 17, 4), line("M8 12.3l2.9 2.9 5.4-5.7")]),
 ("calendar", "Agenda", "agendas", ["agenda", "data"], [*CAL, dot(8.5, 14.5, 1), dot(12, 14.5, 1), dot(15.5, 14.5, 1)]),
 ("calendar-plus", "Agendar", "agendas", ["agendar", "novo"], [*CAL, line("M12 12.5v5"), line("M9.5 15h5")]),
 ("calendar-clock", "Horários", "agendas", ["horario", "exame"], [tcirc(15.5, 16.5, 4.5), line("M20.5 12V8.5A3.5 3.5 0 0 0 17 5H7A3.5 3.5 0 0 0 3.5 8.5v9A3.5 3.5 0 0 0 7 21h3"), line("M3.5 10h17"), line("M8 3v4"), line("M16 3v4"), circ(15.5, 16.5, 4.5), line("M15.5 14.3v2.4l1.5 1")]),
 ("calendar-range", "Período", "agendas", ["periodo", "treinamento"], [*brect(3.5, 5, 17, 15.5, 3), line("M3.5 10h17"), line("M8 3v4"), line("M16 3v4"), *brect(6.5, 13, 11, 3.5, 1.75)]),
 ("stethoscope", "Saúde", "saude", ["saude", "aso", "exame"], [line("M6 3.5v5.5a4 4 0 0 0 8 0V3.5"), line("M5 3.5h2"), line("M13 3.5h2"), line("M10 13v3a4.3 4.3 0 0 0 8.6 0v-2.3"), *bcirc(18.6, 11.5, 2.2)]),
 ("bar-chart", "Relatórios", "paineis", ["grafico", "relatorio"], [*brect(5, 12, 3.5, 8.5, 1), *brect(10.25, 6, 3.5, 14.5, 1), *brect(15.5, 9.5, 3.5, 11, 1)]),
 ("clipboard", "Listas", "saude", ["lista", "presenca"], [*brect(5, 4.5, 14, 16, 2.5), rect(9, 3, 6, 3.5, 1.5), line("M8.5 11h7"), line("M8.5 14.5h7"), line("M8.5 18h4")]),
 ("badge-check", "Certificados", "saude", ["certificado", "selo"], [*both(rosette()), line("M8.6 12.2l2.5 2.5 4.4-4.7")]),
 ("graduation-cap", "Treinamentos", "saude", ["curso", "nr"], [*both("M3.4 9.5L12 5.2l8.6 4.3L12 13.8z"), line("M6.5 12v4c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4"), line("M20.6 9.5v5")]),
 ("file-text", "Documentos", "documentos", ["documento", "arquivo"], [*both(DOC), line("M14 3v4.5h4.5"), line("M8.5 12.5h7"), line("M8.5 16h7")]),
 ("message", "Mensagens", "documentos", ["mensagem", "chat"], [*both("M4 6.5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H11l-4.5 4v-4H7a3 3 0 0 1-3-3z"), line("M8.5 8.5h7"), line("M8.5 11.8h4")]),
 ("partners", "Parceiros", "documentos", ["parceiro", "guia"], [tcirc(8.5, 12, 5.5), tcirc(15.5, 12, 5.5), circ(8.5, 12, 5.5), circ(15.5, 12, 5.5)]),
 ("activity", "Atividade", "esocial", ["pulso", "esocial"], [tcirc(12, 12, 9), circ(12, 12, 9), line("M6 12h2.8l1.8-4 2.8 8 1.8-4H18")]),
 ("send", "Enviar", "esocial", ["enviar", "eventos"], [*both("M21 3.5L3 10.5l7 3 3 7z"), line("M10 13.5L21 3.5")]),
 ("alert-triangle", "Alerta", "esocial", ["alerta", "pendencia"], [*both("M12 4.2a1.4 1.4 0 0 1 1.2.7l7.6 13.2a1.4 1.4 0 0 1-1.2 2.1H4.4a1.4 1.4 0 0 1-1.2-2.1l7.6-13.2A1.4 1.4 0 0 1 12 4.2z"), line("M12 9.5v4.2"), dot(12, 17, 1)]),
 ("shield-check", "Proteção", "esocial", ["seguranca", "procuracao"], [*both("M12 3l7.5 2.8v5.7c0 4.5-3.1 8.2-7.5 9.5-4.4-1.3-7.5-5-7.5-9.5V5.8z"), line("M8.8 12l2.4 2.4 4-4.4")]),
 ("truck", "Campo", "campo", ["frota", "campo"], [*brect(3, 6.5, 10.5, 9.5, 2), line("M13.5 9.5h4l3 3.2V16h-7"), circ(7, 18.4, 2), circ(17, 18.4, 2)]),
 ("list-checks", "Ordens", "campo", ["ordens", "servico"], [*brect(3, 4, 6.5, 6.5, 1.5), *brect(3, 13.5, 6.5, 6.5, 1.5), line("M4.6 7.3l1.5 1.5 2-2.4"), line("M12.5 7.2H21"), line("M12.5 16.8H21")]),
 ("bot", "Robô", "agentes", ["robo", "beto", "ia"], [*brect(4.5, 8, 15, 11.5, 4), line("M12 8V5"), dot(12, 3.9, 1.2), dot(9, 13.7, 1.2), dot(15, 13.7, 1.2), line("M3.2 12.5v3"), line("M20.8 12.5v3")]),
 ("megaphone", "Marketing", "comunicacao", ["marketing", "campanha"], [*both("M4 10v4a1.5 1.5 0 0 0 1.5 1.5H8L15.5 19.5V4.5L8 8.5H5.5A1.5 1.5 0 0 0 4 10z"), line("M18.7 9.5a3.5 3.5 0 0 1 0 5"), line("M8 15.5l1.2 4.5h2.6")]),
 ("newspaper", "Newsletter", "comunicacao", ["jornal", "newsletter"], [*brect(3.5, 4.5, 14, 15, 2.5), line("M17.5 9h2a1 1 0 0 1 1 1v7.5a2 2 0 0 1-2 2"), line("M7 8.5h6"), line("M7 12h6"), line("M7 15.5h3.5")]),
 ("wallet", "Financeiro", "financeiro", ["carteira", "financeiro"], [*brect(3, 6.5, 18, 13.5, 3), line("M5.5 6.5L15 3.7a1.5 1.5 0 0 1 2 1.4v1.4"), line("M21 11.3h-4.2a2.2 2.2 0 0 0 0 4.4H21"), dot(16.8, 13.5, 1)]),
 ("layers", "Planos", "financeiro", ["camadas", "planos"], [tint("M12 3.5l9 4.5-9 4.5-9-4.5z"), line("M12 3.5l9 4.5-9 4.5-9-4.5z"), line("M3.5 12l8.5 4.3 8.5-4.3"), line("M3.5 16l8.5 4.3 8.5-4.3")]),
 ("shopping-cart", "Compras", "compras", ["carrinho", "catalogo"], [tint("M6.2 8H20l-1.5 6.6a1.8 1.8 0 0 1-1.8 1.4H9.5a1.8 1.8 0 0 1-1.8-1.4z"), line("M3 4h2.4l2.3 10.2a1.8 1.8 0 0 0 1.8 1.4h7.2a1.8 1.8 0 0 0 1.8-1.4L20 8H6.2"), dot(9.5, 19.5, 1.3), dot(17, 19.5, 1.3)]),
 ("receipt", "Pedidos", "compras", ["pedido", "recibo"], [*both("M5.5 3.5h13v17l-2.2-1.5-2.1 1.5L12 19l-2.2 1.5L7.7 19 5.5 20.5z"), line("M9 8.5h6"), line("M9 12h6"), line("M9 15.5h3.5")]),
 ("headset", "Atendimento", "administracao", ["atendimento", "suporte"], [line("M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"), *brect(3.5, 12.5, 4, 6, 2), *brect(16.5, 12.5, 4, 6, 2), line("M18.5 18.5v.2a2.3 2.3 0 0 1-2.3 2.3H13")]),
 ("user-cog", "Usuários", "administracao", ["usuario", "perfil"], [*bcirc(10, 8, 3.5), line("M3.5 20.5v-.8a5.5 5.5 0 0 1 5.5-5.5h2"), *bcirc(17.5, 17, 3), dot(17.5, 17, 0.9)]),
 ("settings", "Configurações", "administracao", ["config", "ajustes"], [line("M4 7h9"), line("M19 7h1"), line("M4 17h1"), line("M11 17h9"), *bcirc(15.5, 7, 2.5), *bcirc(7.5, 17, 2.5)]),
 ("life-buoy", "Ajuda", "suporte", ["ajuda", "suporte"], [*bcirc(12, 12, 9), circ(12, 12, 3.8), line("M5.7 5.7l3.6 3.6"), line("M14.7 14.7l3.6 3.6"), line("M18.3 5.7l-3.6 3.6"), line("M9.3 14.7l-3.6 3.6")]),
 ("book-open", "Manual", "suporte", ["manual", "livro"], [*both("M12 6.5C10.3 5 7.7 4.2 3.5 4.5v13c4.2-.3 6.8.5 8.5 2 1.7-1.5 4.3-2.3 8.5-2v-13c-4.2-.3-6.8.5-8.5 2z"), line("M12 6.5v13")]),
 ("landmark", "Tributos", "financeiro", ["imposto", "banco"], [*both("M12 3.5l9 4.5H3z"), line("M6 11v6"), line("M10 11v6"), line("M14 11v6"), line("M18 11v6"), line("M4.5 20.5h15"), line("M3.5 17.5h17")]),
 ("scale", "Regras", "financeiro", ["balanca", "regra"], [line("M12 4v16"), line("M8 20.5h8"), line("M5 7h14"), *both("M5.2 7l-2.2 6a2.2 2.2 0 0 0 4.4 0z"), *both("M18.8 7l2.2 6a2.2 2.2 0 0 1-4.4 0z")]),
 ("plug", "Integrações", "administracao", ["integracao", "api"], [line("M9 3v4.5"), line("M15 3v4.5"), *both("M6.5 7.5h11v3.5a5.5 5.5 0 0 1-11 0z"), line("M12 16.5V21")]),
 ("history", "Histórico", "administracao", ["historico", "log"], [tcirc(12, 12, 6.5), line("M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"), line("M3.5 4v4.5H8"), line("M12 7.8V12l3 2")]),
 ("award", "Conquistas", "saude", ["premio", "medalha"], [*bcirc(12, 9, 5.5), line("M8.8 13.8L7.2 21 12 18.7l4.8 2.3-1.6-7.2")]),
 ("zap", "Automação", "administracao", ["raio", "automacao"], both("M13 3L5.5 12.8h5.8l-.8 8.2 8-10h-5.8z")),
 ("workflow", "Fluxo", "administracao", ["fluxo", "processo"], [*brect(3.5, 3.5, 6, 6, 1.5), *brect(14.5, 14.5, 6, 6, 1.5), line("M9.5 6.5H14a2.5 2.5 0 0 1 2.5 2.5v5.5")]),
 ("arrow-up-circle", "A receber", "financeiro", ["receber", "entrada"], [*bcirc(12, 12, 9), line("M12 16V8"), line("M8.5 11.5L12 8l3.5 3.5")]),
 ("arrow-down-circle", "A pagar", "financeiro", ["pagar", "saida"], [*bcirc(12, 12, 9), line("M12 8v8"), line("M8.5 12.5L12 16l3.5-3.5")]),
 ("pie-chart", "Distribuição", "financeiro", ["pizza", "distribuicao"], [tint("M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12z"), line("M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12z"), line("M14.8 3.9a8.5 8.5 0 0 1 5.3 5.3h-5.3z")]),
]

def estilo():
    return {
        "name": "orkesstra-linha-suave", "grid": 24, "live": 20, "paint": "stroke",
        "stroke": {"width": 1.75, "linecap": "round", "linejoin": "round"},
        "radius": {"outer": 3, "inner": 1.2}, "prefix": "oi",
        "tones": {"line": {"fallbackOpacity": 1}, "tint": {"fallback": "currentColor", "fallbackOpacity": 0.16}},
        "palette": {
            "light": {
                "default": {"line": "#5B6B7B", "tint": "#5B6B7B2B"},
                "hover": {"line": PRIMARIO_PROFUNDO, "tint": PRIMARIO + "33"},
                "active": {"line": {"hex": PRIMARIO, "token": "--primary"}, "tint": PRIMARIO + "40"},
                "disabled": {"line": "#B4BEC8", "tint": "#B4BEC826"},
            },
            "dark": {
                "default": {"line": "#9DB0C2", "tint": "#9DB0C233"},
                "hover": {"line": BRILHO, "tint": BRILHO + "33"},
                "active": {"line": BRILHO, "tint": BRILHO + "47"},
                "disabled": {"line": "#5A6878", "tint": "#5A687826"},
            },
        },
        "sizes": [16, 20, 24], "darkMode": "class", "darkSelector": [".dark"], "primaryCheck": True,
        "context": {"font": "'DM Sans', sans-serif", "radius": 12, "brand": PRIMARIO, "onBrand": "#FFFFFF", "surface": "#FFFFFF",
                    "sidebar": "#F4F8F8", "text": "#16202B", "border": "#E1E8EC", "surfaceDark": "#0E1620", "sidebarDark": "#121C27",
                    "textDark": "#E6EDF3", "borderDark": "#243241"},
        "rationale": [
            {"decision": "linha 1.75 com cantos redondos", "because": "o app usa Lucide (linha, traço 2); 1.75 fica mais fino e elegante e ainda legível a 16 px", "source": "scan: Lucide 275 importações"},
            {"decision": "tom suave atrás da linha", "because": "dá volume e identidade sem perder a leitura em linha; o tom é a cor primária com 16% de opacidade", "source": "src/styles.css --primary"},
            {"decision": "cor ativa = --primary (teal)", "because": "o item ativo do menu já usa a cor primária do Grupo Altamed", "source": "src/styles.css:187"},
            {"decision": "raio externo 3", "because": "--radius é 12 px; cantos médios combinam com os cartões do app", "source": "design-system/styles.css:65"},
        ],
    }

def main(saida, so=None):
    os.makedirs(saida, exist_ok=True)
    icones = [i for i in ICONES if not so or i[0] in so]
    json.dump(estilo(), open(os.path.join(saida, "icon-style.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({
        "package": {"name": "@orkesstra/icones", "version": "1.0.0"}, "framework": "react", "style": "./icon-style.json",
        "icons": [{"name": n, "label": l, "group": g, "tags": t, "shapes": s} for n, l, g, t, s in icones],
    }, open(os.path.join(saida, "icons.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(icones), "ícones;", PRIMARIO, PRIMARIO_PROFUNDO, BRILHO)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2].split(",") if len(sys.argv) > 2 else None)
