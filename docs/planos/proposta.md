# Despensa, site: proposta de redesenho da página de planos

Cartão: brunogueira/despensa#779. Autoria: ux. Estado: proposta para o Bruno decidir. Nada de `src/` nem de `public/` foi alterado.
Mockup: `docs/planos/mockup.html` (as três direções, claro e escuro, de 320 px a desktop).

Como ver: na raiz do repositório, `python3 -m http.server 4481` e abrir `http://127.0.0.1:4481/docs/planos/mockup.html`.
Parâmetros: `?direcao=a|b|c|todas`, `?tema=dark|light`, `?barra=0` (esconde a faixa do mockup). A troca mensal/anual funciona só com CSS.

Medidas feitas em 04/12/2026 no Chrome sem cabeça (celular 390 px e desktop 1280 px, movimento reduzido), a partir do build do `main` (ed9c392).

## 1. Diagnóstico (confirmado e medido)

Altura de `/planos`, seção a seção (sem cabeçalho e rodapé do site):

| Seção | Celular 390 | Desktop 1280 |
|---|---|---|
| Cabeça + dois cartões (Grátis, Completo) | 1219 px | 884 px |
| Faixa "escolha como pagar" (mais dois cartões) | 935 px | 618 px |
| Tabela "Compare os planos" (14 linhas) | 2121 px | 1074 px |
| "Nossa promessa" (4 cartões em faixa verde) | 806 px | 472 px |
| CTA final | 256 px | 349 px |
| **Total** | **5337 px** | **3397 px** |

- Confirmado: os mesmos planos aparecem **três vezes** (dois cartões, dois cartões de preço, duas colunas da tabela). O que é grátis e o que é completo é dito no resumo, de novo nos cartões e outra vez na tabela.
- A tabela vira 14 cartões empilhados no celular (1958 px só a tabela, 37% da página). Sete das 14 linhas são **iguais** nos dois planos (itens por lista, leitura de notas, compras e gasto, preço atual, CSV, tema e acessibilidade, anúncios): ocupam espaço para dizer "nenhuma diferença".
- A pergunta que decide ("quanto custa e quando cobra?") está espalhada: preço em um bloco, teste de 7 dias em uma frase solta, renovação e cancelamento em outra, em letra pequena.
- Os "cartões com check" (ul.check) usam máscara de ícone mas o desenho é o de lista genérica de app SaaS. Nada lembra a nota, que é a linguagem da home. A home já mostra os planos como recibos (`Recibo.astro`): quem clica em "Ver planos e preços" cai numa página de outro sistema visual.
- "Nossa promessa" repete quatro frases em cartões iguais, com peso de destaque, no fim da página. É texto de rodapé tratado como seção.
- CTA em cartão com degradê, enquanto a home fecha com chamada aberta, sem cartão.

## 2. O que muda nas três direções

Regras seguidas: mesmo conteúdo e fatos de hoje (R$ 9,99/mês; R$ 71,99/ano = cerca de R$ 6,00/mês, 40% a menos; 7 dias grátis só no anual e depois cobra o anual; uma assinatura vale para a casa toda; renova sozinha e cancela no Google Play, em Assinaturas; nada é apagado ao cancelar; as quatro promessas; os limites da tabela). Nada novo prometido, sem depoimento, nota ou número de usuários. Só cores dos tokens de `global.css`, sem branco puro. Ícones em SVG de traço. iPhone: só "em breve".

Ideias comuns às três:
- **A tabela encurta pela metade.** As 7 linhas iguais viram "Igual nos dois planos" (lista com check de traço e o valor à direita). As 7 que mudam ficam numa comparação "Grátis | Completo": no celular, nome do recurso em cima e os dois valores lado a lado em mono, com o do completo sob o marca-texto; no desktop, tabela de três colunas. Continua sendo `role="table"` com cabeçalhos, lida normalmente por leitor de tela.
- **Promessas como rodapé de nota** ("Em qualquer plano"): uma nota só, com quatro linhas e os links de termos e privacidade no pé, em vez de quatro cartões.
- **A nota explica o preço**: a linha do total é o preço que vale (marca-texto), como na home.
- **CTA final aberto**, como o da home (linha tracejada de picote, sem cartão).

### Direção A. Dois recibos e um alternador

Reaproveita `Recibo.astro`: Grátis e Completo lado a lado, iguais aos da home. Entre o título e as notas, um alternador **Mensal | Anual** (dois rádios nativos, só CSS) que troca o fim do recibo Completo: anual mostra "7 dias grátis", "Cobrado uma vez por ano R$ 71,99" e "Por mês R$ 6,00"; mensal mostra "Cobrado todo mês R$ 9,99" e "Por mês R$ 9,99". Embaixo, três avisos com ícone (teste, casa toda, renovação), depois "O que muda ao assinar" e as promessas.
- Prós: a mais próxima da home, menor risco, reaproveita componente e CSS. Os dois planos aparecem lado a lado com seus preços. Mudança de código pequena.
- Contras: a mais longa das três no celular (3560 px); o recibo Completo mostra o total diferente conforme o alternador, então o texto do teste fica nas notas e no recibo (repetição leve).

### Direção B. Uma nota só

