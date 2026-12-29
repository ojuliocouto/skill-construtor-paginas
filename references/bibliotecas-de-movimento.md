# Motion e Paper Shaders (receita opcional)

Duas bibliotecas gratuitas, medidas em 28/12/2026 numa cópia do Studio Equilíbrio. O padrão da skill continua
sendo CSS com script curto (`references/receitas-de-movimento.md`). O kit pronto está em
`references/receitas/bibliotecas/`.

| | Motion 15.0.3 | Paper Shaders 0.0.84 |
|---|---|---|
| Licença | MIT | Apache-2.0 |
| O que faz | mola: a peça responde ao mouse e ao toque com peso | fundo vivo: dobras de tecido com luz passando |
| Peso (gzip) | cerca de 7 KB | cerca de 26 KB, baixados depois da página pronta |

O `esbuild` 0.28.2 (MIT) só monta os arquivos. Ele não vai para a página.

## Quando usar

- **Motion:** a peça principal da página reage à pessoa, e a reação conta algo do assunto. No estúdio de pilates, a
  coluna se alinha perto do mouse. O botão com mola entra junto com essa peça.
- **Paper Shaders:** o topo tem um fundo liso ao lado da foto ou atrás do título, e o assunto combina com o desenho do kit:
  dobras macias de tecido com luz passando (linho, seda, papel, areia, água calma, luz de janela).

## Quando NÃO usar

- **Entrada na rolagem, hover simples, FAQ, contador:** o CSS do repertório já resolve, sem biblioteca.
- **Só para o botão afundar:** use `.botao:active{transform:scale(.95)}`. O Motion entra quando existe a peça principal.
- **Assunto que as dobras não lembram** (barro, metal, comida): o topo fica com foto real ou uma receita do repertório.
- **Mais de uma seção, cor fora da paleta ou parágrafo longo por cima.** Título, uma frase curta e botão podem ficar sobre a luz.
- **CLONAR:** a página fica fiel à original.

No EDITAR, pedido que só acrescenta a luz ou a mola, com texto e layout iguais, continua EDITAR.

No celular não existe mouse: ficam a luz e o botão. Se o grupo de molas for a única graça da página, escolha uma
receita do repertório para o celular.

## No PLANO

Na coluna Animação, a luz ou o grupo de molas entra como `criação nova: <motivo ligado ao assunto>`. O `gate-plano.py`
só aceita nome de receita do repertório ou essa forma. Botão com mola não ocupa linha da tabela.

## Como montar

1. Copie para `<dir>/bibliotecas/` o `package.json` e só os arquivos da parte que a página usa. O build monta os que estiverem lá.
   - Luz: `fundo.js` e `luz.js`.
   - Molas: `movimento.js`.
2. Dentro de `<dir>/bibliotecas/`, rode `npm install` e depois `npm run build`. Os arquivos prontos saem em `<dir>/js/`.
3. Copie de `exemplo.html` só os blocos de CSS marcados com COPIE. A seção da luz ganha a classe `com-luz`. Ponha no HTML as marcas:

| Marca no HTML | Efeito |
|---|---|
| `<div class="luz" aria-hidden="true" data-src="js/luz.js" data-cores="#..,#..,#..">` | a luz, com 3 tons próximos da paleta |
| `data-mola-botao` | o botão afunda no toque |
| `data-mola-grupo="90"` | área que escuta o mouse; o número é o alcance em px |
| `data-mola-item` | peça que recebe `--k` de 0 (repouso) a 1 (mouse em cima); o CSS usa `--k` |
| `data-mola-tudo` | mouse ou foco neste elemento leva todas as peças a 1 |

4. No fim do `body`, chame só o que copiou: `<script type="module" src="js/fundo.js"></script>` e `<script type="module" src="js/movimento.js"></script>`.
5. Meça cada cor de texto que fica sobre a luz. Se reprovar, siga esta ordem:
   - Escureça o texto dentro da mesma família de cor e diga isso na entrega.
   - Se a cor do texto é da marca e não pode mudar, clareie o tom mais escuro da luz.
   - Se a luz sumir ao clarear, desista dela nesta página.

`node <dir-da-skill>/references/receitas/bibliotecas/contraste.mjs --texto "#76522f" --cores "#e9dcc8,#f6f0e7,#fffdf8"`

6. Registre em `imagens/LICENCAS.md` só a biblioteca usada: "Motion, MIT" ou "Paper Shaders, Apache-2.0", com o link do repositório
   (`github.com/motiondivision/motion` e `github.com/paper-design/shaders`).
7. Sirva a página por HTTP para testar. Aberto direto do disco, o navegador bloqueia o módulo.

## O que já deu errado

| Defeito | Causa | Conserto |
|---|---|---|
| A luz funciona no projeto e some na publicação | o `montar-dist.py` só leva arquivo citado no HTML | o caminho fica em `data-src` no `.luz`, nunca só dentro do script |
| Texto marrom caiu de 4,62:1 para 3,73:1 | a cor foi conferida contra o fundo antigo, não contra o tom mais escuro da luz | passo 5 |
| Risca vertical ao lado do título | a camada parava no meio da coluna | a `.luz` cobre a seção inteira, com a foto por cima |
| Motion com 34 KB | `import { animate }` | só `springValue`, `press` e `hover` |
| Fundo com cara de efeito pronto | raios de luz e cores vivas | dobras de tecido, 3 tons próximos, velocidade 0,9 |

## Proteções que o kit já traz

- **Movimento reduzido:** as molas não ligam e a luz fica parada.
- **Sem WebGL ou com economia de dados:** a camada sai e fica a cor de fundo do CSS. Por isso a seção precisa de cor própria.
- **Sem script:** nada fica escondido. A peça em repouso (`--k` em 0) já é legível e completa.
- **Fora da tela:** a biblioteca pausa o desenho sozinha.

No CRIAR e no MELHORAR, os gates da etapa f valem iguais. No EDITAR, vale a prova do `caminhos/editar.md`. O `gate-movimento.mjs` não enxerga desenho em canvas: confira a luz no print e no vídeo.
