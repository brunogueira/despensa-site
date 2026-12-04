# Product Marketing Context

**Document version:** v1
**Last updated:** 2026-12-03

Fontes: app `brunogueira/despensa` (código em `main`, 03/12, e `docs/produto.md`, `docs/produto/planos-e-limites.md`,
`docs/produto/pesquisa-mercado.md`, `docs/termos.md`, `docs/privacidade.md`, `docs/play/ficha.md`) e este site.
Quando documento e código divergem, vale o código do app.

## Product Overview
**One-liner:** Lista de compras da casa que lê a nota fiscal e guarda os preços.
**What it does:** Quem mora junto divide a mesma lista e vê na hora o que o outro já pegou. No caixa, a pessoa aponta a
câmera para o QR da NFC-e e o app preenche a compra (mercado, itens e preços). Cada nota alimenta o histórico: tendência
de cada produto, preço por kg/L e em qual mercado cada item sai mais barato.
**Product category:** app de lista de compras (é como as pessoas procuram). Categoria na Play: Compras.
**Product type:** app móvel (Android publicado na Google Play; iPhone ainda sem loja, depende da conta paga da Apple).
**Business model:** grátis para a casa, sem anúncios. Plano completo opcional (assinatura "Despensa completa"):
R$ 9,99 por mês ou R$ 71,99 por ano (R$ 6,00 por mês, 40% a menos que o mensal). O anual começa com 7 dias grátis e,
sem cancelamento, cobra o anual. A assinatura de qualquer membro libera a casa toda. O preço que vale é o da loja.

### O que o app faz hoje (conferido no código, 03/12)
- Lista compartilhada da casa em tempo real; várias listas (mercado, feira, farmácia); listas só suas.
- Convite de uma pessoa de fora para uma lista específica: código de 30 minutos, o dono aprova, permissão de ver ou
  editar, o convidado não vê o resto da casa.
