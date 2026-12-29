# Caminho CRIAR: página nova, do zero

Oito passos e o PLANO (b2), cada um com um gate que bloqueia. Saída diferente de zero em qualquer comando =
PARA e conserta antes de seguir. `<dir-da-skill>` = a pasta desta skill; `<dir>` = a pasta do
projeto da página. Cada comando vai inteiro na linha (variável com comando não roda no zsh).

A ordem existe por um motivo: a página só sai no nível das melhores do ramo se a direção
nascer delas (b), virar um plano deliberado antes do código (c) e for cobrada por olhos
adversariais no fim (g). Gate mecânico verde não é página boa; é o piso.

**Sessão interativa:** mostre o PLANO (b2) com o `direcoes.png` e espere o aluno marcar as aprovações
antes de construir.
**Sessão não interativa** (subagente, "faz direto"): siga sem parar, rode todos os gates e liste
na entrega as decisões que o dono deveria ter aprovado. A exceção dispensa a parada, nunca o gate.

## Antes de tudo

1. `node <dir-da-skill>/scripts/py.mjs checar-ferramentas.py`
   Crítico: Python 3, node, Playwright com Chromium e a skill `frontend-design`. Faltou crítico:
   conduza a instalação (o comando aparece na saída) e só então siga. Opcional ausente não
   bloqueia nada.
2. Leia `references/preferencias-de-design.md`: vale para toda página.
3. Projeto que já existiu: leia `<projeto>/contexto-do-projeto.md` e a sessão mais recente em
   `<projeto>/sessoes/` (na pasta do projeto, nunca na da skill).

## a. Briefing

O que o negócio vende, para quem, a oferta e o que existe de material REAL. Pergunte junto,
numa lista curta, com exemplos do nicho do pedido:

1. O que você vende, exatamente? (o serviço, não a categoria)
2. Onde atende? (cidade e bairro, ou online)
3. Para quem? (pessoa: gênero e faixa de idade; empresa: porte, segmento e quem decide)
4. Qual a oferta? (aula experimental, avaliação, plano mensal, pacote)
5. Quanto custa, mais ou menos?
6. O que a pessoa faz na página, e para onde vai? (qual WhatsApp, qual formulário, qual checkout)

E o inventário do material real: fotos do espaço e da equipe, logo, depoimentos com
autorização, número de contato, credencial do profissional (registro no conselho), endereço,
horário, CNPJ.

**Palpite só em interpretação** (nicho, público, dor, objeção): a pessoa corrige em dois
segundos. **Nunca em fato** (preço, número, depoimento, credencial, resultado, prazo): o que
faltar vira lista de pendências do cliente e não aparece na página até ser confirmado. Modo não
interativo: as cinco de interpretação saem como `SUPOSICAO`, o preço fica PENDENTE e o botão leva
para a conversa.

**Modelo do `evidencias/briefing.md`: um campo próprio para o teste fictício.** Quando o negócio é inventado para testar a
skill, o briefing traz, numa linha sozinha, `Negócio fictício de teste: sim`. Sem essa linha o negócio é real, e o
`gate-imagens.py` REPROVA foto de banco cujo `alt`, legenda ou bloco de depoimento atribui um nome próprio de pessoa
("Marina Coutinho, Icaraí" ao lado de um retrato de banco afirma que aquela é a Marina). Com a linha, o gate deixa passar e
imprime "permitido porque o briefing declara teste fictício". Frase solta no texto ("é um negócio fictício") não vale: tem de
ser o campo, com "sim". Em projeto real, o retrato de banco leva alt ilustrativo e nenhum nome, ou entra a foto do cliente
com autorização.

Grave `evidencias/briefing.md` e `evidencias/etapa-0.json` (campos em `references/gate-etapas.md`):
`node <dir-da-skill>/scripts/py.mjs gate-etapas.py --projeto <dir> registrar 0 --arquivo evidencias/etapa-0.json`

## b. Pesquisa de referências

Método completo em `references/pesquisa-de-referencias.md`. Em resumo: buscar na web 6 a 10
páginas REAIS (pelo menos 2 do mesmo tipo de negócio e 2 de design de alto nível), printar cada
uma e escrever o que ela faz bem e o princípio que se leva dela.

`node <dir-da-skill>/scripts/capturar-referencias.mjs --projeto <dir> --tipo mesmo-negocio <url> <url> ...`
`node <dir-da-skill>/scripts/capturar-referencias.mjs --projeto <dir> --tipo design <url> <url> ...`

A captura roda dois endereços por vez (cada um na própria aba), e os números dos prints, o manifesto e a saída seguem a ordem do pedido, como
na fila: dê todos os endereços de um tipo num comando só. `--em-serie` volta a um por vez.

**A captura se julga** (cada URL sai com um estado em `captura`, e a saída diz qual): `ok`, `bloqueada` (HTTP 401, 403 ou 429, ou a tela
de bloqueio de robô, como "We couldn't verify the security of your connection", "Just a moment", Cloudflare, Akamai ou Incapsula),
`quebrada`, `coberta` (modal que cobre mais de 40% da janela) e `vazia` (a dobra é uma folha lisa, ou o print do meio é igual ao da
dobra: a rolagem não andou, ou só o topo renderizou). Só `ok` conta como referência. Três decisões que são suas:

- **`--remover <url>`** tira do manifesto uma referência que saiu `ok` e não serve (feia, sem foto, de outro assunto); aceita o endereço
  ou um trecho que só case uma, e os PNG vão para `descartados/referencias/`: `node <dir-da-skill>/scripts/capturar-referencias.mjs --projeto <dir> --remover <url>`.
  As que saíram ruins (`bloqueada`, `quebrada`, `coberta`, `vazia`) saem de uma vez com `--limpar-ruins`.
- **"o aviso de cookies continua visível"** na saída: o script apertou o botão, conferiu no DOM e o aviso não saiu da tela (só diz
  "aviso de cookies fechado" quando saiu de verdade). Abra o PNG da dobra: se o aviso cobre o que a referência ensina, `--remover`.
- **Página que você sabe que é longa** (loja, institucional) e saiu com 900 px e o meio igual à dobra: o script já marca `vazia` quando a
  página tem 30 links ou mais; para uma sem tantos links, acrescente `--longa` ao comando e ela vira `vazia` também.

Abra os dois PNGs de cada uma (Read), preencha `faz_bem`, `principio` e `lido: true` no
manifesto e escreva `referencias/sintese.md`. Gate:

`node <dir-da-skill>/scripts/py.mjs gate-referencias.py --projeto <dir>`
`node <dir-da-skill>/scripts/py.mjs gate-etapas.py --projeto <dir> registrar 1 --arquivo evidencias/etapa-1.json`

**GATE b:** sem 6 prints reais lidos (2 de cada tipo), o plano visual não começa.

## b2. PLANO (obrigatório, antes de qualquer código)

Método e modelo completos em `references/plano.md`. Um documento único, `<dir>/PLANO.md`, com
sete seções que o aluno aprova: a. Referências (os prints, cada um com o que faz bem, e as que
ele marcou), b. Visual (3 direções BEM diferentes, feitas com a `frontend-design`, cada uma com
a primeira dobra real renderizada em PNG), c. Seções (o cardápio de `references/secoes/README.md`
com miniatura e "quando usar", a ordem que ele montou e, desde a 3.5, a tabela
`Composição por seção`: desktop, celular e animação de cada uma), d. Copy (frase -> linha do
briefing que sustenta), e. Pixel e rastreamento (`references/rastreamento.md`), f. Código e
publicação e g. Aprovação. No topo do PLANO, além do pixel: o **Momento assinatura** (um elemento
ligado ao assunto, em 3 ou mais seções, que muda de estado) e o **Material da cliente pedido**
(foto real da profissional, número do WhatsApp, depoimentos com autorização). Estética por seção
em `references/ritmo-e-animacao.md`. A coluna Animação da tabela começa com o NOME da receita (ex.: `texto-em-linhas: a frase da dor sobe
linha por linha`), com `assinatura` ou com `criação nova: <motivo de pelo menos 15 caracteres>`; descrição solta reprova no `gate-plano.py`.

`node <dir-da-skill>/scripts/previa-direcoes.mjs --saida <dir>/plano <dir>/plano/direcoes/a.html <dir>/plano/direcoes/b.html <dir>/plano/direcoes/c.html`
`node <dir-da-skill>/scripts/previa-direcoes.mjs --miniaturas <dir-da-skill>/references/secoes --saida <dir>/plano/miniaturas`

Abra o `plano/direcoes.png` (Read): se duas direções parecem a mesma página com outra cor,
refaça uma delas antes de mostrar.

`node <dir-da-skill>/scripts/py.mjs gate-plano.py --projeto <dir>`

**GATE b2:** sem `PLANO.md` aprovado (as 7 seções, as 3 prévias, a copy sustentada, o pixel
declarado, o momento assinatura, a composição por seção, o material da cliente e todas as caixas
marcadas), o plano visual e o código não começam.

**Momento assinatura em negócio de produto físico.** Quando o que se vende é algo que a pessoa toca, come, veste, habita ou dirige (móveis, comida, imóvel, moda, obra, carro, joia, planta), o momento assinatura é FOTO REAL do produto, nunca desenho nem ilustração figurativa. A receita é `foto-que-se-monta`: a foto do produto se monta em faixas até ficar inteira, com um rótulo ou cota por cima no fim (ex.: "Carvalho maciço, quatro tábuas, montada na sua casa"). Se o cliente ainda não mandou a foto, declare a foto como pendência do plano e use a melhor foto de ambiente do acervo; nunca desenhe o produto no lugar. Desenho só entra quando o que se vende não tem imagem (serviço abstrato, método, software), e mesmo nesse caso a tela real do produto vem antes de qualquer ilustração. Nesses negócios rode o `gate-composicao.mjs` com `--produto-fisico`: ele avisa se o momento assinatura ficou só em SVG. Palavras do dono: "Considerando que se trata de móveis, visual real conta mais que qualquer outra coisa." Quando o momento atravessa 3 seções e o produto muda de FOTO (grão cru, torrado, na xícara), a receita é a variante de 3 fotos da `produto-em-estados`: o mesmo quadro (proporção, lado e largura) em cada seção, o assunto no mesmo ponto, a foto do estado anterior por baixo e a nova passando por cima, e uma trilha de 3 passos; cada foto leva `data-assinatura-estado="1"`, `"2"`, `"3"` (nunca `data-assinatura` simples em fotos diferentes: o `gate-imagens.py` reprova).

