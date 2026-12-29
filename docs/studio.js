const $ = (selector) => document.querySelector(selector);
const params = new URLSearchParams(location.search);
const languages = ["pt", "en", "es"];
let saved;
try {
  saved = localStorage.getItem("ux-language");
} catch {}
const lang = [params.get("lang"), saved, "en"].find((l) =>
  languages.includes(l),
);
const locale = ["pt-BR", "en-US", "es-ES"][languages.indexOf(lang)];
function t(value) {
  const parts = value.split("|");
  return parts[languages.indexOf(lang)] ?? parts[0];
}
function put(selector, value) {
  $(selector).textContent = t(value);
}
function label(selector, value) {
  $(selector).setAttribute("aria-label", t(value));
}
document.documentElement.lang = locale;
const tagline =
  "Design de produto para Codex|Product design for Codex|Diseño de producto para Codex";
document.title = "UX Studio — " + t(tagline);
put(".hero small", tagline);
put(
  "h1",
  "Decisões melhores.<br>Interfaces melhores.|Better decisions.<br>Better interfaces.|Mejores decisiones.<br>Mejores interfaces.",
);
$("h1").innerHTML = $("h1").textContent;
put(
  ".hero p",
  "Experimente 35 comandos de UX e UI. Compare as versões e leve o comando para o seu projeto.|Try 35 UX and UI commands. Compare versions and take the prompt into your project.|Prueba 35 comandos de UX y UI. Compara versiones y lleva el comando a tu proyecto.",
);
$("meta[name=description]").content = $(".hero p").textContent;
put("nav a", "Comandos|Commands|Comandos");
put("nav a:nth-child(2)", "Manual PDF ↗|PDF guide ↗|Manual PDF ↗");
put(".primary", "Instalar a skill ↓|Install the skill ↓|Instalar la skill ↓");
put(".actions a:last-child", "Ver demonstrações|Explore demos|Ver demos");
put("#lab h2", "Antes e depois|Before and after|Antes y después");
label("#prev", "Comando anterior|Previous command|Comando anterior");
label("#next", "Próximo comando|Next command|Siguiente comando");
label("#tabs", "Acesso rápido|Quick access|Acceso rápido");
label(".controls select", "Comando|Command|Comando");
put("#install small", "Primeiros passos|Getting started|Primeros pasos");
put("#install h2", "Leve para o Codex.|Use it in Codex.|Úsalo en Codex.");
put(
  "#install p",
  "Com Git instalado, execute no terminal em uma pasta de trabalho.|With Git installed, run this in a working directory in your terminal.|Con Git instalado, ejecuta esto en una carpeta de trabajo desde la terminal.",
);
put(
  "#install p:last-of-type",
  "Abra uma conversa no projeto e envie o comando com seu objetivo.|Start a chat in your project and send the command with your goal.|Abre un chat en tu proyecto y envía el comando con tu objetivo.",
);
put(
  "#install-guide",
  "Consultar o manual em inglês ↗|Read the full guide (English) ↗|Ver el manual completo (inglés) ↗",
);
put("#codex-status", "Guia de instalação abaixo|Installation guide below|Guía de instalación abajo");
document.querySelectorAll(".agent-planned").forEach(node => node.textContent = t("Integração no roadmap|Integration on the roadmap|Integración en la hoja de ruta"));
label(".agent-list", "Agentes de programação com IA|AI coding agents|Agentes de programación con IA");
label("#os", "Sistema operacional|Operating system|Sistema operativo");
put("footer a", "Voltar ao topo ↑|Back to top ↑|Volver arriba ↑");
document
  .querySelectorAll("li")
  .forEach(
    (node, i) =>
      (node.textContent = t(
        "Diagnóstico,Jornada,Conteúdo e UI,Implementação,Revisão e testes,Entrega|Audit,User journey,Content and UI,Implementation,Review and tests,Delivery|Diagnóstico,Recorrido,Contenido e interfaz,Implementación,Revisión y pruebas,Entrega",
      ).split(",")[i]),
  );
