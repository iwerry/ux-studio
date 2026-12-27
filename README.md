# UX Studio

Skill de design de produto para Codex, em português. Planeje um fluxo, revise uma interface ou implemente uma mudança no projeto aberto.

[Site oficial e 30 demonstrações interativas](https://iwerry.github.io/ux-studio/)

## Ciclo completo

No projeto aberto, peça `$ux-studio init` ou indique o objetivo, por exemplo `$ux-studio init Atualize o site de reservas e teste no celular`. O agente inspeciona o estado atual, define a jornada, organiza conteúdo e interface, implementa, revisa e entrega. Em uma retomada, reavalia o que falta. A publicação depende de autorização. [Etapas do init](ux-studio/references/init.md)

**[Manual em PDF](docs/UX-Studio.pdf)** · [Comandos e atalhos](ux-studio/references/comandos.md) · [Instruções da skill](ux-studio/SKILL.md)

## Instalação

Com Git instalado, execute em uma pasta de trabalho no PowerShell para adicionar a skill ao seu perfil do Codex.

```powershell
git clone https://github.com/iwerry/ux-studio.git
$skills = Join-Path $env:USERPROFILE '.codex/skills'
New-Item -ItemType Directory -Force -Path $skills | Out-Null
Copy-Item -LiteralPath ./ux-studio/ux-studio -Destination $skills -Recurse
```

Em macOS ou Linux, use o terminal.

```sh
git clone https://github.com/iwerry/ux-studio.git
mkdir -p ~/.codex/skills
cp -R ux-studio/ux-studio ~/.codex/skills/
```

Se você configurou CODEX_HOME, use a pasta skills desse diretório. Abra uma nova conversa e digite `$ux-studio` para conferir o menu.

Quem usava o DesignerX instala a nova pasta e passa a chamar `$ux-studio`. A distribuição atual usa Markdown e YAML. O antigo instalador via npm, os hooks e o detector binário pertencem à versão anterior.

## Primeiro pedido

```text
$ux-studio Redesenhe o checkout no celular. Preserve o carrinho quando a rede cair.
Teste a recuperação e me diga o que conseguiu verificar.
```

Para receber só o diagnóstico, use `criticar` ou `auditar`. Para aplicar as correções, inclua esse pedido. Os comandos são instruções para o agente na conversa.

## Guia de comandos

| Tarefa | Comandos |
|---|---|
| Criação e estratégia | `planejar`, `criar`, `redesenhar`, `variantes` |
| Crítica e auditoria | `criticar`, `auditar`, `anti-slop`, `refinar` |
| Direção visual | `tipografia`, `layout`, `cor`, `assinatura` |
| Conteúdo e adaptação | `simplificar`, `texto`, `localizar`, `adaptar` |
| Qualidade de entrega | `finalizar`, `robustez`, `otimizar`, `onboarding` |
| Sistema e documentação | `documentar`, `tokens`, `handoff`, `sombras` |
| Movimento, som e ciclo completo | `init`, `motion`, `som`, `vfx` |
| Canvas 2D e 3D | `canvas-2d`, `canvas-3d` |

## Exemplos

```text
$ux-studio anti-slop Revise os textos e a composição da página de planos.
$ux-studio canvas-2d Crie uma capa com partículas e versão estática.
$ux-studio canvas-3d Monte um configurador de móveis com controle por teclado.
$ux-studio handoff Documente os estados da busca para o time de QA.
```

Os guias orientam o agente a trabalhar com a tecnologia do projeto. Renderização, áudio e testes em dispositivos dependem das ferramentas disponíveis na sessão.

## Autoria

Daniel Rodrigues · [Apache 2.0](LICENSE) · [Créditos e histórico](NOTICE.md)