## c. Plano visual, pela skill `frontend-design`

Acione a skill de verdade (Skill tool, `frontend-design`) com o briefing, a síntese das
referências e a direção que o aluno escolheu no PLANO na mão: o plano visual detalha essa
direção (e a mistura, se ele pediu), sem reabrir as outras. Ela trabalha em duas passadas: rascunha o plano e depois o revisa contra o
padrão que sairia para qualquer página parecida. Escreva o resultado em `<dir>/plano-visual.md`,
ANTES de qualquer código:

- **Assunto, público e trabalho da página**, em uma frase cada
- **Direção** em uma frase, e de quais referências ela vem (princípio, nunca cópia)
- **Paleta**: 4 a 6 cores com nome e hex
- **Tipografia**: display (com personalidade, usada com contenção), corpo e, se precisar,
  utilitária; escala com tamanhos e pesos
- **Como a imagem entra**: que foto, de quê, com que luz e enquadramento, em que seções, e a
  tabela **público -> foto escolhida -> por quê** (uma linha por foto de pessoa: idade, perfil
  e roupa da pessoa na foto contra o público do briefing, mais a coluna "quem aparece cuidando"
  contra o dono nomeado no briefing). Ela vai para o campo `foto_publico`
  da etapa 2, e o gate da etapa reprova sem ela. **Foto real antes de ilustração** (do cliente, ou
  de banco livre como ponte); ilustração só como acento (`references/imagem.md`)
- **Ritmo das seções**: a ordem, o layout de cada uma em uma linha ou em wireframe ASCII, onde
  a página respira e onde adensa. **Cada seção ganha um tratamento próprio**, tirado de uma
  referência lida (lista editorial, linha do tempo, split com imagem, faixa cheia, grade de
  caixas onde a regra de itens paralelos pede), e a seção que é o diferencial do negócio leva o
  tratamento mais forte. Vai para o campo `secoes` da etapa 2 (`{secao, tratamento, referencia}`):
  o mesmo tratamento em 3 seções seguidas reprova (na v4, 4 seções seguidas tinham h2 à
  esquerda e grade de caixas, e a página leu como template). **Desenhos e ícones** se desenham
  para o assunto e vão no campo `icones` (`{secao, desenha}`); metáfora de biblioteca (balão de
  conversa, calendário com check, boneco de palito) reprova, e o SVG na página leva
  `data-desenho` com a mesma descrição
- **Assinatura**: o elemento único pelo qual a página vai ser lembrada, e o risco estético
  que ela assume. Ela mora AO LADO da foto, nunca por cima de gente: linha, grade ou forma que
  atravessa rosto ou corpo de pessoa reprova (na v3, o prumo cortava a cabeça da modelo)
- **Ícone do site**: uma linha `Ícone do site: <motivo>` (o que o favicon desenha em 32 px, ligado ao
  assunto e à assinatura). O gate da etapa 2 cobra a linha; o passo e.4 só gera os PNG a partir dela
- **Revisão**: o que mudou entre a primeira e a segunda passada, e por quê. Os três visuais
  padrão de IA (creme com serifa e terracota; quase preto com um acento ácido; "jornal de
  filetes": muitos fios finos, uma palavra em itálico colorida em vários títulos e fundo de
  grade decorativo) só entram se o briefing pediu

**Arquivo registrado que muda derruba o registro (acontece aqui).** O `plano-visual.md` é evidência da etapa 2 e da
`frontend-design` no `uso-ferramentas.py`, e cada registro guarda o hash do arquivo. Se você editar o arquivo DEPOIS de
registrar (acontece quando a linha `Ícone do site:` ou a paleta muda no passo e), o `uso-ferramentas.py checar` e o
`gate-etapas.py` reprovam em cascata, e a mensagem de cada um já traz os comandos na ordem: acionar a ferramenta de
novo, `uso-ferramentas.py registrar ... --arquivo`, e `gate-etapas.py registrar` das etapas 2, 3 e 4, nessa ordem.
Para não passar por isso: feche o plano visual (com a linha do ícone) ANTES de registrar a etapa 2.

**Precedência:** identidade real do cliente (logo, cor, fonte que ele já usa) vence
`references/preferencias-de-design.md`, que vence o plano. O banco de design
(`node <dir-da-skill>/scripts/py.mjs search.py "<termo>" --domain style`) é consulta opcional:
pode dar ideia, nunca decide.

`node <dir-da-skill>/scripts/py.mjs uso-ferramentas.py --projeto <dir> registrar "skill frontend-design" --arquivo plano-visual.md --detalhe "plano visual em duas passadas"`
`node <dir-da-skill>/scripts/py.mjs gate-etapas.py --projeto <dir> registrar 2 --arquivo evidencias/etapa-2.json`

**GATE c:** sem `plano-visual.md` com os oito itens e a etapa 2 registrada, nenhuma linha de código.

## d. Copy

- Serviço local ou agendamento (estúdio, clínica, consultório, salão): o modelo curto
  `references/copy-servico-local.md` e os 7 itens de densidade de
  `references/densidade-servico-local.md` (quem cuida, primeiro atendimento passo a passo, para quem
  é e para quem não é, horários, faixa de preço, onde fica, o que levar).
- Outros tipos: as seções do tipo em `references/page-types.md` (modelo geral), com headline
  que diz para quem e o que resolve, botão com verbo e ganho, objeções respondidas na página e
  urgência só se for real.
- Se o cliente já trouxe a copy: só valide e organize; copy aprovada não se reescreve.
- A copy aprovada na seção d do PLANO é o ponto de partida: ela vira `evidencias/copy.md`, e a
  tabela dela vira a tabela de sustentação abaixo.

Toda frase com número, preço, credencial ou resultado precisa de fonte no briefing.

**Tabela de sustentação (bloqueia):** junto com a copy, escreva `evidencias/sustentacao.md` com a
tabela `| Frase da página | Linha do briefing que sustenta |`, uma linha por FATO que a página promete
(grátis, número, prazo, preço, resultado, credencial), mais o title, a meta description, o
og:title e a og:description (a prévia do link no WhatsApp também promete). **A coluna 1 traz o TRECHO que
promete (o número, o preço ou a palavra), não a frase inteira** (3.6.1). O gate casa a frase da página com a linha por igualdade ou
por um trecho de 12 caracteres ou mais contido em um dos dois lados: uma linha com "R$ 290 por mês" cobre a tabela de preços, a FAQ e o
rodapé que repetem esse trecho. Não escreva uma linha por ocorrência. O trecho cobre a frase só quando a frase não promete mais nada
fora dele: outro número, preço ou "grátis" na mesma frase ganha a própria linha, e trecho sem o número ou o "grátis" que a frase promete não
vale (o gate casa por trecho contido e não vê a promessa extra, então quem confere é você e o auditor). Frase com marca de promessa sem
trecho na tabela continua reprovando, e o trecho continua precisando estar no briefing. A sustentação é a
linha do briefing entre aspas; "interpretação" só serve para frase que não promete nada. Embaixo,
a seção `## Não afirmar (pendências)`: para cada frase PENDENTE do briefing, um padrão entre
crases com o que a página não pode insinuar. Caso real: com "se a avaliação é gratuita e se é no
mesmo dia" pendente, "Você chega, faz a avaliação postural e começa" e "aula grátis com avaliação
postural" afirmam as duas coisas. O padrão casa só no começo da palavra (3.6.2): `cura` pega "cura" e "curar" e não pega "procura" nem "secura"; para a
palavra inteira escreva `\bcura\b`. A forma honesta: "Antes da primeira aula, você passa por uma
avaliação postural", em frase própria, sem "grátis" e sem "no mesmo dia".

A `evidencias/sustentacao.md` é a tabela VIVA: nasce com a copy do PLANO e cresce até a página
final. A copy final, as respostas da FAQ, os rótulos de barra e qualquer frase nova com promessa
entram nela quando entram na página; a tabela da seção d do PLANO fica como foto do plano e
deixa de ser a fonte. A citação pode ser copiada do briefing tal e qual, inclusive com ponto e
vírgula ou quebra de linha no meio. O crédito de imagem (bloco com `data-credito`, `id="creditos"`
ou classe `creditos`) não é promessa e não entra na tabela, desde que a frase tenha cara de crédito (licença, autor,
fonte, título da obra). Frase ali dentro com R$, %, "garantia", "dias", "clientes", "nota", "grátis" e afins continua
exigindo linha: marcar um bloco como crédito não é porta dos fundos. Quando falta linha, o gate imprime a
linha pronta pra colar, por seção; a citação você preenche com o briefing, nunca com palavra sua.

No passo d a página ainda não existe, então o gate roda sem `index.html` e confere SÓ a tabela
contra o briefing (citação existe, não é PENDENTE, promessa não se apoia em "interpretação",
nenhum padrão de "Não afirmar" aparece nas frases). Ele diz: "página ainda não existe: conferi só a
tabela; rode de novo no passo f". A conferência completa, com a página, é a do passo f.

`node <dir-da-skill>/scripts/py.mjs gate-verdade.py --projeto <dir>`