Toda a página vira uma única nota: comparação "Grátis | Completo" das 7 linhas que mudam, "Igual nos dois planos", e no pé os totais (Grátis R$ 0,00; Completo mensal R$ 9,99 por mês; Completo anual R$ 71,99 por ano, com marca-texto), as notas de teste, casa toda e renovação e, por último, as promessas. Carimbo "7 dias grátis" no cabeçalho.
- Prós: a mais curta (2537 px no celular, 2213 no desktop); um objeto só, fácil de ler de cima a baixo; sem alternador nem JS; é a imagem mais fiel de "a nota vira lista".
- Contras: o preço só aparece depois de rolar a comparação inteira (no celular, a uns 1800 px); quem quer só "quanto custa?" precisa descer. Nota comprida (mais de 2000 px) perde um pouco o charme de papel. Dois planos viram colunas, não objetos distintos.

### Direção C. Escolha primeiro, com a linha do tempo do teste

Dobra principal com o título e o alternador **Mensal | Anual** à esquerda e, à direita, um recibo "Plano completo" com o preço do modo escolhido e a linha do tempo **Como começa**: Hoje (começam os 7 dias grátis), Até o fim do teste (cancele e nada é cobrado), Depois dos 7 dias (cobra o anual, renova sozinho até cancelar no Google Play, em Assinaturas). No mensal a linha vira Ao assinar, Todo mês, Ao cancelar. Abaixo, "O que muda ao assinar" em quatro grupos (Casa e convites, Preços, Aparência, Igual nos dois planos), cada um um `<details>` aberto que se recolhe.
- Prós: responde primeiro a pergunta que mais pesa, "quando me cobram?", com a ordem dos fatos em vez de frases soltas. Grupos curtos facilitam a leitura no celular (3189 px). Desktop tem uma dobra forte (texto e nota lado a lado).
- Contras: foge mais da home (um só recibo, linha do tempo nova); a linha do tempo é um componente novo; o plano Grátis perde o recibo próprio e aparece só na comparação; o `<details>` esconde conteúdo se a pessoa recolher.

### Alturas (conteúdo da página, sem cabeçalho e rodapé)

| | Celular 390 | Celular 320 | Desktop 1280 |
|---|---|---|---|
| Hoje | 5337 px | n/m | 3397 px |
| A. Dois recibos | 3560 px (-33%) | 3919 px | 2973 px (-12%) |
| B. Uma nota só | 2537 px (-52%) | 2898 px | 2213 px (-35%) |
| C. Escolha e linha do tempo | 3189 px (-40%) | 3500 px | 2655 px (-22%) |

Conferido: nenhuma direção gera rolagem horizontal de 320 px a 1280 px, nos dois temas (também 768 px).

## 3. Recomendação

**Direção C com a alma da A**: começar pela escolha (alternador mensal/anual e a linha do tempo do teste), mas manter **os dois recibos** da home (Grátis e Completo) na primeira dobra, em vez de um recibo só. Em termos práticos, para o cartão de implementação:
1. Se o Bruno quiser a opção de menor risco e rápida: **A** (reaproveita `Recibo.astro`, entrega a coerência com a home, corta 33% no celular).
2. Se o objetivo principal for entender o preço e o teste: **C** (o que mais diferencia, e o que mais pesa na decisão de assinar).
3. **B** é a mais curta e a mais bonita como ideia, mas esconde o preço no fim; só vale se a prioridade for brevidade.

Minha escolha é **A + a linha do tempo de C** (isto é, A com o bloco "Como começa" no lugar dos três avisos): mantém os dois recibos que a home já ensinou, resolve a dispersão do preço e do teste e corta mais de um terço da altura. Se o Bruno discordar, C pura é a segunda opção.

## 4. Detalhes de acessibilidade e movimento

- Alternador: `<fieldset>` com dois rádios nativos (setas trocam), rótulos de 44 px, foco visível no rótulo. Sem JS, funciona (CSS `:has`); sem `:has`, os dois textos aparecem juntos, o que continua correto.
- Só um dos dois textos (mensal ou anual) fica na árvore de leitura por vez (`display: none` no outro).
- Tabela com `role="table"/"row"/"columnheader"/"rowheader"/"cell"`; no celular o cabeçalho fica fora da tela mas lido; cada valor mostra "Grátis" ou "Completo" antes.
- Alvos: botões e links de 44 px ou mais; texto em mono de 12 a 14 px sobre o papel (contraste dos tokens `--paper-*`, os mesmos da home).
- Movimento: só o polegar do alternador (240 ms, `transform`) e um fade de 260 ms no trecho que troca; com "reduzir movimento", nada se move (as regras zeram transição e animação). Nada serve de enfeite.
- Ícones: SVG de traço (`check`, `calendar`, `users`, `refresh`), nunca o caractere "✓" nem emoji.

## 5. O que o Bruno precisa decidir

1. Direção: A, B ou C (ou a recomendação: A com a linha do tempo de C).
2. A linha do tempo ("Hoje", "Até o fim do teste", "Depois dos 7 dias") fala em "7 dias" a partir de "Hoje"; é só uma ordem dos fatos de hoje, sem prometer aviso antes da cobrança. Concorda em não prometer lembrete?
3. Texto novo: no mensal escrevemos "O teste de 7 dias grátis é do plano anual." (fato já vigente, só dito de forma explícita). Pode ficar assim?
4. Implementação: vira cartão para o `frontend` (página `planos.astro` + CSS) depois da escolha; o mockup é a referência de textos.