- Leitura da NFC-e pelo QR, pelo link ou pela chave digitada. Leitura conferida em PR, PE, RJ, RS e SP (`providers`).
  Nos outros estados o app tenta ler e, se não der, sugere registrar pela foto da nota (leitura no aparelho).
  **DF:** no Android, o app abre a consulta da Fazenda, a verificação de segurança passa no aparelho, a pessoa toca em
  "Continuar" e o app lê; no iPhone, o DF é sempre por foto (#763, #767).
- Preços: último, menor, maior e média por produto e mercado; histórico; preço por kg/L; onde cada item sai mais barato.
- "Ver preço" na prateleira: câmera no código de barras mostra quanto você pagou da última vez (#444).
- "Onde comprar": qual mercado sai mais barato para a lista inteira.
- Modo compras no mercado: tela acesa, itens grandes, total do carrinho.
- Compras e gasto do mês (comparado com o mês anterior, por categoria, meta de gasto opcional).
- Reposição: sugere o que está para acabar a partir das compras (calculado no aparelho, #438). "Comprar de novo" a partir
  de uma nota.
- Funciona sem conta e sem internet (dados primeiro no aparelho). Para dividir com a casa: login com Google.
- Exportar compras em CSV (grátis); apagar a conta e tudo nela pelo app ou por e-mail (`/excluir-conta`).

### Limites (código: `src/features/plan/logic.ts`)
| | Grátis | Completo |
|---|---|---|
| Pessoas na casa | até 3 | até 10 |
| Listas ativas por pessoa (da casa + só suas) | até 5 | ilimitadas |
| Convidados por lista | até 5 | até 50 |
| Leitura de notas | sem limite | sem limite |
| Histórico de preços | 3 meses | completo |
| Comparação entre mercados | resumo (melhor preço recente) | completa, com gráficos |
| Alertas de preço | não | em breve |
| Cores e fundos da lista | 2 e 2 | 6 e 8 |
| Exportar CSV, anúncios | tudo, nenhum | tudo, nenhum |

## Target Audience
**Target companies:** não se aplica (B2C).
**Decision-makers:** o adulto que faz as compras da casa; quem baixa o app e chama o resto da casa.
**Primary use case:** combinar a compra da casa e saber se está pagando caro, sem digitar preço.
**Jobs to be done:**
- "Quando alguém de casa vai ao mercado, quero que todo mundo veja a mesma lista, para não faltar nem comprar repetido."
- "Quando pago a compra, quero guardar os preços sem digitar, para saber depois se o arroz subiu e onde está mais barato."
- "Quando o mês fecha, quero ver quanto a casa gastou e onde, sem planilha."
**Use cases:**
- Casal ou família dividindo a lista da semana.
- Quem divide apartamento combinando o que comprar.
- Lista de churrasco, festa ou viagem com amigos de fora da casa (convite por lista).
- Na prateleira, conferir se o preço de hoje é bom ("Ver preço").

## Personas
B2C: sem comitê de compra. Dois perfis de uso, não de compra:
| Perfil | Cares about | Challenge | Value we promise |
|---|---|---|---|
| Quem organiza a casa | Não esquecer nada, gastar menos | A lista vive no WhatsApp e no papel; o cupom vai para a gaveta | Uma lista só e os preços guardados sozinhos |
| Quem vai ao mercado | Achar e marcar rápido | Mensagem perdida no grupo, item duplicado | Lista grande para marcar, total do carrinho |

## Problems & Pain Points
**Core problem:** a casa compra sem saber se está pagando caro, e cada um compra uma coisa.
**Why alternatives fall short:**
- Lista no WhatsApp ou no papel: fica para trás, ninguém sabe o que já foi comprado, e não guarda preço.
- Apps de lista (Listonic, Bring!, AnyList): dividem a lista, mas não leem a nota nem guardam o preço que você pagou; o
  grátis tem anúncios.
- Apps de governo de menor preço (Menor Preço Brasil, Nota Paraná): preço público, sem a lista da casa nem o seu
  histórico; pedem gov.br.
- Cashback por nota (Méliuz e similares): olham para o desconto, não para a lista; alguns vivem dos seus dados.
- Planilha: dá trabalho digitar item por item.
**What it costs them:** dinheiro (pagar mais caro sem perceber), tempo (digitar, perguntar no grupo) e itens repetidos.
**Emotional tension:** a sensação de que "tudo subiu" sem conseguir provar; irritação com a lista desatualizada.

## Competitive Landscape
**Direct:** Listonic, Bring!, AnyList, OurGroceries — lista compartilhada boa, mas não leem a nota nem guardam o seu
preço, e o grátis tem anúncios.
**Secondary:** Menor Preço Brasil, Menor Preço Nota Paraná, apps estaduais — preço público por região, sem lista da casa
nem histórico seu; exigem gov.br.
**Indirect:** grupo do WhatsApp, papel na geladeira, planilha, cashback por nota (Méliuz).

## Differentiation
**Key differentiators:**
- Junta as três coisas num app só: lista da casa, leitura da nota por QR e histórico do preço que você pagou.
- O preço entra sem digitar: escaneou a nota, o app aprendeu.
- Nunca guarda o CPF da nota; sem anúncios e sem venda de dados.
- Convite só para uma lista, sem abrir o resto da casa.
**How we do it differently:** lê o dado oficial da NFC-e (consulta pública da Fazenda), não foto com IA nem digitação.
**Why that's better:** preço exato, do seu mercado, sem trabalho.
**Why customers choose us:** hipótese, sem prova ainda (nenhum dado de usuário real).

## Objections
| Objection | Response |
|-----------|----------|
| "Lê a nota do meu estado?" | Conferida em PR, PE, RJ, RS e SP. Nos outros, tenta ler e, se não der, registra pela foto. DF: no Android pela consulta da Fazenda, no iPhone por foto. |
| "Tenho iPhone." | Hoje só Android na Google Play. iPhone: "em breve" (sem data). |
| "Vou ter que pagar?" | Não para a casa: lista, convite e leitura sem limite são grátis. O plano completo é opcional. |
| "E meus dados? A nota tem meu CPF." | O CPF é descartado na leitura e nunca guardado. Sem anúncios, sem venda de dados, apaga tudo quando quiser. |
| "Preciso criar conta?" | Não para começar. Para dividir com a casa, entre com o Google. |
| "Já uso o WhatsApp para isso." | O WhatsApp não marca o que já foi pego nem guarda preço. |

**Anti-persona:** empresas e restaurantes; quem compra só online (sem NFC-e); fora do Brasil.

## Switching Dynamics
**Push:** lista desatualizada no grupo, compra repetida, "o mercado está caro" sem saber quanto.
**Pull:** preço guardado sem digitar; lista que a casa toda vê na hora; saber onde sai mais barato.
**Habit:** o grupo do WhatsApp já existe e todo mundo está lá; o papel na geladeira não pede app.
**Anxiety:** "vai ler a nota do meu estado?", "vão guardar meu CPF?", "vai cobrar depois?", "a família vai instalar?"

## Customer Language
Não há entrevistas nem avaliações de usuários reais ainda. As frases abaixo vêm de `docs/produto.md` (texto do Bruno) e
da ficha da Play; trocar por falas reais quando houver (entrevistas do cartão #228, avaliações da Play).
**How they describe the problem:**
- "A lista vive em papel ou no WhatsApp, o cupom vai para a gaveta."
- "Ninguém lembra quanto o arroz custava mês passado."
- "Cada um compra uma coisa e a lista nunca está igual para todos."
**How they describe us:**
- "Escaneou a nota, o app aprendeu."
- "Compre melhor. Escaneie a nota, a Despensa guarda os preços."
**Words to use:** lista da casa, nota fiscal, nota do mercado, QR da nota, preço, mercado, mais barato, quem mora junto,
casa, convidar, grátis.
**Words to avoid:** "economize X%" ou qualquer número sem prova; "inteligência artificial"; "compra entra sozinha";
"QR Code" falado (no texto, "QR da nota"); jargão fiscal sem explicar (DANFE, chave de 44 dígitos); "plataforma",
"solução"; "todos os estados".
**Glossary:**
| Term | Meaning |
|------|---------|
| NFC-e | Nota fiscal do consumidor, a do mercado, com QR |
| Casa | O grupo de quem mora junto e divide as listas |
| Convidado | Pessoa de fora da casa com acesso a uma lista só |
| Plano completo | A assinatura opcional ("Despensa completa" na loja) |
| Leitura conferida | Estado testado com nota real (PR, PE, RJ, RS, SP) |

## Brand Voice
| Attribute | Means | Doesn't mean | Example line |
|-----------|-------|--------------|--------------|
| Simples | Frase curta, palavra do dia a dia | Infantil ou com gíria | "A casa toda na mesma lista." |
| Direto | Diz o que faz e o limite | Seco ou técnico | "No DF, é por foto." |
| Honesto | Só promete o que o app faz, com o limite junto | Modesto demais ou cheio de ressalva | "Nunca guardamos o CPF." |
| Caseiro | Fala da rotina da casa (arroz, feira, churrasco) | Piada forçada | "O arroz subiu?" |

**Tone by context:**
- Support: calmo, passo a passo, sem culpa ("Precisa de internet. Sem conexão, nada é apagado").
- Launch: fato novo em uma frase, sem exagero.
- Errors: diz o que houve e o que fazer.
- Sales: benefício concreto, preço claro, "cancele quando quiser".
- Social: voz do Thiago (Instagram despensa-social), vídeos até 30 s.
**Terms we own:** "lista da casa", "Compre melhor.", "a nota vira lista".
**Never use (and why):** depoimentos, números de usuários e avaliações inventados (não temos prova); "economize X%"
(sem dado); emoji em tela (a marca usa ícones); branco puro (regra da marca).

## Proof Points
**Metrics:** nenhum dado público ainda. Não citar downloads, notas lidas nem economia.
**Customers:** nenhum logo ou nome (e nunca nome real de mercado ou pessoa).
**Testimonials:** nenhum. Não inventar.
**Value themes:**
| Theme | Proof |
|-------|-------|
| Sem digitar | A leitura usa a consulta pública da Fazenda pelo QR (demonstração com dados de exemplo) |
| Casa junta | Sincronização em tempo real; convite por lista com aprovação |
| Privacidade | CPF descartado (testes automáticos `cpfScan.test.ts`; o banco não tem coluna); sem anúncios |
| Grátis de verdade | Leitura sem limite no grátis; nada é apagado ao passar do limite |

Dados que destravariam prova: nota média na Play (com pelo menos 20 avaliações), número de notas lidas (contador
anônimo), economia medida por casa (precisa de método), depoimento com autorização.

## Goals
**Business goal:** casas usando de verdade (lista + nota) e, depois, assinaturas do plano completo.
**Conversion action:** instalar pela Google Play (Android). iPhone: nenhuma ação até existir loja.
**Current metrics:** site sem métrica de conversão (Cloudflare Web Analytics agregado, sem cookies). Play: dados no console.

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|
| 2026-11-26 | A LP é "a nota vira lista": papel da nota, mono nos números, verde do menor preço | Redesign premium, PRs #31 a #40 | site | active |
| 2026-11-10 | Sem lista de espera e sem formulário no site | Decisão do Bruno (landing-page.md) | site | active |

## Changelog
*Newest first. One line per revision: what changed and why.*
- v1 (2026-12-03) — Initial context, a partir do código e dos docs do app e do site.