**Sem cliente ainda:** a página MOSTRA só substitutos verificáveis (credencial, fotos reais do
espaço, endereço, horário, CNPJ, condição confirmada) e OCULTA o espaço do depoimento futuro
como `<section data-reservado="depoimentos" hidden>`, que não é placeholder porque ninguém vê.
Na tela, nada de "em breve depoimentos", estrela ou contador.

Grave `evidencias/copy.md` e registre (o JSON da etapa 3 leva `"sustentacao": "evidencias/sustentacao.md"`): `node <dir-da-skill>/scripts/py.mjs gate-etapas.py --projeto <dir> registrar 3 --arquivo evidencias/etapa-3.json`

## e. Construção

**Antes da primeira linha:** `node <dir-da-skill>/scripts/py.mjs gate-plano.py --projeto <dir>` verde.
A construção segue a ordem escolhida no PLANO, com os formatos de `references/secoes/`.

**Stack padrão: HTML + Tailwind compilado.** React só se o projeto destino já for React ou se
a página precisar de estado de verdade (calculadora, quiz, checkout em etapas). Nunca
`cdn.tailwindcss.com`.

`npx tailwindcss@3 -i _input.css -o tailwind-compiled.css --content ./index.html --minify`

1. **Construa SÓ o primeiro bloco (o hero) e olhe** antes de replicar o padrão:
   `node <dir-da-skill>/scripts/screenshot-prova.js "file://<dir>/index.html" <dir>/prova-hero --sem-identidade`
   Abra o PNG. Ele corresponde ao plano visual? Fica de pé ao lado da referência mais forte?
   Se não, corrija o hero agora: é o único ponto em que corrigir é barato.
   **Lente curta de gosto no herói (3.6.0, conselho, não trava; 3.6.1: UMA rodada, teto de 5 minutos):** monte a prancha com
   `node <dir-da-skill>/scripts/py.mjs gosto-heroi.py --projeto <dir> --heroi <dir>/prova-hero/prova-desktop.png --celular <dir>/prova-hero/prova-mobile.png`
   (sem o `--celular` a lente julga só o 1440 e deixa o celular sem olhar; no teste de aluno da 3.6.1 foi assim)
   e mande UM subagente `auditor` com o `auditoria/gosto-heroi/briefing.md` que o script escreveu. O teto de 5 minutos, até 4 chamadas
   (3.7.0) e a rodada única estão no prompt dele. Ele roda em segundo plano e **a construção não espera por ele**: siga para as imagens e as
   outras seções na mesma hora (no teste de aluno da 3.6.2 o herói só foi aprovado 512 s depois da primeira dobra, com a construção parada
   esperando a lente de 6,4 min). Quando ele devolver, grave a resposta em `auditoria/gosto-heroi/resultado.json`, rode
   `gosto-heroi.py --projeto <dir> --registrar` e aplique a mudança no herói.
   **A lente roda 1 vez e não volta.** Veredito "generico" ou "correto" cujo motivo é só do construtor (enquadramento,
   escala, tipografia) vira ajuste no hero antes de replicar o padrão, SEM segunda rodada. Veredito cujo motivo depende de
   material que só a cliente tem (foto real, logo, depoimento, autorização de imagem) vira PENDÊNCIA registrada
   (`evidencias/pendencias-do-heroi.md`, que entra em PENDÊNCIAS DECLARADAS da entrega) e também não roda de novo: o script
   recusa montar a lente uma segunda vez (saída 3). Não é reprovação nem volta de gate. Medido em 25/10: 4 a 6 min e 6 chamadas,
   e ela pegou na Justa Pena os 2 sinais que o auditor de 64 min deixou passar. Medido no teste de aluno da 3.6.0 (Studio
   Equilíbrio): 2 rodadas de 9,3 e 7,9 min, as duas "generico" pela mesma foto de banco; a segunda rodada custou 7,9 min para
   dizer o que a primeira já tinha dito.
2. **Imagens:** material real do cliente primeiro. Sem ele, banco com licença livre (Openverse
   pelo `scripts/assets-search.py "<tema em inglês>" --type photo`; se a Openverse não responder
   (conexão recusada, HTTP, resposta fora do formato), a busca, inclusive a de `--type openverse`, cai
   sozinha para a Wikimedia Commons e avisa qual rota respondeu; Pexels, com chave).
   **O Unsplash não abre por script** (o servidor responde HTTP 307 para robô, na busca e no
   download): só entra se alguém escolher a foto no navegador e passar o endereço. Escolhida pelo que as referências ensinaram (assunto, luz,
   enquadramento), nunca a primeira que aparece. **Escolha olhando a folha de contato, não
   abrindo resultado por resultado:** acrescente `--folha <dir>/prova/fotos.png` à busca
   (`node <dir-da-skill>/scripts/py.mjs assets-search.py "<tema em inglês>" --type photo -n 8 --folha <dir>/prova/fotos.png`)
   e abra o PNG: UMA imagem em grade com todas as miniaturas e o número de cada uma, o mesmo
   número da lista em texto (que traz a licença e o crédito). Registre cada uma em `imagens/LICENCAS.md`,
   na tabela com as colunas `Arquivo publicado | Origem | Autor | Título | Licença | Link da
   licença | Alteração | Pessoa identificável | Autorização de imagem | Aviso de ilustrativa`,
   uma linha também para o og-image. **Licença com nome, versão e link** ("CC BY-SA 3.0" com
   https://creativecommons.org/licenses/by-sa/3.0/; Unsplash e Pexels com o link da licença
   deles), e o crédito no rodapé repete autor, título, licença com versão e o link; versão
   alterada de CC BY-SA diz que segue a mesma licença. **Direito de imagem:** licença do
   fotógrafo não cobre a imagem de quem aparece; sem autorização das retratadas, prefira foto
   sem pessoa identificável (o espaço, o aparelho) ou ilustração própria. Na v4, a foto era de
   um estúdio real com duas pessoas identificáveis, o crédito vinha sem versão e sem link da
   licença, e o og-image saía sem "imagem ilustrativa"; o `gate-imagens.py` reprova os três. Foto que não é do cliente leva "imagem
   ilustrativa" e nunca pode sugerir ser o espaço ou a profissional dele. Arquivo e caixa na
   mesma proporção; WebP; `width` e `height`; `srcset` e `sizes` em TODA foto (não só no
   hero: a foto da sala de 1500 px exibida a 348 px custou 171 KiB no Lighthouse da v3);
   `loading="lazy"` abaixo da dobra; `fetchpriority="high"` no hero.
   **A foto bate com o público** do briefing (idade, perfil, roupa adequada), como registrado
   na tabela do plano visual, e **não contradiz o texto ao lado** (quem cuida na foto tem o mesmo
   gênero e papel da profissional nomeada). **Nenhuma foto nem cena repetida entre seções** e
   **nenhuma foto borrada** (nitidez de 100 ou mais); foto de banco com gente leva "imagem
   ilustrativa" visível na primeira tela, e a pessoa identificável sem autorização é aviso de
   tráfego real (`references/imagem.md`). **Logo de terceiro na cena reprova** (outro estúdio na parede,
   marca de fabricante legível, nome na roupa): amplie a foto 4x num recorte, procure, e
   retoque ou troque; o retoque vai escrito em `imagens/LICENCAS.md`. A legenda "imagem
   ilustrativa" fica colada na foto que ela descreve, dentro do mesmo card.
   **O crédito usa o título REAL da fonte** (o do endereço do Unsplash ou da Wikimedia) ou
   nenhum título entre aspas: a v5 publicou um título inventado (`gate-imagens.py`).
   **Público de pessoas se vê na página:** na primeira tela, em 1440 e em 390, aparece uma
   figura humana do público: foto real com autorização das retratadas ou ilustração própria
   (SVG desenhado para a página, no traço da identidade, com `data-figura="pessoa"`, mostrando
   o público nas situações reais da página). Imagem gerada por IA de pessoa fotorrealista não
   resolve. A v5 tinha só uma sala vazia e 7 desenhos de objeto para "mulheres de 35 a 60 com
   dor nas costas", e o auditor perguntou "cadê as pessoas?" (`gate-composicao.mjs --projeto`).
   **Desenho lê de primeira, sem o texto:** retângulos e retas alinhadas (planta baixa, mesa
   de linhas) leem como wireframe e reprovam; traço fino e destaque com pelo menos 3:1 contra
   o que está embaixo deles (o amarelo da v5 estava a 2,07:1).
