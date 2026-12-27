# Canvas 2D · animação procedural e partículas

Use o [guia de movimento](motion.md) para interação e redução de movimento. Em HTML simples, use o contexto 2D nativo. Em outras plataformas, adapte a simulação e o ciclo de desenho ao renderer disponível.

1. Reserve a área antes de carregar. Mantenha controles e conteúdo essenciais na camada semântica. Para decoração, ignore eventos de ponteiro e oculte apenas a decoração da árvore acessível. Em gráficos, forneça resumo e dados navegáveis.
2. Separe tamanho lógico e buffer. Observe o contêiner, dimensione o buffer pela densidade efetiva limitada pelo orçamento de pixels e reaplique a transformação absoluta após resize. Converta ponteiros pelo retângulo exibido. Redesenhe ao mudar tamanho ou densidade.
3. Use um relógio monotônico e diferença de tempo em segundos. Limite saltos após suspensão. Para física reproduzível, use passo fixo com limite de subpassos e semente estável. Pause fora da tela ou em aba oculta, reinicie o relógio ao voltar e cancele callbacks e observadores ao desmontar.

## Receitas

- **Emissão** — acumule taxa × tempo, emita a parte inteira e guarde a fração. Recicle partículas com posição, velocidade, idade e vida útil. Limite o total vivo. Para uma rajada, emita uma vez no evento confirmado e pare ao expirar a última partícula.
- **Campo procedural** — amostre uma função suave da posição e do tempo. Integre aceleração e velocidade com arrasto exponencial. Use a mesma semente ao comparar duas versões. Para loop contínuo, derive a fase de um período comum e confira a emenda.
- **Projeção** — com câmera na origem olhando para +Z e eixo Y para baixo, transforme para coordenadas da câmera. Descarte pontos antes do plano próximo positivo. Use escala focal/z e some ao centro as coordenadas x e y multiplicadas pela escala. Ordene sprites do fundo para frente. Para superfícies que se cruzam, use [3D](canvas-3d.md).

Pré-renderize sprites repetidos, agrupe desenhos de mesmo estilo e evite alocar no ciclo quente. Meça tempo por quadro e custo de interação no alvo. Reduza primeiro efeitos secundários e densidade. Teste resize, pausa, retomada, desmontagem e versão estática com a mesma informação.
