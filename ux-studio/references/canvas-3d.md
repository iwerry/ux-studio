# Canvas 3D · WebGL, GLSL, Three.js e VFX

Use [Motion](motion.md) para feedback e preferências. Escolha a biblioteca já disponível ou uma implementação adequada ao alvo. Confirme versão e extensões antes de usar APIs. Planeje uma imagem ou vista estática e controles semânticos que preservem a tarefa durante carregamento, falha de GPU ou perda de contexto.

## Cena e interação

Enquadre o objeto a partir dos limites do modelo, com margem para controles e formatos estreitos. Ajuste aspecto e matriz de projeção no resize. Aproxime os planos de corte do volume necessário para preservar precisão. Defina escala, origem e eixo vertical coerentes. Use iluminação que revele forma, material e contato com o piso. Verifique espaço de cor de texturas e conversão de saída.

Em um configurador, vincule controles acessíveis e seleção por raycasting ao mesmo estado. Converta o ponteiro relativo ao canvas para coordenadas normalizadas entre −1 e 1, invertendo Y na web. Diferencie toque de arraste. Permita restaurar a câmera e selecionar sem girar. Com movimento reduzido, mantenha enquadramentos fixos e controle manual.

## Shaders e efeitos

- No WebGL, confira compilação e linkedição, registre logs úteis e valide atributos e uniforms. Em GLSL, mantenha espaços de coordenadas explícitos. Para uma onda radial, corrija o aspecto das UVs centralizadas, calcule distância à frente de onda, suavize a faixa com smoothstep e atenue até desaparecer. Atualize tempo e resolução efetiva sem recompilar por quadro.
- Em Three.js, compartilhe materiais e geometrias, use instâncias para objetos repetidos e buffers para partículas. Teste ordenação e escrita de profundidade em transparências. Para bloom, isole destaques e compare legibilidade com o passe desligado. Evite aplicar pós-processamento ao texto da interface.
- Meça custo de preenchimento reduzindo resolução temporariamente. Compare chamadas de desenho, sombras, texturas e pós-processamento. Em cena parada, renderize por demanda. Em animação, use um único ciclo que respeite visibilidade e pausa.

Teste falha de asset, indisponibilidade de WebGL, restauração de contexto, navegação repetida e mudança de orientação. Reconstrua recursos perdidos quando aplicável. Ao sair, remova controles, eventos e ciclos. Libere buffers, geometrias, materiais, texturas e alvos pertencentes à cena quando o último consumidor terminar. Confira estabilização de memória após remontagens.