3. **Movimento em CSS:** copie a base mínima de `references/receitas-de-movimento.md` inteira: `revelar`, `primeiraTela`, `jaPassou` e
   `observar`. Recorte de entrada (`clip-path`) vai no filho do alvo observado, nunca no próprio alvo. Produto físico com momento assinatura em 3
   seções: receita `produto-em-estados` (a mesma foto) ou, quando o produto muda de foto (cru, torrado, na xícara), a variante de 3 fotos dela com `data-assinatura-estado`. Entrada do hero, cada item revelado quando ELE entra na tela (gramática
   única de curva e duração) mais momentos próprios ligados ao conteúdo, hover e microinteração no botão, `prefers-reduced-motion` respeitado. Conteúdo
   nunca depende de animação para aparecer. **Revele só o que entra na tela:** nada de
   `setTimeout` que marca tudo como visível (na v4, 3 s depois da carga as 6 seções já estavam
   reveladas com a página parada no topo, e a visita chegava em tudo parado); o
   `gate-movimento.mjs` simula a visita e reprova. Grade de itens paralelos entra escalonada e cada
   caixa tem o próprio SVG animado; FAQ e fecho também têm movimento. **Revele por ITEM, não por
   grupo:** cada caixa, passo e pergunta revela quando ela mesma entra na tela; na v5, a 300 px/s
   no celular, a 3a situação, o 3o passo e duas perguntas chegavam já paradas. **Movimento
   reduzido desliga a rolagem suave** (`scroll-behavior: auto` dentro de
   `@media (prefers-reduced-motion: reduce)`).
   **Texto:** `text-wrap: balance` em h1, h2, h3 e título de card (na v4, os h3 dos passos ficaram com palavra sozinha em 768 e o h2 do fecho em 320), `text-wrap: pretty` em parágrafo e pergunta.
   **Botão no celular:** rótulo que cabe numa linha em 320 px e, abaixo de 768 px, barra fixa
   inferior depois do hero (ou botão repetido a cada 2 telas). **Ou botão no cabeçalho ou barra
   fixa, nunca os dois:** o que é fixo soma até 15% da tela em 390 e 320; no máximo 1 botão de
   ação visível por tela (a barra some quando há botão da página à vista) e nenhum botão encostado
   ou coberto pela barra. Na v4 eram 152 px fixos (18% em 390, 28% em 320), 3 botões na mesma tela
   e a barra cobrindo o botão de "Duas formas". **Topo do celular na área que a pessoa vê** (390x664: a tela de 844
   menos as barras do Safari; 360x616 no Android): manchete inteira, texto de apoio inteiro e o botão principal a 8 px ou mais do pé, e a
   foto com 35% dessa área (3.6.1: tolerância de 0,5 ponto no limite, 34,9% passa). Quando não cabem os três e a foto, o texto ganha: a foto pode cair até 20%; abaixo disso, encurte a manchete
   (`gate-responsivo.mjs --so-primeira-tela` mede só isso). A mesma regra vale em 320x568 (3.6.1), que não tem área visível medida e mede
   contra a tela cheia: foto de 21% com o texto ocupando o resto passa. **Botão do herói em 320x568 (3.6.2):** até 12 px abaixo da dobra passa com
   aviso (no teste de aluno da 3.6.1 reprovou duas vezes, a 10 px e a 1 px); em 390 (844 e 664), 360, 430 e no desktop o botão cortado reprova como sempre.
   **A dobra do celular é uma janela só (3.6.2):** o gate mede 390x664 e `gate-responsivo.mjs --url <url> --so-primeira-tela --salvar-dobra <dir>/prints`
   grava o print dessa MESMA janela (`dobra-390x664.png`, `dobra-360x616.png`, `dobra-375x553.png`, dpr 2) e, desde a 3.7.0, a dobra do desktop
   (`dobra-1440x900.png`, dpr 1), a que a lente do herói pede em 1440. Esse é o print da dobra. Nunca recorte as primeiras
   linhas do print de página inteira em 390x844: o layout muda com a altura da janela e o botão aparece cortado onde o aparelho não corta (no teste de aluno da 3.6.1
   o recorte de 663 linhas mostrava o botão cortado e a janela medida o tinha 34 px acima do pé). Quando o layout de 844 passa da área visível o gate avisa. Na v7 a foto quadrada pôs o botão 146 px abaixo da dobra no iPhone, e na Torra
   Clara o apoio ficou depois do botão, fora da primeira tela; os dois passaram no gate antigo, que media contra a janela cheia (na v4:
   134 px de foto em 390 e nenhum em 320, com o rosto cortado na dobra). A barra escondida leva
   `visibility: hidden` além do `translate`: só deslocada, ela aparece no print de página
   inteira logo abaixo da primeira tela, por cima da foto (medido na v4).
   **Peso:** fonte só nos pesos e estilos usados (itálico de 144 KiB para 3 palavras foi achado
   da v3); CSS em linha na publicação (`montar-dist.py --css-em-linha`).
   **Baixar a fonte:** `node <dir-da-skill>/scripts/baixar-fontes.mjs --familia "Bricolage Grotesque" --pesos 400,700 --saida fonts`
   baixa do Google Fonts só o subconjunto latino em woff2 (um arquivo variável quando a família tem eixo de peso, senão um
   por peso), grava em `fonts/` e imprime o `@font-face` pronto, com `font-display: swap` e o `url()` relativo. Cole no CSS,
   dê `<link rel="preload" as="font" type="font/woff2" crossorigin>` à fonte do título e liste só os pesos que a página usa.
   Sem internet ele diz qual endereço não respondeu e não deixa arquivo pela metade.
3b. **Padrão da v7 na construção** (cada item custou retrabalho): a animação de cada seção sai
   do repertório (`references/receitas-de-movimento.md`, com a página `references/receitas/demo.html`
   para ver cada uma andando) ou declara `criação nova: <motivo>` no PLANO.
   Opcional, só quando a peça principal reage à pessoa ou o topo pede fundo vivo: Motion e Paper Shaders (`references/bibliotecas-de-movimento.md`). O momento assinatura do plano
   aparece nas seções que ele listou; cada seção tem esqueleto, celular e animação próprios
   (`references/ritmo-e-animacao.md`); assimetria pedida no plano leva `data-assimetrico="motivo"`
   no contêiner (o `gate-simetria.mjs` a trata como aviso); carrossel no celular é composição, com
   `overflow-x: auto` e `scroll-snap-type`, e a página sem rolagem lateral; altura de layout em
   `--vh` medido (`references/vh-estavel.md`); sticky num grid que termina antes do bloco de
   largura total (`references/sticky-e-sobreposicao.md`); texto dividido em linhas sem `span`
   interno e `li > span` em CSS (`references/texto-em-linhas.md`).
4. **Identidade da página** (bloqueia, com ou sem deploy): `<title>` próprio, meta description,
   favicon PNG quadrado e `apple-touch-icon`, `og:title`, `og:description` e `og:image`.
   Favicon: recorte quadrado primeiro, depois redimensione. **O ícone é a identidade ATUAL:** o
   plano declara `Ícone do site: <motivo>`, o motivo é desenhado em `icones/icone.svg` (com o
   mesmo `data-motivo`, e a página desenha esse motivo em algum `data-desenho`: **copie a frase do motivo, letra por letra, para dentro do
   `data-desenho` do SVG que o desenha** (pode vir no meio de uma descrição maior; palavra trocada não vale)) e os PNG saem de
   `node <dir-da-skill>/scripts/gerar-icones.mjs --projeto <dir>`. Ele grava `favicon.png` (32x32) e `apple-touch-icon.png` (180x180) na RAIZ do projeto,
   não em `icones/` (lá ficam só o SVG e o registro), e imprime as duas linhas de `<link>` prontas; cole no `<head>`, com estes nomes:
   `<link rel="icon" type="image/png" sizes="32x32" href="/favicon.png">` e
   `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">`. **A og:image sai de um comando** (1200x630, o título, a foto e a
   faixa "Imagem ilustrativa" quando a foto é de banco, com a fonte da marca de `fonts/`; sem fonte, usa a do sistema e diz que é reserva):
   `node <dir-da-skill>/scripts/gerar-og-image.mjs --projeto <dir> --titulo "<título>" --foto imagens/hero.jpg --ilustrativa --fonte fonts/<fonte-do-título> --cor-fundo "<fundo da paleta>" --cor-texto "<texto da paleta>"`.
   O `--fonte` é a fonte do TÍTULO (a do corpo costuma vir antes em ordem alfabética, e é a que o padrão pegaria) e `--cor-fundo` e `--cor-texto` saem da paleta
   do `plano-visual.md`; sem elas o script usa um verde escuro e um off-white que não são da marca e escreve ATENÇÃO na saída: leia o aviso e rode de novo.
   A v5 publicou o favicon da v3
   (md5 igual), com um motivo que a página já tinha abandonado. Se o motivo do ícone mudar aqui, o `plano-visual.md` muda e os registros dele caem (ver o aviso do passo c): refaça
   na ordem que a mensagem do gate mostra.
5. **Fora do domínio final, a página nasce `noindex`:** `<meta name="robots" content="noindex,
   nofollow">`, `robots.txt` com `Disallow: /`, sem sitemap, `canonical` apontando para o site
   do cliente quando existir. Com a URL final do domínio isso se inverte (passo f, `gerar-seo.py` e `gate-seo.py`): sai o `noindex`, o `robots.txt`
   libera o site e aponta o `sitemap.xml`, e o `canonical` é a URL final.
6. **Rodapé com identificação** (nome, contato e o que o cliente confirmou) e todo botão com
   destino real. WhatsApp sem número é pendência declarada, e a página não recebe tráfego.
   **Quem é o dono ou a profissional aparece no corpo**, quando o briefing nomeia (com o que o
   briefing permite dizer, sem inventar credencial); na v5 a fisioterapeuta só estava no rodapé.
7. **Rastreamento, se o PLANO pediu:** o snippet de `references/rastreamento.md` no fim do
   `<head>`, com os IDs vazios no `window.RASTREIO` até o aluno preencher, e o `data-evento`
   em cada link de WhatsApp (`clique_whatsapp`), no botão principal (`clique_cta`) e em cada
   formulário (`envio_formulario`).
8. **Nenhum comentário interno no HTML publicado** (`<!-- -->`, `//` e `/* */` em script e
   style; só o aviso de licença `/*! */` passa): a v5 publicou o histórico da construção num
   comentário do script.
9. **SEO no HTML cru (o `gate-seo.py` do passo f mede, 3.8.0).** O texto da página está no HTML e não nasce de JavaScript: no mínimo
   300 palavras visíveis (SPA com `<div id="root">` vazio reprova; pré-renderize). `<html lang>`, `<title>` de 15 a 65 caracteres, meta
   description de 70 a 160, um só `<h1>` e títulos que descem um nível por vez. `canonical` e `og:image` absolutos (`https://`) no domínio final.
   JSON-LD válido (Organization, Product, FAQPage) que só repete o que a página mostra: a pergunta do FAQ e o preço da oferta estão escritos no texto.
   Toda `<img>` com `alt`, `width` e `height`; logo e foto em arquivo, nunca o mesmo base64 repetido. Vídeo com autoplay acima de 1 MB leva
   `preload="none"`. Página com formulário leva link de privacidade. Medido em 27/10/2026 em duas páginas reais (SEO 83 e SEO 66).

