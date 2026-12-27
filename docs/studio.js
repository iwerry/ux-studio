const $ = selector => document.querySelector(selector)
const examples = `init|atualizar a agenda da clínica|Agenda|Bem-vindo|Conheça todas as nossas soluções.|Saiba mais|Agende uma consulta|Escolha a especialidade e veja os horários disponíveis.|Ver horários|O ciclo começa pelo objetivo da visita e termina testando a reserva, inclusive quando o horário fica indisponível.
planejar|mapear a escolha do horário|Consulta|Cadastro completo|Preencha seus dados antes de consultar a agenda.|Cadastrar|Primeiro, escolha o horário|Terça, 14h ou 16h. A seguir, informe seus dados.|Escolher 14h|A disponibilidade aparece antes de pedir dados pessoais.
criar|montar uma página de reservas|Reservas|Agenda em construção|Envie um e-mail para consultar vagas.|Contato|Sala 04 · sexta-feira|Das 10h às 11h · até seis pessoas|Reservar sala|A página reúne horário, capacidade e ação na mesma decisão.
redesenhar|manter os filtros da agenda|Agenda|Todas as equipes|Segunda-feira · 46 compromissos|Filtrar outra vez|Equipe de produto|Segunda-feira · 4 compromissos · filtro mantido|Próxima semana|O filtro acompanha a troca de semana.
variantes|comparar formas de escolher salas|Espaços|Por sala|A · 09h, 15h / B · 10h, 15h|Escolher sala|Por horário|15h · Salas A e B disponíveis|Escolher às 15h|Compare a busca por sala com a busca por horário. A escolha depende da prioridade da equipe.
criticar|revisar a renovação|Assinatura|Tudo pronto!|Seu plano está quase ativo.|Continuar|Renovação mensal|R$ 29 por mês com renovação automática.|Assinar por R$ 29|A crítica identifica uma decisão financeira escondida em um botão genérico.
auditar|verificar navegação pelo teclado|Cadastro|E-mail inválido|Erro indicado apenas pela borda.|Enviar|Corrija o e-mail|O foco volta ao campo com o erro associado.|Revisar e-mail|A correção ilustrada exige teste de foco e anúncio com leitor de tela no produto real.|signal
anti-slop|revisar a oferta do catálogo|Acervo|Explore o extraordinário|Desbloqueie um universo de possibilidades.|Descobrir|Discos brasileiros|Busque por artista, selo ou ano de lançamento.|Explorar discos|O texto passa a dizer o que existe no acervo e como encontrar um disco.|cover
refinar|destacar o preço total|Pedido|Seu carrinho|2 itens, subtotal R$ 70, frete R$ 10.|Avançar|Total de R$ 80|2 itens · R$ 70 + R$ 10 de entrega|Revisar pedido|O valor final ganha prioridade e os componentes continuam visíveis.
tipografia|dar ritmo à leitura|Revista|O desenho da cidade|Edição de julho. Um passeio pela arquitetura local.|Ler|O desenho da cidade|Edição de julho · Um passeio pela arquitetura local.|Ler reportagem|Um título editorial contrasta com o texto de apoio e separa os níveis de leitura.|type
layout|reorganizar a ficha de entrega|Envio|Pedido 542 · Centro|Dia 12, Rua Azul 40, 14h às 18h, Centro.|Mais|Dia 12 · 14h às 18h|Rua Azul, 40 · Centro · Pedido 542|Acompanhar entrega|Data e horário ficam juntos para facilitar a consulta.
cor|distinguir o alerta de estoque|Estoque|Produto 031|Disponível: 2. Mínimo: 8.|Abrir|Estoque baixo|2 unidades restantes · mínimo de 8|Repor produto|A cor recebe um rótulo explícito que também funciona em escala de cinza.|signal
assinatura|dar identidade ao acervo|Catálogo|Nova edição|Gravações ao vivo em Recife.|Detalhes|LP 074 — Recife|Gravações ao vivo · Série Nordeste|Próximo disco|A faixa de cor e o código de catálogo orientam a navegação entre discos.|cover
simplificar|reduzir etapas de devolução|Devolução|Informe seus dados|Digite e-mail, número do pedido e data da compra.|Enviar|Pedido 284|Selecione o item que deseja devolver.|Escolher item|Dentro do pedido autenticado, os dados conhecidos deixam de ser solicitados.
texto|explicar o limite de anexo|Anexo|Falha 413|Erro ao executar a operação.|OK|Arquivo acima de 5 MB|Escolha um arquivo menor e envie novamente.|Trocar arquivo|A mensagem explica o limite e oferece uma saída.
localizar|adaptar a fatura para PT-BR|Fatura|Due 12/31/2026|Amount: BRL 1,249.90|Pay|Vence em 31/12/2026|Valor de R$ 1.249,90|Pagar fatura|Data, separadores e ação seguem o idioma do público sem alterar o valor.
adaptar|compactar a navegação no celular|Pedidos|Filtros e classificação|De, até, tipo, situação, ordem e responsável.|Pesquisar|Pedidos recentes|Em trânsito · últimos 7 dias|Editar filtros|Em uma tela estreita, o resumo mantém os filtros aplicados visíveis.
finalizar|revisar a publicação|Editor|Post pronto|Titulo sem nome - draft|Submit|Rascunho salvo|Adicione um título antes de publicar.|Editar título|A revisão encontra estado incorreto, idioma misturado e ação prematura.
robustez|tratar queda de rede após pagar|Checkout|Pagamento recusado|Falha na conexão.|Pagar novamente|Aguardando confirmação|A conexão caiu após o envio. Consulte o estado da compra.|Verificar pagamento|Resultado desconhecido pede consulta antes de permitir outra tentativa.
otimizar|reduzir saltos na galeria|Galeria|Carregando imagens|A lista muda de posição a cada foto.|Aguardar|Galeria de capas|Espaço reservado para cada capa enquanto carrega.|Explorar|Reserve a proporção das imagens e confirme a estabilidade medindo a página real.
onboarding|ajudar na primeira venda|Minha loja|Nenhum resultado|Não há dados para mostrar.|Fechar|Cadastre seu primeiro item|Comece pelo nome, preço e foto do produto.|Adicionar produto|O estado vazio apresenta uma primeira tarefa possível.
documentar|registrar os estados da busca|Componentes|Busca|Campo com lupa.|Ver fonte|Busca · sem resultados|Mantenha o termo e ofereça limpar os filtros.|Ver estados|O registro explica o comportamento esperado em um estado específico.
tokens|extrair as cores de ação|Sistema|#102D30|Cores repetidas em botões e links.|Inspecionar|ação.primária|#102D30 · fundo de botão principal|Ver usos|O token relaciona a cor ao papel do componente.|night
handoff|especificar a recuperação da busca|QA|Testar filtros|Verificar se funciona.|Concluir|Busca sem resultados|Ao limpar os filtros, mantenha o termo e atualize a lista.|Testar recuperação|A equipe recebe uma condição inicial e um resultado observável.
sombras|separar o menu da superfície|Editor|Menu de camadas|Camada de texto selecionada.|Mover acima|Menu de camadas|Camada de texto selecionada.|Mover acima|A sombra curta marca contato e a sombra difusa sugere distância da superfície.|lift
motion|animar a chegada do detalhe|Biblioteca|Detalhe aberto|A ação surge de imediato.|Ler trecho|Detalhe aberto|A ação acompanha a entrada do painel.|Ler trecho|Selecione o comando novamente para repetir a entrada. Com movimento reduzido a ação aparece diretamente.|move
som|confirmar uma exportação em lote|Exportação|Processo encerrado|12 arquivos exportados.|Abrir pasta|12 arquivos exportados|Confirmação visual com um toque opcional.|Abrir pasta|Use o controle abaixo para experimentar o som. A confirmação continua disponível em silêncio.
vfx|sinalizar o encaixe da peça|Editor|Posição alterada|Peça na grade.|Continuar|Peça encaixada|Posição alinhada à grade.|Continuar|Um pulso destaca a confirmação. Selecione vfx novamente para repetir.|flash
canvas-2d|animar partículas na capa|Festival|Órbita|Mostra de ciência e arte.|Programa|Órbita|Mostra de ciência e arte.|Programa|Um campo de partículas se move atrás do título. Use a pausa no topo para congelar a cena.|scene
canvas-3d|projetar uma forma em perspectiva|Exposição|Geometria|Estudos de volume e movimento.|Visitar|Geometria|Estudos de volume e movimento.|Visitar|A projeção de anéis em perspectiva demonstra profundidade com Canvas 2D. O guia também cobre WebGL e Three.js.|scene`.split('\n').map(row => row.split('|'))

