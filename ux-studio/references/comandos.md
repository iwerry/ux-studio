# Comandos do UX Studio

Com uma chamada sem pedido, mostre as famílias com os comandos principais e um exemplo. Encaminhe ações específicas ao comando correspondente, usando o alvo e o verbo para definir o resultado. Um pedido em linguagem natural usa o mesmo fluxo.

| Família | Atalhos | Resultado esperado |
|---|---|---|
| Ciclo completo | `init` | [Conduza o site da análise à entrega](init.md), retomando o projeto existente quando houver. |
| Criar | `planejar` (`shape`), `criar`, `redesenhar`, `variantes` | Planejar, implementar ou explorar conforme o verbo. Para variantes, apresente estruturas com diferenças relevantes para a tarefa. |
| Avaliar | `criticar` (`critique`), `auditar` (`audit`), `anti-slop` (`revisao_anti_slop`) | Respectivamente, crítica de UX, checagens técnicas e revisão de conteúdo, composição e comportamento. Para `anti-slop`, leia a [referência](revisao-anti-slop.md); edite quando o pedido assim indicar. |
| Refinar | `refinar`, `tipografia` (`typeset`), `layout`, `cor` (`colorize`), `assinatura` (`signature`) | Trabalhe hierarquia, composição, cor ou um gesto visual reconhecível. Use a referência de Interface. |
| Simplificar | `simplificar` (`distill`), `texto` (`clarify`), `localizar` (`localize`), `adaptar` (`adapt`) | Reduza custo da tarefa, clarifique o conteúdo ou adapte idioma e superfície. Use Produto e UX, Conteúdo ou Interface conforme o alvo. |
| Preparar entrega | `finalizar` (`polish`), `robustez` (`harden`), `otimizar` (`optimize`), `onboarding` (`onboard`) | Corrija acabamento, recuperação, custo medido ou primeiro uso. Use Verificação e a referência específica da mudança. |
| Sistema | `handoff`, `documentar`, `tokens` (`extract`) | Capture decisões, estados e evidência. Extraia papéis semânticos e componentes já observáveis no projeto quando esse for o pedido. |
| Tecnologia criativa | `motion` (`animate`), `canvas-2d`, `canvas-3d`, `vfx` | Identifique a função da animação e use [Motion](motion.md) para escolher a técnica. Atalhos Canvas abrem o pacote correspondente. |
| Feedback | `som` (`sfx`), `sombras` (`elevation`) | Ajuste sinais acústicos ou profundidade com [Motion e feedback](motion.md). |

- `$ux-studio auditar checkout` inspeciona a tarefa e reporta evidência.
- `$ux-studio tipografia página de ajuda` melhora a leitura na página existente.
- `$ux-studio motion partículas em Canvas 2D para a capa` carrega o pacote 2D.
- `$ux-studio handoff do fluxo de devolução` documenta comportamento e critérios de aceite.

A comparação entre original e revisão pode ser feita com capturas ou amostras equivalentes quando ajudar a decidir. Use o mesmo estado, conteúdo e viewport para destacar a mudança.