Grave `evidencias/etapa-4.json` e registre: `node <dir-da-skill>/scripts/py.mjs gate-etapas.py --projeto <dir> registrar 4 --arquivo evidencias/etapa-4.json`

## f. Gates mecânicos

Sirva com compressão (medir sem gzip inverte o resultado) e mate o servidor no fim:
`node <dir-da-skill>/scripts/py.mjs servidor-gzip.py <dir> 0`
A porta `0` pede ao sistema uma porta livre, então o servidor nunca cai na página de outro projeto (no teste de aluno da 3.6.1 uma porta
fixa no exemplo capturou a página de outra sessão e a prova saiu do projeto errado). Ele imprime a linha `URL: http://127.0.0.1:<porta>/`:
essa é a ÚNICA URL certa e entra onde os comandos abaixo dizem `<url>`; nunca digite uma porta de cabeça. Se você pedir uma porta e ela estiver ocupada
(outra sessão na máquina), ele escolhe outra, avisa (porta ocupada) e imprime a URL do mesmo jeito. Antes do primeiro gate, abra a `<url>` e confira
o título da página: é a do seu projeto? O `rodar-gates.mjs` já faz isso sozinho (um servidor em porta livre por gate) e, se o servidor de um gate cair no meio,
sobe outro e repete esse gate uma vez, dizendo isso. Gate de navegador que diz `servidor fora do ar em <url>` (saída 3) não opinou sobre a
página: o servidor caiu. Suba de novo, com a URL que ele imprimir, e repita o gate; a saída 3 não é reprovação da página. O `montar-dist.py`
mantém a pasta `dist/` (sem apagá-la), grava só o arquivo cujo conteúdo mudou e avisa "dist refeita": um servidor que serve essa pasta segue no ar e
entrega a versão nova (confira que ele continua de pé antes de rodar os gates). Ele registra o hash do conteúdo em `gates/_dist-hash.json`: remontar a
dist com o conteúdo igual não deixa captura nem medida "velha"; só conteúdo diferente deixa (o pacote do auditor e o `gate-relatorio.py` julgam pelo hash,
e sem o registro voltam à data do arquivo).

**Caminho padrão: um comando só, todos os gates em paralelo.**
`node <dir-da-skill>/scripts/rodar-gates.mjs --projeto <dir>`

**Com `Domínio final: https://...` no PLANO (3.8.0), rode antes o `gerar-seo.py`** (o comando está na lista abaixo, na pasta do projeto): o comando único roda o gate
de SEO em modo domínio e reprova a página sem `robots.txt`, `sitemap.xml` e `404.html`.

**Rode em primeiro plano, com tempo-limite de 10 minutos (no Bash, `timeout: 600000`). Nunca em segundo plano com laço de espera.** A rodada completa leva de
1 a 5 minutos (o gate de movimento sozinho leva de 3 a 4). O Bash corta qualquer comando em 120 s quando ninguém passa o tempo-limite. Foi assim que um
construtor caiu em 65 laços de espera (`until`, `for i in $(seq ...)`, `sleep`): 102,7 min numa página real. Espere o comando voltar e leia o relatório inteiro.
Se ele estourar os 10 minutos, algum gate travou: rode `--so <gate>` para achar qual, em vez de subir o limite.
Ele monta a `dist/`, serve cada gate de tela numa porta própria (com compressão), roda os gates
abaixo juntos (teto de navegadores pela máquina; `--paralelo N` muda), grava a saída de cada um em
`gates/<nome>-r<N>.txt` e imprime UM relatório: PASSA ou REPROVA por gate, o tempo de cada um, a
mensagem de falha inteira e o total. Sai com 1 se qualquer gate reprova. Não substitui nem afrouxa
gate nenhum: chama os mesmos scripts, com os mesmos argumentos listados abaixo. O fluxo:
1. rode tudo e leia o relatório consolidado inteiro, até o fim; cada gate que reprova termina com UMA linha `Conserto: ...` que diz o que mudar (leia essa linha primeiro);
2. corrija TUDO o que reprovou, de todos os gates, antes de rodar de novo (um gate por vez foi o que custou 37 min);
3. rode só os que reprovaram: `node <dir-da-skill>/scripts/rodar-gates.mjs --projeto <dir> --reprovados` (ou `--so texto,ritmo`);
4. repita 2 e 3 até passar, e no fim faça UMA rodada completa (o comando sem `--so` nem `--reprovados`): correção de um gate pode ter quebrado outro;
5. a rodada completa já registra sozinha o exit REAL de cada gate na wave (`wave.py gates-lote`, uma chamada, nada digitado); `--sem-registrar` desliga.
6. **Gate de movimento só onde importa (3.7.0).** Ele roda na PRIMEIRA rodada completa e na rodada final (passo h). Nas rodadas completas do meio
   (o fim do passo f, as do passo g), acrescente `--sem-movimento`: o gate é pulado quando a animação não mudou desde a última vez em que ele
   passou (o HTML da dist sem o texto, o CSS e o JS iguais; copy corrigida e imagem trocada não contam) e roda sozinho quando ela mudou. O pulo
   fica marcado na wave e a etapa 5 recusa a entrega com a marca: a rodada final roda SEM a flag. No teste de aluno da 3.6.2 o movimento rodou
   em 5 rodadas completas, cerca de 150 s cada; com a flag, 3 delas pulam.
   Rodada parcial (`--so`, `--reprovados`) não registra. O comando não aprova nada: só grava o exit que cada gate devolveu. Fica à mão o `uso-ferramentas`
   (registro de uso, não gate de tela). O `provar.mjs` do passo g registra a `identidade`.
Gate que reprova só com a máquina cheia (a medida de tempo da barra fixa ou da animação muda com a carga) se confirma
sozinho: `--so <gate> --paralelo 1`, ou `--confirmar-sozinho` na rodada, que roda de novo, isolado, cada gate de navegador
que reprovou e adota o veredito isolado (o do modo em série), avisando no relatório quando ficou INSTÁVEL.
**Cache por conteúdo.** Gate que PASSOU e cujo insumo não mudou (hash do conteúdo da `dist/`, do projeto, dos argumentos, dos scripts da skill e do
ambiente) devolve o laudo de então sem rodar de novo, e o relatório diz "cache" e quanto tempo poupou. Só o que passou entra no cache (reprovação nunca
entra e roda de novo na rodada seguinte); página servida por você (`--url`) não entra. Corrigiu só evidência, ou repetiu a rodada sem mudar a página:
os gates de tela voltam do cache e só rodam os que leem o que você mexeu. O relatório diz, em cada gate que rodou, o que mudou desde o último PASSA (a dist, o projeto, os scripts, o ambiente ou os argumentos). `--explicar-cache` mostra isso sem rodar gate nenhum: confira ali que o gate de movimento acerta o cache quando HTML, CSS e JS não mudaram. `--sem-cache` roda tudo de novo (use depois de atualizar o Python, o Pillow ou o Chromium, ou quando a página lê algo de fora, como fonte ou imagem de um site).
Negócio de produto físico: `--produto-fisico`. Gates opcionais, que dependem de passos anteriores:
`--com animacao` (depois do `anim.mjs` e da prancha), `--com video --publico <dir>`, `--com sobreposicao --fixo "<sel>" --contra "<sel>"`.

Os comandos individuais ficam como referência (e para rodar um gate sozinho). Rode cada gate e registre o exit REAL na wave:

`node <dir-da-skill>/scripts/py.mjs gate-sem-kicker.py <dir>/index.html` (kicker, 01/02/03, número gigante)
`node <dir-da-skill>/scripts/py.mjs gate-classes-mortas.py --projeto <dir>` (classe que não existe no CSS)
`node <dir-da-skill>/scripts/gate-responsivo.mjs --url <url>` (12 telas e 3 primeiras telas visíveis; `--so-primeira-tela` mede só o topo do celular, para consertar rápido)
`node <dir-da-skill>/scripts/gate-oclusao.mjs --url <url>` (texto coberto, cortado ou com uma linha recortada por clip-path)
`node <dir-da-skill>/scripts/gate-simetria.mjs --url <url>` (itens paralelos em caixas iguais, passos fora da coluna ao lado do título, colunas que terminam juntas, título com título nos cards vizinhos com 4 px de folga, conteúdo interno sem buraco, texto das caixas na mesma faixa de linhas e passos em caixas)