const language = $("#language");
language.value = lang;
label("#language", "Idioma|Language|Idioma");
language.onchange = () => {
  try {
    localStorage.setItem("ux-language", language.value);
  } catch {}
  const query = new URLSearchParams(location.search);
  query.set("lang", language.value);
  location.search = query;
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
put(".skip", "Ir às demonstrações|Skip to demos|Ir a las demos");
let paused = reduced.matches;
const demos = [];
function demo(name, goal, render) {
  demos.push({ name, goal, render });
}
const btn = (text, value = 1) =>
  `<button data-value="${value}">${t(text)}</button>`;
const heading = (text) => "<h3>" + t(text) + "</h3>";
const note = (text) => "<p>" + t(text) + "</p>";
const strip = (items) => '<div class="strip">' + items.join("") + "</div>";
const badge = (text) => "<small>" + t(text) + "</small>";
const reset = "Recomeçar|Start over|Reiniciar";
const back = "Voltar|Back|Volver";
const next = "Continuar|Continue|Continuar";
const done = "Concluído|Done|Listo";
const undo = "Desfazer|Undo|Deshacer";
const money = (n) =>
  new Intl.NumberFormat(locale, { style: "currency", currency: "BRL" }).format(
    n,
  );
const choices = (list, active) =>
  strip(list.map((item, i) => btn((active === i ? "✓ " : "") + t(item), i)));
const bars = (values) =>
  '<div class="bars">' +
  values.map((v) => '<i style="height:' + v + '%"></i>').join("") +
  "</div>";
demo(
  "init",
  "monte o fluxo de reserva até a confirmação|build a booking flow through confirmation|crea el flujo de reserva hasta la confirmación",
  (after, s) => {
    const times = ["09:00", "11:30", "16:00"];
    if (!after)
      return (
        heading("Clínica Sol|Sol Clinic|Clínica Sol") +
        note(
          s
            ? "Seg–Sex · 09–17h|Mon–Fri · 9am–5pm|Lun–Vie · 9–17h"
            : "Consultas por telefone|Book by phone|Reservas por teléfono",
        ) +
        btn(s ? back : "Horário de atendimento|Opening hours|Horario", 1 - s)
      );
    return (
      badge(s > 3 ? "03 / 03" : "01 / 03") +
      heading(
        s > 3
          ? "Reserva confirmada|Booking confirmed|Reserva confirmada"
          : "Escolha um horário|Pick a time|Elige una hora",
      ) +
      (s > 3
        ? note("14 JUN · " + times[s - 4]) + btn(reset, 0)
        : strip(
            times.map((v, i) => btn((s === i + 1 ? "✓ " : "") + v, i + 1)),
          ) + (s ? btn("Confirmar|Confirm|Confirmar", s + 3) : note("14 JUN")))
    );
  },
);
demo(
  "planejar",
  "compare os passos até consultar as vagas|compare the steps to see availability|compara los pasos para consultar plazas",
  (a, s) => {
    const steps = [
      "Criar conta|Create account|Crear cuenta",
      "Dados pessoais|Personal info|Datos personales",
      "Ver vagas|See availability|Ver plazas",
    ];
    if (a) steps.reverse();
    return (
      "<ol>" +
      steps
        .map(
          (x, i) =>
            '<li class="' + (i === s ? "active" : "") + '">' + t(x) + "</li>",
        )
        .join("") +
      "</ol>" +
      note(steps[s].startsWith("Ver") ? "3 vagas|3 places|3 plazas" : "…") +
      btn(s === 2 ? reset : next, (s + 1) % 3)
    );
  },
);
demo(
  "criar",
  "crie um seletor de assentos|build a seat picker|crea un selector de asientos",
  (a, s) =>
    heading("Cine Atlas") +
    (a
      ? '<div class="seats">' +
        Array.from({ length: 12 }, (_, i) =>
          i === 3 || i === 7
            ? "<span>×</span>"
            : btn(s === i + 1 ? "✓" : String(i + 1), i + 1),
        ).join("") +
        "</div>"
      : btn(
          "Próximo assento|Next seat|Siguiente asiento",
          s >= 12 ? 1 : [3, 7].includes(s) ? s + 2 : s + 1,
        )) +
    note(t("Assento|Seat|Asiento") + " · " + (s || "—")),
);
demo(
  "redesenhar",
  "preserve o filtro ao mudar de semana|keep filters when changing weeks|conserva el filtro al cambiar de semana",
  (a, s) =>
    heading((s & 2 ? "15–21" : "08–14") + " JUN") +
    btn((s & 1 ? "✓ " : "") + "Design", s ^ 1) +
    bars(s & 1 ? [20, 40, 15, 35, 50] : [85, 55, 80, 65, 95]) +
    btn("Trocar semana|Switch week|Cambiar semana", a ? s ^ 2 : (s ^ 2) & 2),
);
demo(
  "variantes",
  "organize a agenda por sala ou horário|group bookings by room or time|agrupa por sala u hora",
  (a, s) => {
    const data = a
      ? ["09:00 → A", "15:00 → A + B"]
      : ["A → 09:00 / 15:00", "B → 15:00"];
    return (
      heading(
        a ? "Por horário|By time|Por hora" : "Por sala|By room|Por sala",
      ) +
      choices(a ? ["09:00", "15:00"] : ["A", "B"], s) +
      note(data[s])
    );
  },
);
demo(
  "criticar",
  "revele o compromisso antes da assinatura|explain the commitment before signup|aclara el compromiso antes de suscribir",
  (a, s) =>
    badge("PRO") +
    heading(money(29)) +
    note(
      a || s
        ? "Renovação mensal automática|Automatic monthly renewal|Renovación mensual automática"
        : "Plano completo|Full plan|Plan completo",
    ) +
    btn(
      s
        ? back
        : a
          ? "Revisar assinatura|Review subscription|Revisar suscripción"
          : next,
      1 - s,
    ) +
    (s ? note("✓ " + money(348) + t(" / ano| / year| / año")) : ""),
);
demo(
  "auditar",
  "teste o foco ao enviar um e-mail inválido|test focus after an invalid email|prueba el foco con un correo incorrecto",
  (a, s) =>
    '<form><label>E-mail<input type="text" value="ana@" aria-describedby="error-' +
    a +
    '"></label><p role="status" id="error-' +
    a +
    '"></p><button>' +
    t("Enviar|Submit|Enviar") +
    "</button></form>",
);
demo(
  "anti-slop",
  "substitua promessas por detalhes do evento|replace hype with event details|sustituye promesas por datos del evento",
  (a, s) =>
    badge("FEST 26") +
    heading(
      a
        ? "Jazz no parque|Jazz in the park|Jazz en el parque"
        : "Uma experiência única|A unique experience|Una experiencia única",
    ) +
    note(a || s ? "18 JUN · 19:00 · Parque Sol" : "✦ ✦ ✦") +
    btn(
      s
        ? back
        : a
          ? "Ver programação|See lineup|Ver programa"
          : "Saiba mais|Learn more|Más información",
      1 - s,
    ) +
    (s ? note("19:00 — Trio Lua / 20:00 — Ana Luz") : ""),
);
demo(
  "refinar",
  "destaque o total ao mudar a quantidade|highlight totals as quantity changes|destaca el total al cambiar la cantidad",
  (a, s) =>
    badge("Atlas / 01") +
    choices(["1 ×", "2 ×", "3 ×"], s) +
    note(money(35 * (s + 1)) + " + " + money(10)) +
    (a ? heading : note)("Total · " + money(35 * (s + 1) + 10)),
);
demo(
  "tipografia",
  "ajuste o tamanho do texto editorial|adjust editorial type size|ajusta el tamaño del texto editorial",
  (a, s) =>
    '<div style="font-size:' +
    (16 + 2 * s) +
    'px">' +
    badge("VOL. 04") +
    heading("Cidades à noite|Cities at night|Ciudades de noche") +
    note(
      "Na última linha de metrô, a cidade troca de turno.|On the last train, the city changes shifts.|En el último metro, la ciudad cambia de turno.",
    ) +
    "</div>" +
    choices(["A", "A+", "A++"], s),
);
demo(
  "layout",
  "compare o momento de saída dos trens|compare train departures|compara horarios de salida",
  (a, s) => {
    const rows = [
      ["Porto", "08:12", "04"],
      ["Aveiro", "07:35", "01"],
      ["Braga", "09:10", "03"],
    ];
    if (s) rows.sort((x, y) => x[1].localeCompare(y[1]));
    return (
      btn("Ordenar por hora|Sort by time|Ordenar por hora", 1 - s) +
      rows
        .map((r) =>
          a
            ? '<div class="rail">' +
              r.map((x) => "<span>" + x + "</span>").join("") +
              "</div>"
            : note(r.join(" / ")),
        )
        .join("")
    );
  },
);
demo(
  "cor",
  "identifique estoque baixo sem depender da cor|spot low stock without relying on color|identifica existencias bajas sin depender del color",
  (a, s) =>
    heading("Studio Supply") +
    '<div style="filter:grayscale(' +
    s +
    ')">' +
    ["A4", "A3", "A2"]
      .map(
        (v, i) =>
          '<p style="color:' +
          (i ? "#006642" : "#a62916") +
          '">' +
          v +
          " · " +
          [2, 41, 16][i] +
          (a && !i ? " ⚠ " + t("Repor|Restock|Reponer") : "") +
          "</p>",
      )
      .join("") +
    "</div>" +
    btn(s ? "Cor|Color|Color" : "Monocromático|Grayscale|Monocromo", 1 - s),
);
demo(
  "assinatura",
  "crie uma série visual de discos|design a record series|diseña una serie de discos",
  (a, s) =>
    '<div class="sleeve" style="--paper:' +
    ["#ff8455", "#aacafe", "#f4de75"][s] +
    '">' +
    badge("LP / 00" + (s + 1)) +
    heading(["Recife", "Manaus", "Salvador"][s]) +
    "</div>" +
    btn("Próximo disco|Next record|Siguiente disco", (s + 1) % 3),
);

demo(
  "distill",
  "reduza as etapas da devolução|reduce return steps|reduce los pasos de devolución",
  (a, s) =>
    heading("Pedido #284|Order #284|Pedido #284") +
    (s >= (a ? 1 : 3)
      ? note(
          "✓ " +
            t("Devolução solicitada|Return requested|Devolución solicitada"),
        )
      : note(
          a
            ? "Tênis · tamanho 40|Sneakers · size 40|Zapatillas · talla 40"
            : [
                "Número do pedido|Order number|Número de pedido",
                "Data da compra|Purchase date|Fecha de compra",
                "Motivo|Reason|Motivo",
              ][s],
        )) +
    btn(s >= (a ? 1 : 3) ? reset : next, s >= (a ? 1 : 3) ? 0 : s + 1),
);
demo(
  "clarify",
  "explique um upload grande demais|explain an oversized upload|explica un archivo demasiado grande",
  (a, s) =>
    heading("Upload") +
    note(
      s
        ? a
          ? "Arquivo de 2 MB enviado|2 MB file uploaded|Archivo de 2 MB enviado"
          : "OK"
        : a
          ? "8 MB excede o limite de 5 MB|8 MB exceeds the 5 MB limit|8 MB supera el límite de 5 MB"
          : "Error 413",
    ) +
    btn(
      s
        ? reset
        : a
          ? "Escolher arquivo de 2 MB|Choose a 2 MB file|Elegir archivo de 2 MB"
          : "OK",
      1 - s,
    ),
);
demo(
  "localize",
  "formate a mesma fatura para três regiões|format the same invoice for three regions|formatea la misma factura para tres regiones",
  (a, s) =>
    heading("Fatura #026|Invoice #026|Factura #026") +
    choices(["Brasil", "USA", "España"], s) +
    note(
      a
        ? new Intl.DateTimeFormat(["pt-BR", "en-US", "es-ES"][s], {
            dateStyle: "long",
            timeZone: "UTC",
          }).format(new Date("2026-12-31"))
        : "12/31/2026",
    ) +
    heading(
      a
        ? new Intl.NumberFormat(["pt-BR", "en-US", "es-ES"][s], {
            style: "currency",
            currency: "BRL",
          }).format(1249.9)
        : "BRL 1,249.90",
    ),
);
demo(
  "adapt",
  "adapte a tabela ao celular|adapt a table to mobile|adapta una tabla al móvil",
  (a, s) =>
    choices(["360 px", "720 px"], s) +
    '<div tabindex="0" class="mini-table ' +
    (a ? "responsive" : "") +
    '" style="max-width:' +
    (s ? 450 : 240) +
    'px">' +
    [
      ["Item", "QTY", "Total"],
      ["Atlas", "2", money(80)],
      ["Lua", "1", money(35)],
    ]
      .map(
        (r) =>
          '<div class="rail">' +
          r.map((x) => "<span>" + x + "</span>").join("") +
          "</div>",
      )
      .join("") +
    "</div>",
);
demo(
  "polish",
  "confira a ação de publicar|check the publishing action|revisa la acción de publicar",
  (a, s) =>
    heading("Rascunho / 01|Draft / 01|Borrador / 01") +
    note(s ? "✓ " + t("Publicado|Published|Publicado") : "Atlas Journal") +
    '<button data-value="' +
    (1 - s) +
    '" class="' +
    (a ? "finished" : "unfinished") +
    '">' +
    t(s ? undo : "Publicar|Publish|Publicar") +
    "</button>",
);
demo(
  "harden",
  "recupere um pagamento com resposta perdida|recover payment after a lost response|recupera un pago tras perder la respuesta",
  (a, s) =>
    heading(
      s === 0
        ? "Checkout"
        : s === 1
          ? a
            ? "Confirmando|Confirming|Confirmando"
            : "Error"
          : a
            ? "Pagamento confirmado|Payment confirmed|Pago confirmado"
            : "2 × " + money(80),
    ) +
    note(
      s === 0
        ? money(80)
        : s === 1
          ? "Conexão perdida após envio|Connection lost after sending|Conexión perdida después del envío"
          : a
            ? "1 × " + money(80)
            : "Cobrança duplicada|Duplicate charge|Cobro duplicado",
    ) +
    btn(
      s === 0
        ? "Simular perda de resposta|Simulate lost response|Simular respuesta perdida"
        : s === 1
          ? a
            ? "Consultar transação|Check transaction|Consultar transacción"
            : "Tentar pagar novamente|Try paying again|Volver a pagar"
          : reset,
      s === 2 ? 0 : s + 1,
    ),
);
demo(
  "optimize",
  "reserve espaço durante o carregamento|reserve space while loading|reserva espacio durante la carga",
  (a, s) =>
    heading("Galeria|Gallery|Galería") +
    '<div class="photo ' +
    (a || s ? "reserved" : "") +
    '">' +
    (s ? "◒" : "") +
    "</div>" +
    btn(s ? reset : "Carregar imagem|Load image|Cargar imagen", 1 - s) +
    note(
      "A ação mantém sua posição quando o espaço já está reservado.|The action keeps its position when space is reserved.|La acción mantiene su posición cuando el espacio está reservado.",
    ),
);
demo(
  "onboard",
  "ajude a cadastrar o primeiro produto|guide the first product entry|guía el primer producto",
  (a, s) =>
    heading("Minha loja|My shop|Mi tienda") +
    (s
      ? "<label>" +
        t("Nome do produto|Product name|Nombre del producto") +
        '<input placeholder="Atlas"></label>'
      : note(
          a
            ? "Comece com um nome e um preço.|Start with a name and a price.|Empieza con un nombre y un precio."
            : "0 results",
        )) +
    btn(
      s ? back : a ? "Adicionar produto|Add product|Añadir producto" : "＋",
      1 - s,
    ),
);
demo(
  "document",
  "registre os estados da busca|document search states|documenta estados de búsqueda",
  (a, s) =>
    choices(
      ["Inicial|Idle|Inicial", "Vazio|Empty|Vacío", "Erro|Error|Error"],
      s,
    ) +
    heading(
      t("Busca|Search|Búsqueda") +
        " / " +
        t(["Inicial|Idle|Inicial", "Vazio|Empty|Vacío", "Erro|Error|Error"][s]),
    ) +
    note(
      a
        ? [
            "Termo preservado ao navegar.|Keep the query during navigation.|Conserva la búsqueda al navegar.",
            "Mantenha o termo e permita limpar os filtros.|Keep the query and allow clearing filters.|Conserva el término y permite limpiar filtros.",
            "Permita repetir sem apagar o termo.|Allow retry without clearing the query.|Permite reintentar sin borrar el término.",
          ][s]
        : "Componente de busca|Search component|Componente de búsqueda",
    ) +
    btn("Exportar ficha|Export spec|Exportar ficha", "download"),
);
demo(
  "extract",
  "exporte tokens com papéis semânticos|export semantic design tokens|exporta tokens semánticos",
  (a, s) =>
    heading("Tokens de design|Design tokens|Tokens de diseño") +
    choices(["Claro|Light|Claro", "Escuro|Dark|Oscuro"], s) +
    '<div class="swatches">' +
    ["#102d30", "#c6fa74", "#f8f9f3"]
      .map(
        (c, i) =>
          '<span style="background:' +
          c +
          ";color:" +
          (i ? "#102d30" : "white") +
          '">' +
          (a ? ["action", "accent", "surface"][i] : c) +
          "</span>",
      )
      .join("") +
    "</div>" +
    btn("Exportar JSON|Export JSON|Exportar JSON", "download"),
);
demo(
  "handoff",
  "especifique um caminho testável|specify a testable path|especifica un recorrido verificable",
  (a, s) =>
    heading("Busca / QA|Search / QA|Búsqueda / QA") +
    note(
      a
        ? "Dado um filtro sem resultados, ao limpar o filtro, a lista volta e o termo permanece.|Given a filter with no results, clearing it restores results and keeps the query.|Dado un filtro sin resultados, al borrarlo vuelve la lista y se conserva el término."
        : "Verificar busca|Check search|Verificar búsqueda",
    ) +
    btn(
      s
        ? "✓ " + t(done)
        : "Testar recuperação|Test recovery|Probar recuperación",
      1 - s,
    ) +
    (s ? note("Atlas · 12 " + t("resultados|results|resultados")) : ""),
);
demo(
  "elevation",
  "separe camadas no editor|separate editor layers|separa capas en el editor",
  (a, s) =>
    '<div class="editor-surface">' +
    heading("Atlas canvas") +
    btn("Abrir menu|Open menu|Abrir menú", 1 - s) +
    (s
      ? '<div class="floating ' +
        (a ? "raised" : "") +
        '">' +
        note("Camadas / 01|Layers / 01|Capas / 01") +
        btn("Fechar|Close|Cerrar", 0) +
        "</div>"
      : "") +
    "</div>",
);
demo(
  "animate",
  "preserve contexto ao abrir um detalhe|preserve context when opening a detail|conserva contexto al abrir un detalle",
  (a, s) =>
    '<div class="motion-tile ' +
    (s ? "expanded" : "") +
    '">' +
    badge("ATLAS") +
    heading(s ? "Capítulo 01|Chapter 01|Capítulo 01" : "Journal") +
    "</div>" +
    btn(s ? back : "Abrir capítulo|Open chapter|Abrir capítulo", 1 - s),
);
demo(
  "sound",
  "confirme a exportação com áudio opcional|confirm export with optional sound|confirma exportación con sonido opcional",
  (a, s) =>
    heading(
      s
        ? "✓ " +
            t("12 arquivos exportados|12 files exported|12 archivos exportados")
        : "Exportar|Export|Exportar",
    ) +
    btn(s ? reset : "Exportar|Export|Exportar", 1 - s) +
    (a
      ? '<label><input type="checkbox" class="enable-sound"> ' +
        t("Ativar som|Enable sound|Activar sonido") +
        "</label><label>" +
        t("Volume|Volume|Volumen") +
        '<input class="volume" type="range" min="0" max="100" value="25"></label>'
      : ""),
);
demo(
  "vfx",
  "confirme o encaixe de uma peça|confirm a piece snapping into place|confirma el encaje de una pieza",
  (a, s) =>
    '<div class="snap-grid"><div class="piece ' +
    (s ? "snapped" : "") +
    '">' +
    (s ? "✓" : "＋") +
    "</div></div>" +
    btn(s ? reset : "Encaixar|Snap into place|Encajar", 1 - s),
);
demo(
  "canvas-2d",
  "controle um campo de partículas|control a particle field|controla un campo de partículas",
  (a, s) =>
    '<canvas class="demo-canvas" aria-label="' +
    t("Campo de partículas|Particle field|Campo de partículas") +
    '"></canvas>' +
    choices(["24", "72", "144"], s) +
    badge(
      a
        ? "Canvas 2D · " + [24, 72, 144][s]
        : "24 · " + t("estático|static|estático"),
    ),
);
demo(
  "canvas-3d",
  "gire um objeto com profundidade real|rotate an object with real depth|gira un objeto con profundidad real",
  (a, s) =>
    (a
      ? '<canvas class="webgl" aria-label="' +
        t("Cubo 3D|3D cube|Cubo 3D") +
        '"></canvas>'
      : '<div class="flat-cube">◇</div>') +
    btn("Girar 30°|Rotate 30°|Girar 30°", (s + 1) % 12) +
    note(a ? "WebGL · GLSL" : "2D"),
);
demo(
  "bolder",
  "aumente a presença da chamada principal|strengthen the main call to action|refuerza la acción principal",
  (a, s) =>
    badge("STUDIO / OPEN DAYS") +
    heading("Crie em conjunto.|Build together.|Crea en equipo.") +
    note("18–20 JUN") +
    btn(s ? reset : "Reservar lugar|Reserve a place|Reservar plaza", 1 - s) +
    (s ? note("✓ " + t("Lugar reservado|Place reserved|Plaza reservada")) : ""),
);
demo(
  "quieter",
  "reduza competição em uma notificação|reduce competition in a notification|reduce competencia en una notificación",
  (a, s) =>
    '<div class="notification">' +
    heading(
      s ? "Entrada|Inbox|Bandeja" : "3 " + t("novidades|updates|novedades"),
    ) +
    note(
      a
        ? "Seu relatório está pronto.|Your report is ready.|Tu informe está listo."
        : "★ NEW! ★ NEW! ★ NEW!",
    ) +
    btn(s ? reset : "Dispensar|Dismiss|Descartar", 1 - s) +
    "</div>",
);
demo(
  "delight",
  "celebre uma conquista sem interromper|celebrate a milestone without interruption|celebra un logro sin interrumpir",
  (a, s) =>
    '<div class="achievement">' +
    (s ? "✦" : "○") +
    "</div>" +
    heading(s ? "1 / 1" : "0 / 1") +
    btn(s ? undo : "Concluir tarefa|Complete task|Completar tarea", 1 - s),
);
demo(
  "overdrive",
  "explore profundidade com controle direto|explore depth with direct control|explora profundidad con control directo",
  (a, s) =>
    '<div class="spatial"><div style="transform:rotateY(' +
    (a ? s * 20 : 0) +
    "deg) rotateX(" +
    (a ? 15 : 0) +
    'deg)">ATLAS<br>DESIGN<br>2027</div></div>' +
    choices(["0°", "20°", "40°"], s),
);
demo(
  "live",
  "selecione um elemento e edite seu texto|select an element and edit its text|selecciona un elemento y edita su texto",
  (a, s) =>
    '<div class="live-preview">' +
    heading(s ? "Atlas Studio" : "Sem título|Untitled|Sin título") +
    "</div>" +
    (a
      ? "<label>" +
        t("Título|Title|Título") +
        '<input class="live-input" value="' +
        t(s ? "Atlas Studio" : "Sem título|Untitled|Sin título") +
        '"></label>'
      : btn("Abrir arquivo|Open file|Abrir archivo", 1 - s)),
);

const aliases = {
  planejar: "shape",
  criar: "create",
  redesenhar: "redesign",
  variantes: "generate",
  criticar: "critique",
  auditar: "audit",
  refinar: "refine",
  tipografia: "typeset",
  cor: "colorize",
  assinatura: "signature",
  simplificar: "distill",
  texto: "clarify",
  localizar: "localize",
  adaptar: "adapt",
  finalizar: "polish",
  robustez: "harden",
  otimizar: "optimize",
  onboarding: "onboard",
  documentar: "document",
  tokens: "extract",
  sombras: "elevation",
  motion: "animate",
  som: "sound",
  revisao_anti_slop: "anti-slop",
};
demos.forEach((d) => (d.name = aliases[d.name] || d.name));
const select = $(".controls select");
const tabs = $("#tabs");
const surfaces = [$("#before article"), $("#after article")];
let current = 0;
let states = [0, 0];
let destroy = [];
let frame = 0;
let phase = 0;
let last = 0;
let soundEnabled = false;
let volume = 0.25;
let audio;
function feedback() {
  if (!soundEnabled) return;
  try {
    audio ||= new AudioContext();
    audio
      .resume()
      .then(() => {
        const oscillator = audio.createOscillator(),
          gain = audio.createGain();
        const now = audio.currentTime;
        oscillator.frequency.value = 660;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(volume * 0.15, now + 0.008);
        gain.gain.linearRampToValueAtTime(0, now + 0.16);
        oscillator.connect(gain).connect(audio.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.17);
      })
      .catch(() =>
        put(
          "#announcement",
          "Áudio indisponível|Audio unavailable|Audio no disponible",
        ),
      );
  } catch {
    put(
      "#announcement",
      "Áudio indisponível|Audio unavailable|Audio no disponible",
    );
  }
}
function release() {
  destroy.forEach((fn) => fn());
  destroy = [];
}
function render() {
  release();
  const item = demos[current];
  surfaces.forEach((surface, i) => {
    surface.dataset.demo = item.name;
    surface.innerHTML = item.render(!!i, states[i]);
    const sound = surface.querySelector(".enable-sound");
    if (sound) {
      sound.checked = soundEnabled;
      sound.onchange = () => (soundEnabled = sound.checked);
      const slider = surface.querySelector(".volume");
      slider.value = volume * 100;
      slider.oninput = () => (volume = +slider.value / 100);
    }
    const form = surface.querySelector("form");
    if (form)
      form.onsubmit = (e) => {
        e.preventDefault();
        const field = form.querySelector("input");
        const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value);
        form.querySelector("[role=status]").textContent = valid
          ? "✓ " + t("Enviado|Sent|Enviado")
          : t(
              i
                ? "Use um e-mail como ana@example.com.|Use an email such as ana@example.com.|Usa un correo como ana@example.com."
                : "Error",
            );
        if (i) {
          field.setAttribute("aria-invalid", String(!valid));
          if (!valid) field.focus();
        }
      };
    const input = surface.querySelector(".live-input");
    if (input)
      input.oninput = () =>
        (surface.querySelector("h3").textContent = input.value);
    const gl = surface.querySelector(".webgl");
    if (gl) destroy.push(renderCube(gl, (states[i] * Math.PI) / 6));
  });
  draw();
}
surfaces.forEach((surface, i) =>
  surface.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-value]");
    if (!button) return;
    const value = button.dataset.value;
    if (value === "download") {
      const tokens = {
        surface: states[i] ? "#102d30" : "#f8f9f3",
        action: states[i] ? "#c6fa74" : "#102d30",
        accent: "#c6fa74",
      };
      const payload =
        demos[current].name === "extract"
          ? JSON.stringify({ tokens }, null, 2)
          : surface.innerText;
      const url = URL.createObjectURL(
        new Blob([payload], { type: "text/plain" }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download =
        demos[current].name +
        (demos[current].name === "extract" ? ".json" : ".txt");
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
    const sound = surface.querySelector(".enable-sound");
    if (sound) {
      soundEnabled = sound.checked;
      volume = +surface.querySelector(".volume").value / 100;
    }
    states[i] = +value;
    const ordinal = [...surface.querySelectorAll("button")].indexOf(button);
    render();
    const buttons = surface.querySelectorAll("button");
    buttons[Math.min(ordinal, buttons.length - 1)]?.focus({
      preventScroll: true,
    });
    if (i && demos[current].name === "sound" && states[i]) feedback();
  }),
);
function show(index) {
  current = (index + demos.length) % demos.length;
  states = [0, 0];
  select.value = demos[current].name;
  for (const button of tabs.children)
    button.setAttribute(
      "aria-pressed",
      button.dataset.command === select.value,
    );
  const active = tabs.querySelector("[aria-pressed=true]");
  if (active) active.title = t(demos[current].goal);
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  url.searchParams.set("command", select.value);
  history.replaceState({}, "", url);
  $("#detail").textContent = t(demos[current].goal);
  $("#prompt").textContent =
    "$ux-studio " + demos[current].name + " " + t(demos[current].goal);
  render();
}
function filter() {
  const q = $("#search").value.toLocaleLowerCase();
  for (const button of tabs.children) {
    const d = demos.find((d) => d.name === button.dataset.command);
    button.hidden = !(d.name + " " + t(d.goal)).toLocaleLowerCase().includes(q);
  }
  $("#no-results").hidden = [...tabs.children].some((b) => !b.hidden);
}
demos.forEach((d, index) => {
  select.add(new Option(d.name, d.name));
  const button = document.createElement("button");
  button.dataset.command = d.name;
  button.textContent = d.name;
  button.title = t(d.goal);
  button.onclick = () => show(index);
  tabs.append(button);
});
$("#search").oninput = filter;
select.onchange = () => show(demos.findIndex((d) => d.name === select.value));
$("#prev").onclick = () => show(current - 1);
$("#next").onclick = () => show(current + 1);
$("#reset").onclick = () => {
  states = [0, 0];
  render();
};
put("#reset", reset);
put("#before-label", "Antes|Before|Antes");
put("#after-label", "Depois|After|Después");
put(
  "#hint",
  "Exemplos interativos com dados fictícios. Experimente os controles de cada versão.|Interactive examples with fictional data. Try the controls in each version.|Ejemplos interactivos con datos ficticios. Prueba los controles de cada versión.",
);
put(
  "#no-results",
  "Nenhum comando encontrado.|No commands found.|No se encontraron comandos.",
);
label("#search", "Buscar comandos|Search commands|Buscar comandos");
$("#search").placeholder = t(
  "Buscar comando ou tarefa…|Search command or task…|Buscar comando o tarea…",
);
const range = $("#balance");
label(
  "#balance",
  "Espaço entre as versões|Space between versions|Espacio entre versiones",
);
range.oninput = () =>
  $("#stage").style.setProperty("--balance", range.value + "%");
