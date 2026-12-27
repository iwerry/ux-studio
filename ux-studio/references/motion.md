# Movimento, profundidade e som

Para cada efeito, identifique gatilho, significado, estado final, interrupção e alternativa acessível. Acompanhe a frequência de uso. Uma celebração adequada ao primeiro projeto publicado pode atrapalhar quem edita dezenas de itens por hora.

## Escolha de técnica

- Transição de controle ou painel → recursos nativos da plataforma ou CSS. Comece com 100–160 ms para resposta local e 180–280 ms para mudança de camada. Ajuste pelo percurso e pelo sistema do produto. Dê resposta imediata ao toque, desacelere ao chegar e permita reversão a partir da posição atual.
- Partículas, ilustração procedural e perspectiva simples → [Canvas 2D](canvas-2d.md). Oclusão, materiais, câmera ou shaders → [Canvas 3D](canvas-3d.md).
- Em arraste, mantenha contato com o ponteiro. Ao soltar, comunique destino ou retorno. Dê alternativa por teclado e por ação simples. Em tarefas assíncronas, mostre sucesso após confirmação. Desacople a lógica da conclusão da animação.
- Com movimento reduzido, remova paralaxe, deslocamentos amplos e loops decorativos. Preserve a mudança de estado por texto, contraste ou troca direta. Permita pausar movimento prolongado. Teste interrupção, cliques rápidos, retorno e mudança de preferência durante o uso.

## Sombras e luz

Mapeie planos reais para os tokens existentes. Uma linha em repouso pode ganhar sombra curta de contato ao ser arrastada, mais uma penumbra difusa ao subir. Ao soltar, devolva a elevação original. Mantenha direção de luz coerente. Para popovers, confira bordas recortadas e sobreposição ao rolar. Em tema escuro use diferença de superfície e contorno quando a sombra perder legibilidade. Mantenha foco visível independente da elevação.

## Efeitos sonoros

Escolha eventos em que ouvir ajuda, como o término de uma operação fora do campo visual. Em tarefas silenciosas e frequentes, prefira feedback visual discreto. Para sons opcionais, ofereça ativação pelo usuário, controle de volume e silêncio persistente. Respeite preferências da plataforma. Na web, inicialize áudio após interação e trate reprodução bloqueada.

Use assets autorizados ou crie um efeito original com ferramenta disponível. Especifique fonte, textura, ataque, duração e cauda. Exemplo para concluir exportação em lote: toque curto de madeira suave, próximo e seco, com cauda de 150 ms. Agrupe eventos simultâneos, limite repetição e descarte sons atrasados. Sincronize com o resultado real e mantenha confirmação visual acessível. Confira com fones, volume baixo, som desligado e várias ações seguidas. Informe quando faltar teste auditivo.