**Limite de colunas desbalanceadas (`gate-simetria.mjs`): 80 px.** Para cada filho de um grid ou flex em linha, a base
é a base da caixa (se ele tem fundo, borda ou sombra) ou o fim do último texto ou ilustração visível dentro dele. Dois
filhos lado a lado não podem terminar com mais de 80 px de diferença entre as bases. A falha diz qual elemento mediu em
cada coluna e onde terminou (`último texto p.fatos, termina em y 812` contra `base da caixa figure.foto, termina em y
893`). Se a coluna de texto termina antes, prenda o último bloco ao rodapé (`margin-top: auto` com o grid esticado) ou
estique a foto até a mesma altura; se a assimetria é pedida no plano, declare `data-assimetrico="motivo"`.
`node <dir-da-skill>/scripts/gate-texto.mjs --url <url>` (viúva em título e subtítulo, de h1 a h4, dt e summary, e em parágrafo na fonte do título ou dentro de caixa, em 7 telas de 320 a 1440; item em minúscula; itálico colorido repetido)
`node <dir-da-skill>/scripts/gate-composicao.mjs --url <url> --projeto <dir>` (mais de 2 seções seguidas com o mesmo esqueleto, desenho sem `data-desenho`, ícone de biblioteca ou repetido, desenho que lê como wireframe, linha do tempo que passa do último marco, nenhuma pessoa na primeira tela para público de pessoas, destaque abaixo de 3:1)
Negócio de produto físico (móveis, comida, imóvel, moda, obra, carro): acrescente `--produto-fisico` ao comando acima. Se o momento assinatura estiver só em desenho, o gate AVISA (não reprova) que ele deve ser foto real do produto, receita `foto-que-se-monta`.
`node <dir-da-skill>/scripts/gate-movimento.mjs --url <url>` (visita de 8 s parada no topo e depois rolagem: animação que roda fora da tela reprova, pelo menos 2 seções animam ao chegar, nenhum item chega parado numa rolagem de 300 px/s em 1440, 390 e 320, e, com movimento reduzido, nenhuma animação em curso acima de 0,2 s nem rolagem suave; texto invisível parado no topo por 4 s, na tela durante a visita ou acima da tela depois de um salto até o fim reprova: receita-base `observar`, com `primeiraTela` e `jaPassou`; `--so-visibilidade` roda só essas provas)
`node <dir-da-skill>/scripts/py.mjs gate-verdade.py --projeto <dir>` (promessa com linha do briefing, metas incluídas, e o dono nomeado no briefing no corpo da página)
`node <dir-da-skill>/scripts/py.mjs gate-imagens.py --projeto <dir> --url <url>` (licença com versão e link, crédito no HTML com o título real da fonte, aviso no og-image; foto repetida entre seções por pHash e origem (a sequência do momento assinatura com `data-assinatura-estado="1"`, `"2"`, `"3"` é a exceção para fotos diferentes), nitidez abaixo de 100, "imagem ilustrativa" e 60% de foto na primeira tela medidos no navegador; pessoa identificável de banco é aviso de tráfego real, e `--trafego-real` a reprova)
`node <dir-da-skill>/scripts/gate-ritmo.mjs --url <url>` (duas seções vizinhas com o mesmo esqueleto e mais de 1 "título centralizado + cartões")
O `secoes.json` sai da tabela "Composição por seção" do PLANO, sem escrever à mão:
`node <dir-da-skill>/scripts/py.mjs plano-para-secoes.py --projeto <dir> --html index.html --saida <dir>/prova/anim/secoes.json`.
Ele infere o nome, o título, o tipo (`assinatura-em-tres-estados` vira `assinatura`), o modo (`heroi` para
`abertura-do-topo`, `rolagem` para a assinatura em "estado 2"), o clique da FAQ (`<seletor> summary`) e o seletor de cada
seção (`#id` ou a primeira classe, pela ordem, só quando o HTML tem o mesmo número de `<section>` que a tabela). O que não
dá para inferir sai como `PREENCHER: ...` e o `anim.mjs` se recusa a rodar até você trocar; carrossel no celular vira aviso
(acrescente `rolarHorizontal`). Exemplo completo, gerado do PLANO do Ateliê Veio:

```json
[
 {"nome": "01-primeira-dobra", "seletor": ".heroi", "titulo": "Primeira dobra", "tipo": "abertura-do-topo", "modo": "heroi"},
 {"nome": "04-depoimentos", "seletor": "#depoimentos", "titulo": "Depoimentos", "tipo": "revelar-ao-entrar"},
 {"nome": "06-como-funciona", "seletor": "#como-funciona", "titulo": "Como funciona", "tipo": "assinatura", "modo": "rolagem"},
 {"nome": "08-duvidas", "seletor": "#duvidas", "titulo": "Dúvidas", "tipo": "pergunta-que-abre", "clique": "#duvidas summary"},
 {"nome": "09-fecho", "seletor": "#fecho", "titulo": "Fecho", "tipo": "assinatura"}
]
```

`node <dir-da-skill>/scripts/anim.mjs --url <url> --saida <dir>/prova/anim --secoes <dir>/prova/anim/secoes.json` e `node <dir-da-skill>/scripts/py.mjs prancha.py --pasta <dir>/prova/anim --secoes <dir>/prova/anim/secoes.json` (3 quadros por seção em 1440 e 390 e a prancha com a porcentagem de pixels que mudou; abra as pranchas; o `provar.mjs` do passo g roda os dois, junto das outras provas de tela). **Mudou a `dist/` depois e a animação precisa refazer?** `node <dir-da-skill>/scripts/provar.mjs --projeto <dir> --so animacao` (3.6.2): remonta a dist, serve numa porta livre e roda o `anim.mjs` e a prancha, sem digitar porta nem refazer prints e vídeo (`--so prints,video` faz o contrário)
`node <dir-da-skill>/scripts/py.mjs gate-animacao.py --pasta <dir>/prova/anim --plano <dir>/PLANO.md` (menos de 2% de pixels mudando entre início e fim, mais de 2 seções com o mesmo tipo, menos pranchas que linhas da tabela do plano)
`node <dir-da-skill>/scripts/sobreposicao.mjs --url <url> --fixo "<seletor do sticky>" --contra "<seletor do bloco largo>"` (um para cada elemento sticky que divide grid com bloco de largura total: 0 px² em 1024 a 1920.
**Página sem elemento sticky nem fixo: o gate não se aplica e não roda** (sem `--com sobreposicao` o `rodar-gates.mjs` também não o chama);
confirme com `grep -nE "position: *(sticky|fixed)" <dir>/dist/index.html <dir>/dist/*.css` (vazio = sem elemento fixo) e escreva na wave
"sobreposição: não se aplica, a página não tem elemento sticky nem fixo" em vez de inventar um seletor)
`node <dir-da-skill>/scripts/py.mjs montar-dist.py --projeto <dir> --css-em-linha` e `node <dir-da-skill>/scripts/py.mjs gate-publicacao.py --dist <dir>/dist` (só o que é página vai para o ar, sem comentário interno, e ícones gerados do `icones/icone.svg` do motivo do plano)
`node <dir-da-skill>/scripts/py.mjs gate-rastreamento.py --dist <dir>/dist --plano <dir>/PLANO.md` (pixel e eventos que o plano pediu; passa direto com `Pixel pedido: nenhum`)
`node <dir-da-skill>/scripts/py.mjs gerar-seo.py --dist <dir> --url-final <https://dominio-final>` (**antes do gate de SEO, só quando o PLANO tem `Domínio final: https://...`.** Cria o `robots.txt` liberado, o `sitemap.xml` e o `404.html` que ainda não existem e nunca sobrescreve: imprime o que pulou. Rode na pasta do PROJETO (`<dir>`, onde está o `index.html`) e não em `dist/`: o `montar-dist.py` copia os três para a `dist/` e apaga da `dist/` o que o projeto não tem. Página em subcaminho, como `/sobrai/`: `--raiz <pasta do site principal>`. O `404.html` é o que faz a hospedagem responder 404 a uma URL inexistente em vez de devolver a home com 200)
`node <dir-da-skill>/scripts/py.mjs gate-seo.py --dist <dir>/dist --plano <dir>/PLANO.md` (o que um buscador, um buscador de IA e um link compartilhado leem sem JavaScript: 300 palavras ou mais no HTML cru, `lang`, `title`, meta description, `canonical`, `og:image`, um só `h1`, JSON-LD que bate com o texto, imagem com `alt` e medidas, data URI, peso, `robots.txt`, `sitemap.xml` e `404.html`. Em modo prévia (a linha `Domínio final:` do PLANO diz `a definir`) o que só existe no domínio vira linha `PENDÊNCIA:` e o `noindex` passa. Em modo domínio (`Domínio final: https://...`) tudo reprova. O resultado entra na linha `SEO:` do bloco da entrega)
`node <dir-da-skill>/scripts/py.mjs gate-plano.py --projeto <dir>` (o plano continua aprovado depois das correções)
`node <dir-da-skill>/scripts/screenshot-prova.js <url> <dir>/prova --click "<seletor do botão>"` (identidade, scrollY 0, clique; o `provar.mjs` do passo g faz isto e registra a `identidade` na wave com o exit real)
`node <dir-da-skill>/scripts/py.mjs uso-ferramentas.py --projeto <dir> registrar Playwright --arquivo prova/prova-desktop.png --detalhe "prova de tela lida"`
`node <dir-da-skill>/scripts/py.mjs uso-ferramentas.py --projeto <dir> checar --caminho criar`
`node <dir-da-skill>/scripts/py.mjs gate-referencias.py --projeto <dir>`
`node <dir-da-skill>/scripts/py.mjs wave.py --projeto <dir> gate <nome> --exit <0|1> --detalhe "<o que o gate imprimiu>"`
(nomes: `sem-kicker`, `classes-mortas`, `responsivo`, `oclusao`, `identidade`, `uso-ferramentas`, `referencias`, `simetria`, `texto`, `verdade`, `publicacao`, `movimento`, `composicao`, `imagens`, `plano`, `rastreamento`, `seo`, `ritmo`, `animacao`)

O `gate-responsivo.mjs` também reprova botão em mais de uma linha até 768 px e trecho de mais de
2 telas sem botão no celular. Rode os gates de tela contra a `dist/` servida (é o que vai para o ar).

Página com vídeo: `node <dir-da-skill>/scripts/gate-video.mjs --url <url> --publico <dir>` (exige ffmpeg).

Conferências que nenhum script faz sozinho, e que a lente content-auditor cobra:
- `grep` de travessão (U+2014 e U+2013) em todo arquivo da página: zero
- contato dígito por dígito em todo `tel:` e `wa.me`
- diff de claims: cada frase, cada FOTO (o que ela mostra contra o título ao lado), cada campo
  do JSON-LD e cada alt contra o briefing
- comentário no código que afirma comportamento ("fica sólido", "aparece") só depois de medido
- edição por script com `assert` da troca e medida no navegador: build verde não prova pixel
- **edição por script e gates na mesma linha: ligue com `&&`, nunca com `;` nem em linhas soltas.** Se o `assert` da troca falha, o `&&` para ali; sem ele os gates rodam em cima da página velha e a rodada inteira (minutos) mede o que você já tinha. Ex.: `python edita.py && bash gates-todos.sh`

Lighthouse quando houver Chromium (pendência declarada quando não houver). SEO abaixo de 90
sob `noindex` é esperado se a única auditoria reprovada for `is-crawlable`.