const range = $('#stage input')
const select = $('.controls select')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let paused = reduced.matches
let current = 0
let scene
function split(value) {
  range.value = value
  $('.tag').hidden = +range.value < 15
  $('.right').hidden = +range.value > 85
  $('#stage').style.setProperty('--split', range.value + '%')
  range.setAttribute('aria-valuetext', range.value + '% antes, ' + (100-range.value) + '% depois')
}
function show(index) {
  current = (index + examples.length) % examples.length
  const [name, target, category, oldTitle, oldText, oldAction, title, text, action, detail, style=''] = examples[current]
  select.selectedIndex = current
  const tab = $('#tabs').children[current]
  for (const button of $('#tabs').children) button.setAttribute('aria-pressed',button === tab)
  $('#tabs').scrollLeft = tab.offsetLeft - $('#tabs').offsetLeft - 32
  $('#before').innerHTML = `<article><small>${category}</small><strong>${oldTitle}</strong><span>${oldText}</span><em>${oldAction}</em></article>`
  $('#after').innerHTML = `<article class="${style}">${style==='scene'?'<canvas aria-hidden="true"></canvas>':''}<small>${category}</small><strong>${title}</strong><span>${text}</span><em>${action}</em></article>`
  $('#detail').textContent = detail
  $('#prompt').textContent = '$ux-studio ' + name + ' ' + target
  $('#audio').hidden = name !== 'som'
  scene = $('.scene canvas')
  split(innerWidth <= 760 ? 0 : 50)
  draw()
}
examples.forEach(([name], index) => {
  select.add(new Option(name))
  const button = document.createElement('button')
  button.textContent = name
  button.onclick = () => show(index)
  $('#tabs').append(button)
})
select.onchange = () => show(select.selectedIndex)
$('#prev').onclick = () => show(current-1)
$('#next').onclick = () => show(current+1)
range.oninput = () => split(range.value)
document.querySelectorAll('[data-position]').forEach(button => button.onclick = () => split(button.dataset.position))
let audio
$('#audio button').onclick = async () => {
  try {
    audio ||= new AudioContext()
    await audio.resume()
    const tone = audio.createOscillator()
    const level = audio.createGain()
    const start = audio.currentTime
    tone.frequency.value = 660
    level.gain.value = 0
    level.gain.linearRampToValueAtTime($('#audio input').value * .0015,start+.008)
    level.gain.linearRampToValueAtTime(0,start+.18)
    tone.connect(level).connect(audio.destination)
    tone.start()
    tone.stop(start+.19)
  } catch { $('#audio button').textContent = 'Áudio indisponível' }
}
const clone = 'git clone https://github.com/iwerry/ux-studio.git\n'
$('#os').onchange = () => {
  $('#shell').textContent = clone + ($('#os').selectedIndex ?
    'mkdir -p ~/.codex/skills\ncp -R ux-studio/ux-studio ~/.codex/skills/' :
    'New-Item -ItemType Directory -Force ~/.codex/skills | Out-Null\nCopy-Item ./ux-studio/ux-studio ~/.codex/skills -Recurse')
}
$('#os').onchange()
document.querySelectorAll('.copy button').forEach(button => {
  button.onclick = async () => {
    const code = button.previousElementSibling
    try {
      await navigator.clipboard.writeText(code.textContent)
      button.textContent = 'Copiado!'
    } catch {
      window.getSelection().selectAllChildren(code)
      button.textContent = 'Copie a seleção'
    }
    setTimeout(() => button.textContent = 'Copiar',2000)
  }
})
let phase = 0
function paint(canvas, particles=false) {
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (!w || !h || canvas.getBoundingClientRect().bottom < 0 || canvas.getBoundingClientRect().top > innerHeight) return
  const ratio = Math.min(devicePixelRatio,2)
  if (canvas.width !== Math.round(w*ratio) || canvas.height !== Math.round(h*ratio)) {
    canvas.width = Math.round(w*ratio)
    canvas.height = Math.round(h*ratio)
  }
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(ratio,0,0,ratio,0,0)
  ctx.clearRect(0,0,w,h)
  ctx.translate(w/2,h/2)
  ctx.strokeStyle = ctx.fillStyle = '#c6fa74'
  if (particles) {
    for(let i=0;i<140;i++) {
      const angle = i*2.4 + phase*.3
      const radius = Math.sqrt(i/140)
      ctx.beginPath()
      ctx.arc(w*.5*radius*Math.cos(angle), h*.5*radius*Math.sin(angle),1+i%3,0,Math.PI*2)
      ctx.fill()
    }
    return
  }
  const size = Math.min(w/1.55,h)
  ctx.scale(size,size)
  ctx.lineWidth = 1.3/size
  for(let i=0;i<54;i++) {
    const t=i/53
    const z=.96+.16*Math.sin(phase+t*5)
    ctx.save()
    ctx.translate((t-.5)*.81,.095*Math.cos(t*5+phase))
    ctx.rotate(-.53+t*1.1+.36*Math.sin(phase+t*4))
    ctx.scale(1/z,1/z)
    ctx.beginPath()
    ctx.roundRect(-.245,-.28,.49,.56,.115)
    ctx.stroke()
    ctx.restore()
  }
}
function draw() {
  paint($('figure canvas'))
  if (scene) paint(scene,examples[current][0]==='canvas-2d')
}
let frame, last = 0
function tick(now) {
  if(now-last>32) {
    phase += Math.min(now-last,60)*.00055
    last=now
    draw()
  }
  frame=requestAnimationFrame(tick)
}
function playback() {
  cancelAnimationFrame(frame)
  $('#pause').textContent = paused ? 'Animar' : 'Pausar animação'
  if (!paused && !document.hidden) frame=requestAnimationFrame(tick)
  draw()
}
$('#pause').onclick = () => {paused=!paused; playback()}
reduced.onchange = () => {paused=reduced.matches; playback()}
document.addEventListener('visibilitychange',playback)
window.addEventListener('resize',draw)
window.addEventListener('scroll',() => {if(paused) draw()},{passive:true})
show(0)
playback()