put(
  "#balance-label",
  "Ajustar comparação|Adjust comparison|Ajustar comparación",
);
const clone = "git clone https://github.com/iwerry/ux-studio.git\n";
$("#os").onchange = () =>
  ($("#shell").textContent =
    clone +
    ($("#os").selectedIndex
      ? "mkdir -p ~/.codex/skills\ncp -R ux-studio/ux-studio ~/.codex/skills/"
      : "New-Item -ItemType Directory -Force ~/.codex/skills | Out-Null\nCopy-Item ./ux-studio/ux-studio ~/.codex/skills -Recurse"));
$("#os").onchange();
document.querySelectorAll(".copy button").forEach((button) => {
  button.textContent = t("Copiar|Copy|Copiar");
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(
        button.previousElementSibling.textContent,
      );
      button.textContent = t("Copiado!|Copied!|¡Copiado!");
    } catch {
      window.getSelection().selectAllChildren(button.previousElementSibling);
      button.textContent = t(
        "Copie a seleção|Copy selection|Copia la selección",
      );
    }
    setTimeout(() => (button.textContent = t("Copiar|Copy|Copiar")), 2000);
  };
});
function paint(canvas, particles = false, count = 72, animated = true) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const ratio = Math.min(devicePixelRatio, 2);
  if (
    canvas.width !== Math.round(w * ratio) ||
    canvas.height !== Math.round(h * ratio)
  ) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.translate(w / 2, h / 2);
  ctx.strokeStyle = ctx.fillStyle = "#c6fa74";
  const time = animated ? phase : 0;
  if (particles) {
    for (let i = 0; i < count; i++) {
      const angle = i * 2.4 + time * 0.3,
        r = Math.sqrt(i / count);
      ctx.beginPath();
      ctx.arc(
        w * 0.47 * r * Math.cos(angle),
        h * 0.45 * r * Math.sin(angle),
        1 + (i % 3),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  } else {
    const size = Math.min(w / 1.55, h);
    ctx.scale(size, size);
    ctx.lineWidth = 1.3 / size;
    for (let i = 0; i < 54; i++) {
      const t = i / 53;
      ctx.save();
      ctx.translate((t - 0.5) * 0.81, 0.095 * Math.cos(t * 5 + time));
      ctx.rotate(-0.53 + t * 1.1 + 0.36 * Math.sin(time + t * 4));
      ctx.beginPath();
      ctx.roundRect(-0.245, -0.28, 0.49, 0.56, 0.115);
      ctx.stroke();
      ctx.restore();
    }
  }
}
function draw() {
  paint($("figure canvas"));
  surfaces.forEach((s, i) => {
    const c = s.querySelector(".demo-canvas");
    if (c) paint(c, true, i ? [24, 72, 144][states[i]] : 24, !!i);
  });
}
function tick(now) {
  if (now - last > 32) {
    phase += Math.min(now - last, 60) * 0.00055;
    last = now;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function playback() {
  cancelAnimationFrame(frame);
  $("#pause").textContent = t(
    paused
      ? "Animar|Animate|Animar"
      : "Pausar animação|Pause animation|Pausar animación",
  );
  if (!paused && !document.hidden) frame = requestAnimationFrame(tick);
  draw();
}
$("#pause").onclick = () => {
  paused = !paused;
  playback();
};
reduced.onchange = () => {
  paused = reduced.matches;
  playback();
};
document.addEventListener("visibilitychange", playback);
window.addEventListener("resize", draw);
const desired = aliases[params.get("command")] || params.get("command");
show(
  Math.max(
    0,
    demos.findIndex((d) => d.name === desired),
  ),
);
playback();


// Interactive Studio Console & UX Score Game
(() => {
  const consoleEl = document.getElementById("console");
  if (!consoleEl) return;

  const scoreEl = document.getElementById("ux-score");
  const barH = document.getElementById("bar-h");
  const barC = document.getElementById("bar-c");
  const barL = document.getElementById("bar-l");
  const barR = document.getElementById("bar-r");
  const cmdSelect = document.querySelector("#lab select");
  const pads = Array.from(consoleEl.querySelectorAll(".pad"));
  const faders = Array.from(consoleEl.querySelectorAll(".fader input[type='range']"));

  const activated = new Set(["typeset"]);

  function updateScore() {
    const faderAvg =
      faders.reduce((sum, input) => sum + Number(input.value), 0) /
      Math.max(1, faders.length);
    const padBonus = Math.min(35, activated.size * 5);
    const total = Math.min(100, Math.round(35 + faderAvg * 0.35 + padBonus));

    if (scoreEl) scoreEl.textContent = String(total);
    if (barH) barH.textContent = `${Math.min(100, Math.round(38 + total * 0.62))}%`;
    if (barC) barC.textContent = `${Math.min(100, Math.round(42 + total * 0.58))}%`;
    if (barL) barL.textContent = `${Math.min(100, Math.round(35 + total * 0.65))}%`;
    if (barR) barR.textContent = `${Math.min(100, Math.round(40 + total * 0.6))}%`;
  }

  function selectCommand(cmd) {
    if (!cmdSelect || !cmd) return;
    const option = Array.from(cmdSelect.options).find(
      (opt) => opt.value.toLowerCase() === cmd.toLowerCase()
    );
    if (option) {
      cmdSelect.value = option.value;
      cmdSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  pads.forEach((pad) => {
    pad.addEventListener("click", () => {
      pads.forEach((p) => {
        p.classList.remove("active");
        const led = p.querySelector(".led");
        if (led) led.classList.remove("on");
      });
      pad.classList.add("active");
      const led = pad.querySelector(".led");
      if (led) led.classList.add("on");
      const cmd = pad.dataset.cmd;
      if (cmd) {
        activated.add(cmd);
        selectCommand(cmd);
      }
      updateScore();
    });
  });

  faders.forEach((input) => {
    input.addEventListener("input", () => {
      const led = input.parentElement?.querySelector(".led");
      if (led) led.classList.toggle("on", Number(input.value) >= 50);
      const cmd = input.dataset.cmd;
      if (cmd && Number(input.value) >= 50) {
        activated.add(cmd);
        selectCommand(cmd);
      }
      updateScore();
    });
  });

  updateScore();

  const autoTuneBtn = document.getElementById("auto-tune");
  const resetConsoleBtn = document.getElementById("console-reset");
  if (autoTuneBtn) {
    autoTuneBtn.addEventListener("click", () => {
      faders.forEach((input) => {
        input.value = "90";
        const led = input.parentElement?.querySelector(".led");
        if (led) led.classList.add("on");
        if (input.dataset.cmd) activated.add(input.dataset.cmd);
      });
      pads.slice(0, 4).forEach((p) => {
        p.classList.add("active");
        const led = p.querySelector(".led");
        if (led) led.classList.add("on");
        if (p.dataset.cmd) activated.add(p.dataset.cmd);
      });
      selectCommand("polish");
      updateScore();
      autoTuneBtn.textContent = "✓ 0 Slop · Ship-Ready";
    });
  }
  if (resetConsoleBtn) {
    resetConsoleBtn.addEventListener("click", () => {
      activated.clear();
      activated.add("typeset");
      faders.forEach((input) => {
        const isTypeset = input.dataset.cmd === "typeset";
        input.value = isTypeset ? "75" : "25";
        const led = input.parentElement?.querySelector(".led");
        if (led) led.classList.toggle("on", isTypeset);
      });
      pads.forEach((p) => {
        p.classList.remove("active");
        const led = p.querySelector(".led");
        if (led) led.classList.remove("on");
      });
      if (autoTuneBtn) autoTuneBtn.textContent = "⚡ Fix Slop";
      updateScore();
    });
  }
})();


// Creative Tech: Scroll Progress, Reveal & 3D Perspective Tilt
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  const updateProgress = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    bar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  if (reduced) return;

  const sections = document.querySelectorAll("main > section");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    sections.forEach((sec) => {
      sec.classList.add("reveal-ready");
      io.observe(sec);
    });
  }

  document.querySelectorAll("#console, .product-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1200px) rotateX(${(-y * 2.2).toFixed(2)}deg) rotateY(${(x * 2.2).toFixed(2)}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
})();


// Interactive Hero Before/After Split-Slider
(() => {
  const slider = document.getElementById("hero-slider");
  const after = document.getElementById("hc-after");
  const divider = document.getElementById("hc-divider");
  const titleEl = document.getElementById("hc-after-title");
  const copyEl = document.getElementById("hc-after-copy");
  const pills = document.querySelectorAll(".hero-pills .pill");

  if (!slider || !after || !divider) return;

  const updateSplit = (val) => {
    after.style.clipPath = `inset(0 0 0 ${val}%)`;
    divider.style.left = `${val}%`;
  };

  slider.addEventListener("input", () => updateSplit(slider.value));
  updateSplit(slider.value);

  const statusEl = document.getElementById("hc-status");
  const barEl = document.getElementById("hc-after-bar");

  const presets = {
    polish: {
      title: "Ship interfaces users finish in one pass.",
      copy: "Tactile depth, verified contrast, and stack-native code.",
      status: "WCAG AA · 60fps",
      bar: "96%",
      split: "52"
    },
    distill: {
      title: "One clear metric. Zero card clutter.",
      copy: "Stripped 4 redundant wrappers; signal clarity up +48%.",
      status: "Signal +48%",
      bar: "99%",
      split: "30"
    },
    clarify: {
      title: "Confirm launch readiness by Friday.",
      copy: "Direct action label, clear owner, zero ambiguity.",
      status: "0 Ambiguity",
      bar: "94%",
      split: "68"
    }
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => {
        p.classList.remove("active");
        const led = p.querySelector(".led");
        if (led) led.classList.remove("on");
      });
      pill.classList.add("active");
      const led = pill.querySelector(".led");
      if (led) led.classList.add("on");
      const data = presets[pill.dataset.preset];
      if (data && titleEl && copyEl) {
        titleEl.textContent = data.title;
        copyEl.textContent = data.copy;
        if (statusEl) statusEl.innerHTML = `<i class="led on"></i> ${data.status}`;
        if (barEl) barEl.style.width = data.bar;
        slider.value = data.split;
        updateSplit(data.split);
      }
    });
  });
})();