## g. Auditores

As 9 lentes de `references/auditores.md` (as 8 de sempre mais a `comparacao-referencias`, que
põe a página ao lado das referências mais fortes do passo b) são CRITÉRIOS. **A rodada é UM
subagente auditor independente que as percorre numa passada só** e devolve um bloco por lente.
Uma lente por subagente é modo opcional, só se a pessoa pedir auditoria profunda.

**Checklist do pacote, obrigatório (A33): o briefing reflete o último pedido da pessoa?** Antes de chamar o auditor, releia o
`evidencias/briefing.md` contra o que foi pedido POR ÚLTIMO e responda `--briefing-reflete-pedido sim|nao` (sem a resposta, ou com
`nao`, o pacote fica incompleto). Se você registra os pedidos em `evidencias/pedidos.md` (um por linha, o arquivo é tocado a cada
pedido novo), a data decide: briefing mais antigo que o último pedido dá AVISO e a pergunta é dispensada. Motivo: no teste real o
cliente mudou o pedido no meio e o auditor conferiu a página contra um briefing velho.

**Briefing pronto, com orçamento (3.7.0).** O `pacote-auditoria.py` grava `auditoria/briefing-do-auditor.md`: cole-o no prompt do
auditor. Ele traz os caminhos do pacote e o teto rígido (rodada 1: 8 minutos e 12 chamadas de ferramenta; rodada 2, a conferência:
3 minutos e 4 chamadas). Na rodada 1 ele manda não capturar nada (o pacote já traz prints, pranchas do vídeo, laudos dos gates,
briefing, PLANO e HTML), dá o roteiro de leitura, diz lente por lente qual gate verde a cobre (com o laudo) e manda procurar só o
que o gate não mede: hierarquia, gosto, coerência com o briefing e cara de IA. O que não deu tempo volta "não verificado". Informe
a duração e as chamadas no `wave.py registrar-lote` (`--duracao-min`, `--chamadas`); o `wave.py rodada` avisa se passou. (A auditoria
real levou 51 minutos e 113 chamadas sem teto; no teste de aluno da 3.6.2, com o teto antigo de 15 minutos, a rodada 1 levou 758 s e
21 chamadas e a rodada 2, 662 s e 10 chamadas.)

**Antes de chamar o auditor, junte o pacote de evidência UMA vez** (ele não captura as telas de
novo). Gere o que ainda não existir e confira:

1. **A prova de tela, de uma vez, duas por vez:** `node <dir-da-skill>/scripts/provar.mjs --projeto <dir> --click "<seletor do botão>"`. Ele serve a `dist/`
   e roda ao mesmo tempo (no máximo 2 navegadores) os prints com 360 e 320, o vídeo de rolagem (desktop e celular juntos) e os quadros de animação com a
   prancha: de 1 a 2 minutos contra 3 a 4 em fila. Rode em primeiro plano, com tempo-limite de 10 minutos (`timeout: 600000`), nunca em segundo plano com laço
   de espera. Sem `prova/anim/secoes.json` a animação é PULADA, dizendo como gerar (`plano-para-secoes.py`); `--sem-anim` pula de propósito. Ele grava a
   `identidade` na wave com o exit real. Os comandos de uma prova só continuam valendo, um a um:
   - Prints: `node <dir-da-skill>/scripts/screenshot-prova.js <url> <dir>/provas --com-360 --com-320` (os gates do passo f já geram parte).
   - Vídeo de prova: `node <dir-da-skill>/scripts/gravar-video.js <url> --saida <dir>/videos` (passo h, item 3b, que reaproveita estes arquivos).
2. `node <dir-da-skill>/scripts/py.mjs pacote-auditoria.py --projeto <dir> --url <url>` `--briefing-reflete-pedido sim|nao`

O pacote tem: a URL, a `dist/`, o briefing (`evidencias/briefing.md`), o `PLANO.md`, a tabela de
sustentação, a pasta `referencias/` (síntese e `*-dobra.png`), as capturas dos gates
(`prova-desktop.png` e `prova-mobile.png`) e as pranchas do vídeo (`prancha-desktop.png` e
`prancha-mobile.png`). O script lista o que achou e o que falta, avisa se a captura foi feita com OUTRO conteúdo de `dist/` (julga pelo hash do conteúdo:
remontar a dist igual não deixa nada velho) e sai 1 se faltar item obrigatório: sem pacote completo, não chame o auditor.

O auditor é um subagente independente (Agent ou Task com o tipo `auditor`, ou um subagente comum com o
mandato de refutar): recebe o pacote (`auditoria/pacote.json`) e as preferências, e nunca o
histórico da construção. Cada lente se registra com `--origem subagente`, uma por lente (as 9
notas e vereditos), com o veredito que o auditor deu.
**Nota de autoavaliação não libera entrega:** sem subagente, a checagem em sequência serve para
achar e corrigir defeito, mas fica registrada com `--origem autoavaliacao` e o `wave.py rodada`
responde AUDITORIA INDEPENDENTE PENDENTE até uma rodada de outra sessão (sem o histórico, com
`--origem sessao-independente`) ou de outra pessoa (`--origem pessoa`). Na v3, a autoavaliação
deu média 7,78 e "tells 0"; o auditor independente deu 5,5 e cinco achados graves.

`node <dir-da-skill>/scripts/py.mjs wave.py --projeto <dir> registrar <lente> --veredito <aprovado|reprovado> --nota <0-10> --origem <subagente|sessao-independente|pessoa|autoavaliacao> --achados "<o que olhou e achou>"`
**As 9 lentes de uma vez, sem digitar:** salve a resposta do auditor (os blocos do schema, soltos entre fences ou em lista) em `auditoria/resposta-rodada-1.json` e rode
`node <dir-da-skill>/scripts/py.mjs wave.py --projeto <dir> registrar-lote --arquivo auditoria/resposta-rodada-1.json --origem subagente --duracao-min <min> --chamadas <n>`.
É tudo ou nada: bloco que o `registrar` recusaria, lente repetida ou lente "não verificada" derrubam o lote inteiro e nada é gravado. Ele conta os críticos e os altos
que o auditor escreveu; CONFIRME cada um (refute o achado) antes de passar os números ao `wave.py rodada`.
A `comparacao-referencias` responde também, com `--gosto bonito|correto`, a pergunta do dono
depois da SobrAI (9,05 nas lentes e "que página FEIA"): **isso é bonito ou só está correto?**
"correto" não aprova e a rodada não entrega: corrija os eixos abaixo das referências (`--eixos-abaixo`); sem resposta, a rodada também não entrega.
`node <dir-da-skill>/scripts/py.mjs wave.py --projeto <dir> checar`
   **Correção depois da rodada 2 (3.5.9):** se a conferência fechou em NÃO ENTREGAR e você corrigiu o achado, em sessão não interativa
   (ninguém para autorizar a rodada extra) a regra é: feche em NÃO ENTREGAR, liste na entrega cada correção feita depois do
   ciclo (achado, o que mudou, a medida do conserto) e peça a rodada extra por escrito; nota de autoavaliação não libera.
   Mudança GRANDE pedida pelo dono ENTRE as rodadas reabre a rodada 1: `node <dir-da-skill>/scripts/py.mjs wave.py --projeto <dir> reabrir --motivo "<o que o dono pediu>"`
   (uma vez por ciclo, registrada; lentes e gates recomeçam). Detalhe em `references/auditores.md`.
`node <dir-da-skill>/scripts/py.mjs wave.py --projeto <dir> rodada --criticos <N> --altos <N> --pendencias-do-usuario <N> --regressoes <N>`

**Regressão trivial não fecha o ciclo (3.6.1).** No teste de aluno da 3.6.0 o ciclo fechou em NÃO ENTREGAR por uma regressão de 1 minuto
(o crédito de 4 fotos que saíram da página continuava no rodapé) e a etapa g levou 41 min. Regressão é "trivial" quando as TRÊS valem:
(1) um gate do catálogo a pega (crédito de foto no `imagens`, folga de 2 px no `responsivo`); (2) esse gate passa depois do conserto, com
registro na wave posterior à auditoria; (3) ela não é achado crítico nem alto do auditor. Nesse caso: conserte, rode SÓ aquele gate com
`node <dir-da-skill>/scripts/rodar-gates.mjs --projeto <dir> --so <gate> --registrar-conserto` (ou `--reprovados --registrar-conserto`) e feche a rodada com
`--regressoes <N> --regressao-trivial <gate>:<medio|baixo>` (uma vez por regressão trivial; ela conta dentro de `--regressoes`). A entrega segue e a
regressão consertada vai escrita na entrega. Crítico ou alto do auditor continua fechando o ciclo como antes, e uma regressão que não cumpre as três
continua aberta. Sem o `--registrar-conserto` o `rodar-gates` parcial não grava nada na wave.

**Regressão sem gate também não fecha o ciclo (3.6.2).** No teste de aluno da 3.6.1 duas regressões da rodada 2 nenhum gate pega (coluna sozinha
no celular com 340 px vazios; link "pular para o conteúdo" sem `tabindex`), o `--regressao-trivial` exigia gate e a etapa 5 ficou sem saída. Regressão média
ou baixa SEM gate do catálogo não fecha o ciclo quando as três valem: (1) foi consertada; (2) foi conferida num print NOVO, com caminho declarado,
que existe, é imagem e tem data posterior à da última lente; (3) foi declarada com o motivo. Tire o print pelo `screenshot-prova.js` no viewport que mostrou o
defeito, leia com os próprios olhos e feche a rodada com `--regressoes <N> --regressao-trivial-sem-gate "<descrição>:<medio|baixo>:<caminho-do-print>"`
(uma vez por regressão; conta dentro de `--regressoes` e soma com as `--regressao-trivial`). Exemplo:
`--regressao-trivial-sem-gate "coluna sozinha no celular:medio:prints/celular-depois.png"`. Crítico e alto continuam fechando o ciclo.
**Ciclo já fechado em NÃO ENTREGAR só por regressão?** Conserte e refaça o MESMO `wave.py rodada` com a declaração (com gate ou sem gate): o fechamento
substitui a rodada, não abre uma terceira. Crítico aberto não se refecha assim e pede a `--rodada-extra-pedida` da pessoa. Toda mensagem de bloqueio da wave e da etapa 5
diz o próximo comando.

