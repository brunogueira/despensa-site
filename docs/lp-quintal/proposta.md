# Cartão #830: duas propostas de landing page, a partir da Quintal Apps

Duas direções para a home do despensa.online, adaptando à identidade da Despensa dois conceitos das propostas de LP da Quintal Apps (`P4 · Jogue agora` e `Mistura A · Tela inicial`). Entrega em forma de mockups HTML autônomos. Nada de `src/` ou `public/` muda.

Para ver: sirva a raiz do repositório (`python3 -m http.server`) e abra `docs/lp-quintal/index.html`. As páginas são HTML, CSS e JS puros; compartilham `comum.css` (tokens do site, nota, recibo, celular) e `comum.js` (tema e leitura da nota). As fontes (Fraunces) e as telas do app vêm por caminho relativo (`../../public/fonts`, `telas/`). Sem script de terceiros, cookie, formulário ou rede.

## O que veio de cada conceito (e o que ficou de fora)

| Do Quintal | Levei | Não levei |
|---|---|---|
| P4 "Jogue agora" | O topo como demonstração para tocar; o jogo curto com resposta que ensina; placar pequeno; "mostra o produto em vez de descrever" | O baralho de perguntas, as cores por app, o Q em pixel, o laranja, a fonte do Quintal |
| Mistura A "Tela inicial" | A grade de blocos como tela de celular; a dock fixa embaixo; o painel que abre sem sair da página (folha de baixo no celular, arrastar fecha, Esc, tocar fora, `#id` na URL) | Ícones de app, pastas, abertura que "cresce do ícone", modal com setas entre apps |

Identidade da Despensa nas duas: papel térmico `--paper`, marca-texto `--marker` nos preços lidos, Fraunces nos títulos com a palavra-chave em itálico verde, mono nas notas, recibos com picote, tarja no CPF, verde `--primary`, faixa de tinta (`--ink-bg`) para a privacidade, ícones SVG de traço. Só cores dos tokens, nenhum branco puro (conferido nas cores computadas dos dois temas e nos pixels das capturas).

## Proposta 1: Experimente agora

O topo é a demonstração. Uma nota fiscal de exemplo ("Mercado do bairro", 5 itens, total R$ 72,88, CPF coberto pela tarja). "Escanear a nota" passa o feixe, cada linha ganha marca-texto e check quando ele passa e os itens descem de verdade (animação FLIP) para a "Lista da casa", onde o preço entra com marca-texto e o total sobe. Abaixo, o mini jogo "Onde o arroz sai mais barato?": três mercados genéricos ("Mercado do bairro", "Atacado", "Supermercado perto de casa"), três rodadas (arroz, café, leite). Ao tocar, aparece o histórico de jul a nov em linhas (o mais barato hoje em verde e mais grosso; os outros com traços diferentes, nunca só cor), a explicação e o placar. O jogo ensina uma coisa só: o preço de ontem engana (em julho o mais barato era outro). Depois: Como funciona (3 passos com as capturas reais), A casa (Ana e Léo), CPF (faixa de tinta com trecho de nota e a tarja se fechando), Planos (os dois recibos), Perguntas e o botão da Play (iPhone: "em breve").

Prós
- Mostra o produto em um toque: nota vira lista vira preço, que é exatamente a promessa do site.
- O jogo é divertido sem prometer nada: os números são de exemplo e dizem isso. Sem "economize X%".
- É a página mais fácil de manter e de indexar: texto na página, FAQ visível, uma rolagem normal.
- Reaproveita quase tudo do site atual (recibos, trecho do CPF, passos).

Contras
- É mais longa e mais parecida com a home de hoje; a diferença está só no topo.
- O jogo tem custo de manutenção (dados de exemplo, textos) e pode virar "enfeite" para quem só quer baixar. A Play está no cabeçalho do site real e no fim da página, mas não dentro do topo.
- Em tela pequena a demonstração empilha (nota, botão, lista) e o jogo fica abaixo da dobra.

## Proposta 2: Tela inicial

A primeira dobra é uma grade (bento) de blocos como a tela inicial de um celular: título e promessa com o botão da Play, lista com itens que se marcam (contador "x de 5 no carrinho"), preços com a linha do arroz se desenhando e a etiqueta "subiu desde julho", a casa (Ana e Léo), "Nunca guardamos o CPF" (a tarja se fecha ao aparecer), planos (R$ 0,00 e a partir de R$ 6,00) e a demonstração da nota como bloco grande. A dock fixa tem Google Play (link direto), Planos, Perguntas e Contato. Os blocos (e os atalhos da dock) abrem um painel `<dialog>`: folha de baixo com alça no celular (arrastar fecha), cartão centralizado no desktop; Esc, X e tocar fora fecham; a URL ganha `#lista`, `#precos`, `#casa`, `#nota`, `#cpf`, `#planos`, `#perguntas`, `#contato` (abrir a página com o hash já abre o painel). Cada painel traz mais sobre o recurso, com as capturas reais, os recibos ou as perguntas.

