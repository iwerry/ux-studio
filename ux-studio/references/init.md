# init · ciclo de criação e atualização

Use o pedido como escopo. Ao receber apenas `$ux-studio init`, procure o site no projeto aberto e o objetivo na conversa. Com vários alvos plausíveis ou sem objetivo identificável, peça a decisão faltante. Em projeto vazio com briefing suficiente, comece pelo conteúdo e escolha a stack mais simples compatível.

Percorra as camadas até a entrega. Execute cada mudança autorizada e valide seu efeito antes de seguir. Reaproveite o trabalho já correto. Mostre progresso curto nos marcos relevantes. Ajuste a profundidade ao tamanho do pedido.

1. **Diagnóstico.** Leia instruções, estado Git e scripts. Descubra como rodar o projeto e abra a versão atual se existir. Registre a linha de base em telas ampla e estreita, caminhos que funcionam, pendências e edições locais a preservar.
2. **Tarefa.** Use [Produto e UX](produto-ux.md). Defina quem chega, o que faz, a condição observável de sucesso e os fluxos em risco. Em atualização, delimite a mudança e mantenha URLs, dados e contratos compatíveis.
3. **Estrutura e conteúdo.** Ordene navegação e ações. Revise [texto](conteudo.md), estados e recuperação. Escolha uma direção de [interface](interface.md) coerente com a marca, com hierarquia, tokens e componentes responsivos.
4. **Implementação.** Complete o caminho principal de ponta a ponta e depois os estados alternativos. Ligue controles e destinos reais. Avalie [motion e feedback](motion.md) quando ajudam a tarefa. Respeite silêncio, redução de movimento e custo de renderização.
5. **Revisão.** Aplique [anti-slop](revisao-anti-slop.md) e [verificação](verificacao.md). Execute build e testes pertinentes. Inspecione o site renderizado em desktop e celular, teclado, falhas de rede relevantes e console. Corrija problemas introduzidos e repita os cenários afetados.
6. **Entrega.** Compare com os critérios iniciais e revise o diff. Entregue o site executável e um resumo das mudanças, testes e lacunas. Publique somente quando autorizado e confira a URL se publicar. Use [handoff](entrega.md) se solicitado.

Em retomada, releia o estado real e prossiga pela primeira lacuna. Evite reinstalar dependências, regenerar arquivos ou redesenhar partes já aprovadas sem necessidade. Se houver bloqueio, conclua o trabalho independente e registre o ponto exato de retomada.