**Sem crítico nem alto na rodada 1, não há rodada 2 (3.7.0).** O `wave.py rodada` fecha o ciclo na rodada 1 (ENTREGA, ou ENTREGA COM
RESSALVAS com o que sobrou, inclusive a lente `comparacao-referencias` reprovada) e grava `sem_rodada_2`. Corrija os médios e baixos que
couberem, rode a rodada completa dos gates (`rodar-gates.mjs --projeto <dir>`, com o cache ela volta na hora no que não mudou) e siga para
o passo h. Os gates de novo são a conferência: a etapa 5 cobra todos verdes, registrados depois da rodada.

**Teto de 2 rodadas.** Saiu CONTINUA na rodada 1 (crítico ou alto): salve os achados em `auditoria/achados-rodada-1.json`, corrija,
refaça os gates que a correção toca (`--reprovados`, ou a rodada completa com `--sem-movimento` se a animação não mudou) e tire o print
NOVO de cada crítico e alto no viewport que mostrou o defeito. Junte o pacote da conferência:
`node <dir-da-skill>/scripts/py.mjs pacote-auditoria.py --projeto <dir> --url <url> --rodada 2`. Na primeira vez ele grava o modelo
numerado `auditoria/correcoes-rodada-1.json`: preencha o `print` (e o `recorte`, se o print é de página inteira) e o `o_que_mudou` de cada
número e rode de novo. Ele monta a prancha dos prints e o diff da dist contra a versão auditada. Mande o briefing ao MESMO auditor
(3 minutos, 4 chamadas, sem nota nova), grave a resposta em `auditoria/resposta-rodada-2.json` e rode
`node <dir-da-skill>/scripts/py.mjs wave.py --projeto <dir> conferencia --arquivo auditoria/resposta-rodada-2.json`: ele conta o que
ficou aberto e imprime o `wave.py rodada` do fechamento. A conferência confere se cada achado foi corrigido, se a correção quebrou
outra coisa, e mais nada; não reabre as 9 lentes (`references/auditores.md`, "Rodada 2"). Depois dela o ciclo fecha SEMPRE: aprovado, ENTREGA COM
RESSALVAS (achados que sobraram e nota real, na entrega) ou NÃO ENTREGAR: crítico aberto. Terceira
rodada só se a pessoa pedir (`--rodada-extra-pedida`, registrada). **Lente `comparacao-referencias` reprovada NÃO manda reconstruir sozinha** (o teto é 2 rodadas e a segunda é
conferência): o `wave.py rodada` lista os eixos abaixo das referências e você os corrige na página, entre as rodadas;
refazer o plano visual e reconstruir é um ciclo novo, só se a pessoa pedir. Não se compensa com nota nas outras lentes. Fechado o ciclo, o
passe de gosto: tells antes e depois, o depois é 0.

## h. Prova e entrega

0. **Rodada final dos gates, completa e SEM `--sem-movimento`** (`node <dir-da-skill>/scripts/rodar-gates.mjs --projeto <dir>`): é ela que roda o
   gate de movimento com a dist entregue. Com a marca de movimento pulado na wave, a etapa 5 não registra.
1. Print final pelo `screenshot-prova.js` com `--com-360 --com-320` (desktop 1440, celular 390,
   Android 360 e o menor suportado, 320, página inteira em scrollY 0), servindo a `dist/`. Nunca por script próprio: cabeçalho fixo no meio do print é artefato de rolagem.
   Esses prints são de página inteira em 390x844: a dobra do celular NÃO é o recorte do topo deles, é o `--salvar-dobra` do passo f (390x664).
2. **Leia os PNGs com os próprios olhos** (Read): a página inteira para ritmo e composição, e
   recortes 1:1 para texto, rótulo e borda. Screenshot reduzido não aprova detalhe.
3. A interação principal clicada nos dois viewports (`--click "<seletor>"`). Botão que é link de WhatsApp ou outro link externo: o clique é capturado e a navegação cancelada, então o teste não sai da página e o print de depois mostra a página; o destino aparece na saída ("o clique levaria a ..."). Confira o número dígito por dígito pelo `href`. Navegação feita por script (`location.href`) também é barrada, mas aí o print de depois não é tirado.
3b. **Vídeo da rolagem, junto dos prints** (o `provar.mjs` do passo g já gravou para o pacote do auditor: reaproveite
   se o conteúdo da `dist/` não mudou depois, refaça se mudou; o pacote diz qual dos dois pelo hash): com a página servida, o `gravar-video.js` grava desktop e celular
   (os dois ao mesmo tempo, `--em-serie` para um por vez) do topo ao fim em ritmo de leitura:
   `node <dir-da-skill>/scripts/gravar-video.js <url> --saida <dir>/videos`
   (usa o `roteiro-pagina.json` da pasta de scripts: abre, espera a abertura, rola meia janela a cada 1,5 s e
   tira 7 quadros; leva de 30 a 70 s). **Leia as duas pranchas** (`prancha-desktop.png` e
   `prancha-mobile.png`): o vídeo prova o movimento, a prancha prova o que apareceu em cada ponto.
   **Roteiro próprio** (`--roteiro arquivo.json`): o roteiro padrão só rola a página; efeito que pede clique ou mouse (painel de cor
   de tela inteira, hover do botão) só aparece num roteiro seu. Página com `[data-painel]`: parta do `roteiro-demo-receitas.json` da pasta de scripts da skill, que já
   clica. O gravador confere tudo de uma vez e recusa o roteiro que quebra qualquer limite: `abrir` é o primeiro passo;
   `esperar` de 0 a 10000 ms; `rolar_pagina` com `passo` de 0,2 a 1, `espera_ms` de 300 a 3000, `max_passos` de 1 a 45 e `prints` de 0 a 8;
   no mínimo 6 prints no roteiro; `duracao_minima_s` de 10 a 15; duração prevista de 10 a 90 s (com `rolar_pagina` vale o pior caso:
   `max_passos` x (`espera_ms` + 300 ms) + 1,2 s). A mensagem de recusa repete essa lista de limites.
   Sem a rolagem chegar ao fim da página, a gravação reprova. Os dois `.webm` entram em
   `video` na etapa 5; etapa sem vídeo não registra.
4. Re-registrar a etapa 4 depois dos auditores é esperado (`references/gate-etapas.md`); depois:
   `node <dir-da-skill>/scripts/py.mjs gate-etapas.py --projeto <dir> registrar 5 --arquivo evidencias/etapa-5.json`
5. Deploy (opcional para aluno): **sai só de `dist/`**, montada por `montar-dist.py` e aprovada
   pelo `gate-publicacao.py`, nunca da pasta do projeto (na v3 ela tinha 94 arquivos e 18 MB,
   com prints de terceiros e o briefing da cliente). Nunca sobrescrever projeto que já tem
   conteúdo; página nova entra em subpasta do projeto existente. Sem conta de hospedagem, a
   entrega é local e o deploy vira pendência declarada.
6. **Relatório só com medida gravada:** cada número (px, %, s, KiB, :1, telas, Lighthouse) cita
   entre crases o arquivo de texto do gate que o mediu, e o arquivo é da `dist/` entregue. Na v4
   o auditor refutou 10 afirmações do relatório, entre elas um Lighthouse 100 medido antes da
   versão final. `node <dir-da-skill>/scripts/py.mjs gate-relatorio.py --relatorio <relatório.md> --base <dir> --dist <dir>/dist`
   Para relatar a história do teste (a medida de uma rodada anterior), comece a linha com `rodada N:` ou `antes:` e cite o arquivo daquela
   rodada; o gate não cobra a `dist/` final nessa linha, mas a linha não pode falar do estado atual.
7. A mensagem de entrega leva o bloco do SKILL.md (auditores, identidade, passe de gosto, prova,
   pendências) e o link ou os prints.

## Depois da entrega

Registre a sessão em `<projeto>/sessoes/AAAA-MM-DD.md` e o projeto em
`<projeto>/contexto-do-projeto.md` (na pasta do PROJETO: dado de cliente nunca fica na pasta da skill, regra de
`references/gate-etapas.md`; os modelos, só para copiar, são `references/sessions/EXAMPLE.md` e `references/projects/EXAMPLE.md`). Medição
real (mapa de calor, conversão) só depois de tráfego: primeira leitura em 48 horas.

## Mudança de briefing no meio do trabalho (A32)

Se o cliente pediu outra coisa depois de etapas já registradas, não refaça tudo nem pule etapa: atualize o `evidencias/briefing.md` e rode
`node <dir-da-skill>/scripts/py.mjs gate-etapas.py --projeto <dir> revalidar --motivo "<o que mudou no pedido>"`. Em ordem, para cada
etapa registrada: se nada mudou, fica; se SÓ o briefing mudou, o gate da etapa roda de novo sobre o JSON dela e, passando, ela é
re-registrada com o motivo gravado (`revalidada`); se QUALQUER outra evidência mudou (a tabela de sustentação, o plano, o próprio JSON),
a etapa continua exigindo o gate dela (`registrar`) e nada é gravado. Revalidar NÃO é atalho: a copy que depende do briefing pede
`gate-verdade.py` de novo (o comando avisa). O motivo tem 15 caracteres no mínimo. Se `revalidar` bloquear numa etapa, as anteriores ficam gravadas e a saída diz quais; refaça a etapa que bloqueou e registre de novo.