Prós
- Ao abrir, a pessoa vê o app inteiro de uma vez (lista, preço, casa, privacidade, preço do plano) sem rolar no desktop.
- Aprofundar é opcional: quem quer mais toca; quem quer baixar toca na dock.
- Mais autoral e mais "app": combina com um produto de celular.
- Os painéis têm endereço (`#planos`), que dá para divulgar e usar no Instagram.

Contras
- Boa parte do conteúdo (perguntas, planos completos, capturas) só aparece depois do toque: pior para buscadores, para quem não roda JS e para quem não descobre que os blocos abrem (a setinha de cada bloco ajuda, mas é uma pista pequena).
- Quase não tem texto corrido: a explicação do "como funciona" fica dentro do painel da nota.
- A dock fixa ocupa espaço no celular e disputa com a barra do navegador; o código é mais complexo (painel, arrastar, foco, hash).
- Hoje a página real tem páginas próprias de planos, privacidade e exclusão de conta; a proposta não as substitui (os links vão para elas).

## Recomendação

A proposta 1, "Experimente agora", como base, com dois empréstimos da 2: a dock fixa no celular (Google Play, Planos, Perguntas) e o painel para os planos e as perguntas, se a página ficar longa. Motivos: a promessa da Despensa é uma sequência (nota, lista, preço), e a demonstração a conta melhor do que blocos independentes; ela mantém o conteúdo na página (busca, leitura sem JS, o que o site já faz bem); e a "Tela inicial" é melhor para o Quintal, que tem 24 apps parecidos para abrir um a um, do que para um app só, em que os blocos viram cartões de um mesmo assunto. Se o Bruno prefere uma cara mais de app e menos de página, a 2 é a mais distintiva e vale como segunda opção ou como página de links da bio.

## Decisões e cuidados já tomados

- Os dados são fictícios e dizem isso na tela ("Nota de exemplo · dados fictícios", "Preços de exemplo"). Nenhum CPF (a máscara não tem dígitos), nome real, mercado, bairro ou cupom. Pessoas: Ana e Léo.
- Nada de depoimento, número de usuário, avaliação ou "economize X%". A diferença em reais entre mercados vem dos próprios dados de exemplo.
- Texto: "você só confere" (nunca "a compra entra sozinha"); iPhone aparece só como "em breve"; preços e limites iguais aos de `/planos` (R$ 9,99 por mês, R$ 71,99 por ano, 7 dias grátis no anual, "a partir de R$ 6,00 por mês").
- As capturas do app em `telas/` são cópias das de `src/assets/telas/android/`, com os pixels de branco puro da barra de status e dos checks trocados pelo `--paper`, para respeitar a regra mesmo nas imagens. As capturas de tela do mockup (`img/`) também foram conferidas pixel a pixel.
- Movimento: nota, lista, jogo, painel, dock e tarja têm movimento com propósito; com "reduzir movimento" tudo vai direto ao estado final (a leitura da nota e o jogo funcionam igual). Tema automático, claro e escuro (botão no cabeçalho, guarda em `localStorage`). Sem rolagem horizontal de 320 px a 1280 px (conferido).
- Acessibilidade: alvos de 44 px ou mais (a dock tem 56 px), foco visível, itens da lista como `role="checkbox"`, resultados em `aria-live`, gráfico com texto alternativo e legenda em texto, o painel devolve o foco ao fechar (nativo do `<dialog>`).

## Perguntas abertas para o Bruno

1. Qual das duas (ou a recomendada, 1 com dock e painéis da 2) vira o próximo passo? Depois disso, abro cartão de implementação em Astro (componentes `Nota`, `Recibo`, `Phone` já existem).
2. O mini jogo fica? Ele é a parte mais "diferente" da proposta 1, mas também a que mais dá o que manter. Alternativa: só a demonstração da nota e a lista, sem o jogo.
3. A home substitui a de hoje ou fica como uma variante em outra rota para testar por um tempo (por exemplo, pelas campanhas do Instagram que já usam `utm_campaign`)?
4. A dock fixa no celular pode ficar por cima do conteúdo? Ela esconde o final da página (deixei espaço no fim), e no navegador pode ficar perto da barra do sistema.
5. Posso usar "Ana" e "Léo" como as pessoas de exemplo na LP inteira? E o "Mercado do bairro", "Atacado" e "Supermercado perto de casa" como mercados fictícios?
6. O jogo mostra a diferença em reais entre mercados com preços de exemplo. Está ok para a política de "nenhum número inventado", dado que o texto diz que são exemplos? Se não, a alternativa é jogar sem valores ("qual linha está mais baixa?").
7. As propostas ainda usam o texto "Telas do app com dados de exemplo" como nota. Prefere outra redação?
