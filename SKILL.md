---
name: construtor-paginas
version: 3.8.0
description: "Use quando o usuário quiser criar uma página web (landing page, sales page, captura, institucional, portfólio, dashboard), clonar uma página existente a partir de URL ou PDF, refazer/redesenhar uma página (v2, redesign, upgrade visual), otimizar/auditar o visual de uma página já publicada, ou editar algo pontual numa página que já existe (trocar texto, headline, cor, preço, adicionar/remover seção, corrigir mobile). Sinais: criar página, landing page, hero section, clonar site, copiar página, refazer página, pdf para html, melhorar página, deixar bonito, editar página, trocar texto, mudar cor, ajustar botão, adicionar seção, arrumar mobile. Stacks: HTML+Tailwind (padrão), React, Next.js, Vue, Svelte."
---

# Construtor de Páginas (v3)

Constrói, clona, melhora e edita páginas web que saem no nível das melhores do ramo, não só
aprovadas em gate. A versão 3 depende de **três coisas, e só delas**:

1. **A skill `frontend-design`**, acionada de verdade para escrever o plano visual antes do
   código.
2. **Auditor adversarial**: um subagente independente que percorre as 9 lentes (critérios) numa
   passada e procura o defeito, inclusive o da lente que compara a página com as referências.
3. **Pesquisa de referências reais**: 6 a 10 páginas de verdade, abertas num navegador headless,
   printadas e lidas, antes de qualquer decisão visual.

Decisão do dono (02/10/2026): *"se o construtor só precisar do front end designer e
auditores, e pesquisa de referências, pra mim tá ótimo"*. O objetivo é a página sair muito
boa; os gates mecânicos são o piso, não a meta.

**Etapa PLANO (v3.4, obrigatória no CRIAR).** Decisão do dono (03/10/2026): *"seria bom se essa
skill desse opções de visual e tipos de seções pro cara, inclusive uma etapa de planejamento pra
copy, pixel, código, referências"*. Entre as referências e o código, o aluno recebe um
`PLANO.md` com 3 direções visuais renderizadas, o cardápio de seções, a copy sustentada, o pixel
e a publicação, e aprova item por item (`references/plano.md`, `gate-plano.py`).

**Padrão da v7 (v3.5).** O dono reprovou a v6 do estúdio ("correta e genérica") e a v7 saiu muito
melhor. O que fez a diferença virou regra e gate: o **Momento assinatura** no PLANO, composição
de desktop, celular e animação **por seção** com prova de pixels (`gate-animacao.py`), ritmo sem
seções vizinhas iguais (`gate-ritmo.mjs`), foto real antes de ilustração, sem foto repetida nem
borrada (`gate-imagens.py`), e os gates de simetria e de responsivo aceitando a assimetria e o
carrossel que o plano pediu (`data-assimetrico`).

**`<dir-da-skill>`** em todo comando = a pasta onde esta skill foi clonada, a que tem este
SKILL.md. Troque pelo caminho real antes de colar. **`<dir>`** = a pasta do projeto da página.
Cada comando vai inteiro na linha: guardar comando em variável não roda no zsh.

**Glossário curto:**
- **gate**: checagem que REPROVA (sai com código 1) e impede avançar.
- **lente**: um critério de auditoria; um único auditor percorre as 9 lentes numa passada.
- **tell**: sinal que entrega página feita por IA (rótulo em caixa alta em cima do título,
  número gigante decorativo, numeração 01/02/03, brilho difuso atrás do texto).
- **kicker**: rótulo curto em caixa alta, com letra espaçada, em cima do título. Proibido.
- **primeira dobra**: o que aparece na tela antes de rolar.
- **CTA**: o botão da ação principal (agendar, comprar, chamar no WhatsApp).
- **og:image**: a imagem que aparece quando o link é compartilhado.

---

## Quando acionar

ANTES de qualquer código, sempre que o pedido for:

