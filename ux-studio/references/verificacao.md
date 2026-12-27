# Crítica e auditoria

Em crítica, reconstrua a intenção de quem usa. Localize a primeira decisão difícil, o sinal que falta e o custo de errar. Explique a alternativa e o custo que ela traz. Identifique hipóteses de usabilidade que exigem pesquisa.

Em auditoria, registre ambiente, versão ou alvo e condições reproduzíveis. Priorize bloqueio da tarefa e perda de dados, depois dificuldades com saída alternativa, depois acabamento. Para cada problema, una localização, evidência, impacto, correção e critério de reteste. Uma captura sustenta análise visual. Código sustenta achados estáticos. A interação requer execução.

## Escolha verificações pelo risco

- Percorra entrada, sucesso, erro e retomada. Confira voltar, recarregar, ação repetida e operações pendentes. Em ambiente real, use simulação ou dados de teste para ações com efeitos externos.
- Na web, verifique teclado, foco visível e restaurado, ordem de leitura, nomes acessíveis, mensagens de estado e alternativa a arrastar. Use WCAG 2.2 AA como referência quando aplicável. Verifique contraste de texto comum 4,5:1, texto grande 3:1 e elementos gráficos essenciais 3:1, considerando as exceções do critério. Teste ampliação e refluxo em largura equivalente a 320 CSS px nas superfícies pertinentes.
- Compare conteúdo curto, longo e vazio, viewport estreito e largo, temas e toque. Procure cortes, rolagem involuntária e ações encobertas. Em apps nativos e arquivos, siga [Entrega](entrega.md).
- Para desempenho, reproduza a mesma interação antes e depois nas mesmas condições. Colete tempos, quadros lentos ou memória conforme o sintoma. Verifique recursos, erros de execução e estabilidade após repetir a tarefa.

Corrija quando solicitado e repita o cenário que falhou. Informe lacunas de teste. Ao planejar pesquisa, dê à pessoa uma tarefa sem revelar o caminho, observe conclusão sem ajuda, tempo e erros e separe observação de interpretação.