// Dynamic Canvas 2D Ambient Particle-Wave Background
(() => {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const pointer = { x: w * 0.5, y: h * 0.35 };

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });
  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });

  const nodes = Array.from({ length: 42 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: 1.2 + Math.random() * 1.8
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      const dxp = pointer.x - a.x;
      const dyp = pointer.y - a.y;
      const distP = Math.hypot(dxp, dyp);
      if (distP < 180) {
        a.x -= dxp * 0.002;
        a.y -= dyp * 0.002;
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(45, 212, 191, 0.45)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 135) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(45, 212, 191, ${(1 - d / 135) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();


// Live Fader Effects: Prove typeset, layout, colorize, animate, delight, distill, clarify, adapt in real time
(() => {
  const faders = document.querySelectorAll("#console .fader input[type='range']");
  if (!faders.length) return;

  const applyFader = (cmd, val) => {
    const ratio = Number(val) / 100;
    const root = document.documentElement;
    if (cmd === "colorize") {
      root.style.setProperty("--ux-glow", (0.25 + ratio * 0.75).toFixed(2));
      const bg = document.getElementById("bg-canvas");
      if (bg) bg.style.opacity = (0.35 + ratio * 0.65).toFixed(2);
    } else if (cmd === "layout") {
      const consoleEl = document.getElementById("console");
      if (consoleEl) consoleEl.style.padding = `${(1.4 + ratio * 1.1).toFixed(2)}rem`;
    } else if (cmd === "typeset") {
      const h2 = document.querySelector("#console h2");
      if (h2) h2.style.letterSpacing = `${(-0.03 + (1 - ratio) * 0.04).toFixed(3)}em`;
    } else if (cmd === "delight") {
      document.querySelectorAll("#console .pad").forEach((p) => {
        p.style.borderRadius = `${Math.round(6 + ratio * 10)}px`;
      });
    }
  };

  faders.forEach((input) => {
    applyFader(input.dataset.cmd, input.value);
    input.addEventListener("input", () => applyFader(input.dataset.cmd, input.value));
  });
})();


// Clone Method Switcher (HTTPS / SSH / GitHub CLI)
(() => {
  const methodEl = document.getElementById("install-method");
  const shellEl = document.getElementById("shell");
  if (!methodEl || !shellEl) return;

  const cloneCmds = {
    https: "git clone https://github.com/iwerry/ux-studio.git",
    ssh: "git clone git@github.com:iwerry/ux-studio.git",
    gh: "gh repo clone iwerry/ux-studio"
  };

  const syncClone = () => {
    const cmd = cloneCmds[methodEl.value] || cloneCmds.https;
    const lines = shellEl.textContent.split("\n");
    if (lines.length > 0) {
      lines[0] = cmd;
      shellEl.textContent = lines.join("\n");
    }
  };

  methodEl.addEventListener("change", syncClone);
  const osEl = document.getElementById("os");
  if (osEl) osEl.addEventListener("change", () => setTimeout(syncClone, 0));
})();