1. **Criar** uma página nova (landing, venda, captura, institucional, serviço local, portfólio)
2. **Clonar** uma página existente, de URL ou PDF
3. **Melhorar** uma página que existe e vai continuar existindo ("melhora", "otimiza", "deixa
   mais bonita", "refaz", "v2", "redesign"), inclusive uma variante visual do mesmo conteúdo
4. **Editar** algo pontual ("troca o headline", "muda a cor do botão", "arruma no celular")

Pedido de página entra por esta skill mesmo que o usuário cite outra skill de design pelo
nome: a `frontend-design` roda DENTRO do caminho, no passo do plano visual. Só pedido de uma
etapa isolada ("me dá uma direção estética", "critica este layout") roda a outra skill sozinha.

---

## Roteamento: escolha o caminho ANTES de qualquer coisa

Declare na primeira resposta, em uma linha: `Caminho: CRIAR (página nova do zero).`

| Sinal no pedido | Caminho | Arquivo com o fluxo |
|---|---|---|
| não existe página ainda | **CRIAR** | `references/caminhos/criar.md` |
| "clona / copia / replica" + URL ou PDF | **CLONAR** | `references/caminhos/clonar.md` |
| clone **e** melhoria no mesmo pedido ("clona e deixa foda") | **CLONAR + ELEVAR** | `references/caminhos/clonar-elevar.md` |
| página existe e o pedido é elevar o todo, ou outra linguagem para o mesmo conteúdo | **MELHORAR** (inclui VARIANTE VISUAL) | `references/caminhos/melhorar.md` |
| página existe e o pedido é um ponto específico | **EDITAR** | `references/caminhos/editar.md` |

Abra o arquivo do caminho e siga na ordem. **Na dúvida entre MELHORAR e EDITAR, pergunte:**
mexer numa coisa nomeada é EDITAR; revisar a página é MELHORAR. **Na dúvida entre CLONAR e
CLONAR + ELEVAR, pergunte:** fidelidade e elevação são réguas opostas, e rodar a errada entrega
uma página que o dono reprova em dois segundos.

| Caminho | Referências | Plano visual (`frontend-design`) | Auditores | Gate próprio |
|---|---|---|---|---|
| CRIAR | 6 a 10 páginas | sim, depois do PLANO aprovado | 9 lentes | o PLANO e os oito passos com gate |
| CLONAR | a original | não (identidade dada) | 9 lentes, `--caminho clonar` | fidelidade lado a lado |
| CLONAR + ELEVAR | original + 6 a 10 | sim, com a identidade travada | 9 lentes | 4 de 6 eixos elevados |
| MELHORAR | 6 a 10 páginas | sim, partindo da atual | 9 lentes | baseline e não regressão |
| EDITAR | não | não | não | escopo travado e regressão |

---

## As três dependências, em uma tela

### Pesquisa de referências (passo b do CRIAR)
Busca na web por páginas REAIS: pelo menos 2 do mesmo tipo de negócio e 2 de design de alto
nível, 6 no mínimo. Cada uma aberta no Chromium headless e printada na primeira dobra e numa
seção do meio:

`node <dir-da-skill>/scripts/capturar-referencias.mjs --projeto <dir> --tipo mesmo-negocio <url> <url> ...`

Depois de ABRIR cada PNG, escreva o que ela faz bem em composição, tipografia, imagem e ritmo, e
o princípio que se leva dela (nunca frase nem layout idêntico). Gate:

`node <dir-da-skill>/scripts/py.mjs gate-referencias.py --projeto <dir>`

Método completo: `references/pesquisa-de-referencias.md`.

### Plano visual pela `frontend-design` (passo c do CRIAR)
Acione a skill pelo Skill tool, com o briefing e a síntese das referências. Ela trabalha em
duas passadas (rascunho e revisão contra o padrão genérico) e o resultado vai para
`<dir>/plano-visual.md`: assunto e trabalho da página, direção, paleta de 4 a 6 cores com hex,
tipografia com escala, como a imagem entra, ritmo das seções, a assinatura e o que mudou na
revisão. Nenhuma linha de código antes dele. O banco de design (`scripts/search.py` +
`data/*.csv`) é consulta opcional: dá ideia, nunca decide.

### Auditores adversariais (passo g do CRIAR)
As 9 lentes de `references/auditores.md` (design-critic, assets-auditor, visual-auditor,
motion-auditor, responsive-auditor, cro-auditor, a11y-auditor, content-auditor e
**comparacao-referencias**, que reprova e manda voltar ao plano visual) são critérios. A rodada é
**um subagente auditor independente** que as percorre numa passada, com o pacote de evidência
juntado uma vez (`scripts/pacote-auditoria.py`): ele não captura as telas de novo. Uma lente por
subagente só se a pessoa pedir auditoria profunda. **Teto de 2 rodadas**, a segunda só de
conferência; depois dela o ciclo fecha (ENTREGA COM RESSALVAS ou NÃO ENTREGAR). Sem subagente é
autoavaliação, e **nota de autoavaliação não libera entrega**. Registro: `scripts/wave.py --origem`.

---

## O caminho CRIAR, em resumo

Detalhe, comandos e gates de cada passo: `references/caminhos/criar.md`.

| Passo | O que sai | Gate que bloqueia |
|---|---|---|
| a. Briefing | o que vende, para quem, oferta, preço, ação, material real; o que falta vira pendência do cliente | `gate-etapas.py registrar 0` |
| b. Referências | 6 a 10 páginas reais printadas e lidas, `referencias/sintese.md` | `gate-referencias.py` e `registrar 1` |
| b2. PLANO | `PLANO.md` aprovado: referências marcadas, 3 direções com prévia (`plano/direcoes.png`), seções do cardápio na ordem do aluno, composição por seção, momento assinatura, material da cliente, copy sustentada, pixel e publicação | `gate-plano.py` |
| c. Plano visual | `plano-visual.md` pela `frontend-design`, detalhando a direção escolhida | `registrar 2` |
| d. Copy | texto de cada seção, só com fato do briefing, e a tabela frase da página -> linha do briefing | `gate-verdade.py` e `registrar 3` |
| e. Construção | HTML + Tailwind compilado na ordem do PLANO, hero primeiro, imagens com licença, pixel se pedido | `gate-plano.py` verde antes e `registrar 4` |
| f. Gates mecânicos | sem kicker, classes mortas, 12 telas, oclusão, simetria, texto, ritmo, animação (prancha por seção), imagens, verdade, publicação, identidade, uso, referências, rastreamento | cada exit no `wave.py gate` |
| g. Auditores | pacote de evidência, 1 auditor nas 9 lentes, teto de 2 rodadas, passe de gosto com 0 tells | `wave.py checar` e `wave.py rodada` |
| h. Prova | prints desktop 1440 e celular 390 e 360 lidos, vídeo da rolagem, clique testado, deploy só da `dist/`, bloco de entrega | `registrar 5` |

**Ordem:** briefing, referências, PLANO aprovado, plano visual, copy, código. O PLANO vem das
referências e é do aluno; o plano visual detalha a direção que ele escolheu; a copy é a que ele
aprovou e nunca inventa fato; o código segue os três.

---

## Regras que valem em todos os caminhos

- **Nunca inventar identidade visual.** Logo, cor e fonte que o cliente indicou se usam como
  são. Logo ilegível a 40px: aumente ou peça outra versão, nunca recrie em texto.
- **Nunca inventar dado.** Preço, número de alunos, resultado, prazo, credencial, depoimento:
  se não está no briefing, não existe. Foto, alt e JSON-LD também afirmam e entram no diff.
- **Foto real antes de ilustração, com licença registrada.** Material do cliente primeiro; senão
  banco livre como ponte, com a licença em `imagens/LICENCAS.md` e "imagem ilustrativa" visível na
  primeira tela (e no og-image). Pessoa identificável sem autorização é aviso de tráfego real, não
  bloqueio da página de teste. Sem foto repetida entre seções, sem foto borrada, e a foto não
  contradiz o texto ao lado (`references/imagem.md`, `gate-imagens.py`).
- **Zero travessão** (U+2014 e U+2013), **zero emoji**, acentuação correta, contato idêntico
  dígito por dígito em toda a página.
- **Sem kicker, sem 01/02/03, sem número gigante decorativo** (`references/preferencias-de-design.md`).
- **Fora do domínio final, `noindex`.** Página de cliente real em endereço de teste não compete
  na busca com o site dele.
- **Nunca sobrescrever projeto publicado.** Página nova entra em subpasta do projeto existente.
- **Prova lida antes de "pronto".** Print desktop e celular aberto com os próprios olhos. Se a
  verificação quebrar, a entrega está bloqueada: conserte a verificação, nunca entregue sem prova.

**Precedência de gosto:** identidade real do cliente, depois `references/preferencias-de-design.md`,
depois o plano visual. Nenhuma skill de design passa por cima dessa ordem.

---

## Bloco obrigatório da entrega (CRIAR, CLONAR, CLONAR + ELEVAR, MELHORAR)

```
AUDITORES: <subagente independente | sessão independente | autoavaliação (não libera)> | nota por lente | média | críticos: <lista ou nenhum> | ciclo: <saída do wave.py rodada>
REFERÊNCIAS: <N> páginas lidas | comparacao-referencias: <aprovado | reprovado> e por quê
IDENTIDADE DA PÁGINA: title / description / canonical / favicon PNG quadrado / og:title / og:description / og:image / JSON-LD (saída do screenshot-prova.js e do gate-seo.py)
SEO: gate-seo <passa|reprova> no modo <prévia|domínio> | palavras no HTML cru <N> | pendências: <lista>
PASSE DE GOSTO: tells antes -> depois (o depois é 0) + o que foi inspecionado
PROVA: arquivos de print LIDOS (1440, 390, 360 e 320) + resultado do clique da interação principal; cada número do relatório cita o arquivo do gate (gate-relatorio.py)
PENDÊNCIAS DECLARADAS: o que só o cliente tem, o que rodou degradado, deploy e og:image absoluta sem domínio
```

No EDITAR o bloco é menor: escopo travado, checklist de regressão, prova do ponto alterado e
pendências. Faltou uma linha do bloco = gate pulado = não entregue.

---

## Antes de começar e depois de terminar

**Windows, macOS e Linux:** leia `references/sistemas.md` antes do primeiro comando (Git Bash no
Windows; todo comando Python roda por `node <dir-da-skill>/scripts/py.mjs <script>.py`).

**Primeiro comando, em qualquer caminho:**

`node <dir-da-skill>/scripts/py.mjs checar-ferramentas.py`

Crítico, e só isto: Python 3, node, Playwright com o Chromium baixado e a skill `frontend-design`
instalada. Faltando crítico, conduza a instalação (o comando sai pronto na tela) em vez de só
avisar. Opcional ausente não bloqueia nada. `--opcionais` também checa os MCPs e a rede.

**Contexto de projeto (na pasta do PROJETO, nunca na da skill):** se existir `<projeto>/contexto-do-projeto.md`,
leia antes do código, e a sessão mais recente do mesmo projeto em `<projeto>/sessoes/`.
Respeite as decisões já tomadas ali. Dado de cliente nunca mora na pasta da skill (`references/gate-etapas.md`).

**Ao concluir:** registre `<projeto>/sessoes/AAAA-MM-DD.md` (o que foi pedido, o que
foi entregue, o que se aprendeu, arquivos alterados) e atualize `<projeto>/contexto-do-projeto.md`.
Os modelos (só leitura) são `references/sessions/EXAMPLE.md` e `references/projects/EXAMPLE.md`; copie para a pasta do projeto. Aprendizado novo da skill vira regra no arquivo do caminho que a
executa, nunca uma lista solta no fim de um arquivo.

---

## Mapa da skill

**Scripts (`scripts/`):**

| Script | Para que | Passo |
|---|---|---|
| `checar-ferramentas.py` | verificador: crítico x opcional, manda cada ferramenta fazer algo | antes de tudo |
| `gate-etapas.py` | sequência e integridade das evidências de cada passo | a a h |
| `capturar-referencias.mjs` | abre a URL no Chromium headless e grava primeira dobra e meio; julga o que capturou (`ok`, `bloqueada`, `quebrada`, `coberta`, `vazia`; tela de bloqueio de robô é `bloqueada`, meio igual à dobra é `vazia`, aviso de cookies só é "fechado" se saiu da tela); `--limpar-ruins` e `--remover <url>` tiram do manifesto; `--longa` marca página que deveria rolar | b |
| `gate-referencias.py` | reprova sem 6 prints reais lidos, 2 de cada tipo | b, f |
| `previa-direcoes.mjs` | as 3 primeiras dobras em PNG (1440 e 390) e o `direcoes.png` lado a lado; `--miniaturas` grava o cardápio de seções | b2 |
| `gate-plano.py` | reprova o `PLANO.md` sem as 7 seções, as 3 prévias, a copy sustentada, o pixel declarado ou alguma aprovação; o tipo da animação de cada seção é uma receita do repertório, `assinatura` ou `criação nova: <motivo>` | b2, e, f |
| `gate-rastreamento.py` | reprova a `dist/` sem o pixel e os 5 eventos que o plano pediu | f |
| `gate-seo.py` + `gerar-seo.py` | o que o buscador, o buscador de IA e o link compartilhado leem sem JavaScript: 300 palavras no HTML cru, lang, title, description, canonical, `og:image`, um h1, JSON-LD que bate com o texto, imagem com medida, data URI repetido, peso, robots.txt, sitemap.xml e 404.html; sem `Domínio final:` no PLANO roda em modo prévia (pendência não reprova), com URL tudo reprova; o `gerar-seo.py` cria na pasta do projeto os três arquivos que faltam, sem sobrescrever | f |
| `search.py` + `core.py` + `data/` | banco de design, consulta opcional | c |
| `assets-search.py` | fotos com licença aberta, sem chave (Openverse; se ela não responde, cai sozinha para a Wikimedia Commons e avisa; o Unsplash não abre por script, responde 307) | e |
| `screenshot-prova.js` | prints desktop e celular em scrollY 0, identidade da página, clique | e, f, h |
| `servidor-gzip.py` | serve o build local com compressão; porta ocupada, escolhe outra e imprime `URL: http://127.0.0.1:<porta>/` (use essa); gate de navegador com a URL fora do ar para com "servidor fora do ar em <url>" (saída 3), sem veredito sobre a página | f |
| `gate-sem-kicker.py` + `gate-classes-mortas.py` | kicker, 01/02/03 e número gigante, em HTML, Tailwind e `.css`; classe do código que não existe no CSS gerado | f |
| `gate-responsivo.mjs` | 12 telas: rolagem lateral da página, CTA na dobra, toque 44px, corpo 14px, botão em uma linha e a 2 telas; celular: fixo até 15%, 1 botão por tela; primeira tela visível no celular (390x664 e 360x616 reprovam, 375x553 avisa; área com as barras do navegador, da tabela do Playwright): manchete, texto de apoio e botão principal inteiros, botão a 8 px ou mais do pé; foto do herói 35% da área visível, piso de 20% (o texto ganha, também em 320x568), tolerância de 0,5 ponto; carrossel com encaixe não é estouro | f |
| `gate-oclusao.mjs` | texto coberto por camada, cortado pela caixa ou com linha recortada por clip-path (medido linha a linha) | f |
| `gate-simetria.mjs` | itens paralelos em caixas iguais, colunas que terminam juntas, títulos vizinhos a 4 px, sem buraco interno, passos em caixas; falha em elemento com `data-assimetrico` vira aviso | f |
| `gate-texto.mjs` | viúva em título e subtítulo (h1 a h4, dt, summary) e em parágrafo na fonte do título ou de caixa, de 320 a 1440, item em minúscula, itálico colorido repetido | f |
| `gate-composicao.mjs` | cara de template: 3 seções seguidas com o mesmo esqueleto, desenho sem `data-desenho`, ícone de biblioteca ou repetido, wireframe, linha do tempo além do último marco, ninguém na primeira tela, destaque abaixo de 3:1 | f |
| `gate-ritmo.mjs` | seções VIZINHAS com o mesmo esqueleto (posição do título x tipo de corpo: cartões, assimétrico, configurador, lista, split) e mais de 1 "título centralizado + cartões" | f |
| `anim.mjs` + `prancha.py` + `gate-animacao.py` | 3 quadros por seção em 1440 e 390 (`secoes.json`), a prancha com a % de pixels que mudou, e o gate: seção com menos de 2% mudando, mais de 2 seções com o mesmo tipo de animação, menos pranchas que linhas do plano | f |
| `sobreposicao.mjs` | varredura de rolagem: elemento fixo (sticky) cobrindo um bloco, em px² por tela | f |
| `gate-movimento.mjs` | visita real: 8 s parada no topo, depois rola; reprova animação que roda fora da tela, página que não anima ao chegar, item que chega parado a 300 px/s, rolagem suave e qualquer animação em curso (mais de 0,2 s) com movimento reduzido; texto invisível com a página parada 4 s na primeira tela, na tela durante a visita ou acima da tela depois de um salto até o fim (`--so-visibilidade`) | f |
| `gate-verdade.py` | toda promessa (e a meta description) com linha do briefing que sustente; dono nomeado no briefing aparece no corpo | d, f |
| `gate-imagens.py` | licença completa, crédito com o título real, aviso no og-image; foto repetida entre seções (pHash e origem), nitidez relativa (abaixo de 2,5 reprova, abaixo de 6 avisa), aviso e 60% de foto na primeira tela (`--url`), pessoa de banco como aviso (`--trafego-real` reprova), sequência de fotos do momento assinatura com `data-assinatura-estado` | e, f |
| `gerar-icones.mjs` + `gerar-og-image.mjs` | favicon e ícone de tela inicial do `icones/icone.svg` do motivo do plano, com as duas linhas de `<link>` impressas com os nomes reais; a og:image de 1200x630 (`--fonte` do título, `--cor-fundo` e `--cor-texto` da paleta do plano, ou o script avisa que usou o padrão) | e |
| `montar-dist.py` + `gate-publicacao.py` + `dist_hash.py` | `dist/` só com o que a página usa (só grava o arquivo que mudou), e o gate que reprova a casa na publicação, comentário interno e ícone de outra identidade; o hash do conteúdo (`gates/_dist-hash.json`) decide se uma captura ficou velha, não a data do arquivo | f, g, h |
| `rodar-gates.mjs` + `gates-cache.mjs` + `provar.mjs` | os gates da etapa f num comando só, em paralelo, UM relatório; gate que passou com insumo idêntico (hash) volta do cache; a rodada completa registra o exit real na wave. `provar.mjs`: prints, vídeo e quadros de animação, duas provas por vez. Os dois, em primeiro plano com tempo-limite de 10 minutos (`timeout: 600000`) | f, g, h |
| `gate-relatorio.py` | o relatório final só afirma medida que um gate gravou: cada número cita o arquivo e está nele, nada anterior à `dist/`; a história do trabalho entra com o marcador no começo da linha (`rodada 1:`, `antes:`), que a tira só da regra da `dist/` | h |
| `gate-video.mjs` + `uso-ferramentas.py` | as 7 checagens de vídeo (só em página com vídeo); Playwright e `frontend-design` foram usados de verdade | f |
| `wave.py` | registro das 9 lentes (a de referências responde "bonito ou só correto?"), auditor master e ciclo de 2 rodadas; `registrar-lote` e `gates-lote` registram de uma vez (tudo ou nada) | f, g |
| `pacote-auditoria.py` | junta e confere o pacote de evidência do auditor (sai 1 se faltar item) | g |
| `lado-a-lado.py` | duas imagens lado a lado na mesma escala | g, CLONAR, MELHORAR |
| `extrai-identidade.mjs` | paleta real, variáveis CSS, h1, CTA e imagens de uma URL | CLONAR |

Testes: `scripts/test-*.py` e `scripts/test-*.cjs` (lista e comando no `README.md`).

**Referências (`references/`):**

| Arquivo | Quando ler |
|---|---|
| `caminhos/criar.md`, `caminhos/clonar.md`, `caminhos/clonar-elevar.md`, `caminhos/melhorar.md`, `caminhos/editar.md` | o fluxo de cada caminho, sempre |
| `pesquisa-de-referencias.md` | passo b: como achar, capturar, ler e registrar |
| `plano.md` | passo b2: a etapa PLANO, o modelo do `PLANO.md` e o que o gate cobra |
| `references/ritmo-e-animacao.md`, `references/receitas-de-movimento.md` | momento assinatura, esqueleto, prova de animação; repertório de receitas da v7. Opcional: `references/bibliotecas-de-movimento.md`, mola que reage ao mouse (Motion) e fundo vivo (Paper Shaders), grátis, com kit pronto |
| `references/imagem.md` | foto real antes de ilustração, foto que não contradiz o texto, repetição, nitidez, aviso |
| `references/densidade-servico-local.md` | os 7 itens de copy de serviço local, passo d |
| `references/vh-estavel.md`, `references/sticky-e-sobreposicao.md`, `references/texto-em-linhas.md` | `--vh` medido, sticky fora do grid com bloco largo, divisão em linhas e `li > span` |
| `secoes/README.md` | passo b2 e e: o cardápio de seções por objetivo, um arquivo e um HTML por formato |
| `rastreamento.md` | passo b2 e e: Meta Pixel, GA4, onde pegar cada ID e os eventos por `data-evento` |
| `auditores.md` | passo g: o pacote, as 9 lentes, o schema, a rodada 2, a régua do ciclo, o passe de gosto |
| `preferencias-de-design.md` | antes do plano visual, em toda página |
| `anti-vibe-coding.md` | os tells V1 a V15 que a lente design-critic conta |
| `copy-servico-local.md` | passo d, para estúdio, clínica, consultório, salão |
| `page-types.md` | passo d, seções por tipo de página (o modelo geral) |
| `assets-sem-chave.md` | passo e, foto com licença aberta e como creditar |
| `gate-etapas.md` | campos de cada etapa e quando re-registrar |
| `projects/`, `sessions/` | só os modelos `EXAMPLE.md` do contexto e da sessão; o registro real fica na pasta do projeto |
| `arquivo/` | referências da v2, fora do fluxo; nenhum caminho depende delas |

---

## Lições que viraram regra (cada uma custou retrabalho medido)

- **Medir com compressão.** Servida sem gzip, a versão nova apareceu pior (LCP 7,3 s contra
  6,3 s); com gzip, empataram. Use `servidor-gzip.py`.
- **Celular de verdade é Playwright com `isMobile`.** Janela estreita de navegador de desktop dá
  diagnóstico falso de corte na direita.
- **Detalhe se confere em recorte 1:1.** Um rótulo de 13px vira 4px num print de página inteira
  reduzido; o defeito era invisível na imagem usada para aprovar.
- **Print de página inteira só pelo `screenshot-prova.js`.** Cabeçalho fixo no meio do print é
  artefato de rolagem, não defeito; o script confirma scrollY 0 antes.
- **Build verde não prova pixel.** Troca por script sem `assert` falha em silêncio; classe de
  utilitário inválida passa no build e morre no CSS (`gate-classes-mortas.py`).
- **Comentário que afirma comportamento só depois de medido.** Três vezes o comentário dizia
  "fica sólido" e o código entregava outra coisa, e o comentário protegia o defeito.
- **Gate que mede cor espera a região estabilizar**, nunca um prazo fixo: com animação de
  entrada, prazo fixo mediu 1,09:1 numa composição de 12,4:1.
- **Compare achados entre rodadas, nunca notas.** Numa rodada mais minuciosa as oito notas
  caíram e a página não tinha piorado; a régua tinha ficado mais fina.
- **Favicon é quadrado.** Redimensionar foto 3:2 preservando proporção dá 32x21; recorte primeiro.
- **Rejeitar asset também exige medida.** "Ficou ruim" não é motivo de descarte; diga qual
  quadro, qual número, e se existe corte que salva.

---

## Ferramentas opcionais (nenhuma bloqueia nada)

A skill funciona inteira sem nenhuma destas. Quem tiver, pode usar como reforço DENTRO dos
passos acima, sem pular nenhum gate; o `uso-ferramentas.py` aceita o registro e nunca cobra.
A documentação detalhada da v2 está em `references/arquivo/`.

| Ferramenta | Onde pode ajudar | Custo |
|---|---|---|
| 21st.dev (MCP) | componente pronto de interface no passo e | chave gratuita |
| Google Stitch (MCP) | wireframe rápido antes do código | conta Google |
| Higgsfield (CLI + `scripts/higgsfield.py`) | vídeo ou movimento gerado em bloco | plano pago |
| nanobanana / Gemini | imagem gerada para conceito de produto (nunca rosto de pessoa real) | chave de API |
| brandkit | identidade nova quando o cliente não tem marca nenhuma | skill separada |
| design-taste-frontend, high-end-visual-design | segunda opinião anti-slop e acabamento | skills separadas |
| animate, magicui, shadcn/ui | movimento e componentes em React, quando a stack for React | skills e pacotes |
| Pexels (`PEXELS_API_KEY`) | foto e vídeo de banco sem exigência de crédito | chave gratuita |
| MCPs pagos de imagem, vídeo ou dados | qualquer reforço pontual | variável |

Regra para qualquer uma: se entrou, o resultado passa pelos mesmos gates e auditores; se
falhou ou não existe, a página segue pela rota padrão (HTML + Tailwind, movimento em CSS, foto
de licença livre) e isso não é degradação.
