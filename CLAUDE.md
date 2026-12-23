# TSI.3FProject — Painel do Projeto 3F

> **Status: escopo aprovado em 23/12/2026**, com as decisões da seção 9 e o pedido de gráficos e animações de impacto (seção 5.1). Commits direto na `main`, autorizado pelo dono do projeto.

Painel web da marca **UNDER É VIDA** para acompanhar o Projeto 3F: planejamento, fases, criação de contas Betfair dos alunos, comunidade no Discord, desempenho e arquivos.

| Área | Rota | Função |
|---|---|---|
| Pública | `/#/` | Mostra o painel, somente leitura |
| Admin | `/#/admin` | Alimenta o painel. **Aberta, sem login, nesta POC** |

- Referência visual: [`docs/reference/painel-3f.jpg`](docs/reference/painel-3f.jpg) (1600×901)
- URL de produção: `https://thithomazelli.github.io/TSI.3FProject/`
- Isto é uma POC. Se avançar, o backend migra para C# em servidor próprio (seção 7).

---

## 1. Stack

Base: `TSI.FinTrack`, nas versões mais recentes compatíveis entre si (conferidas em 23/12/2026).

| Camada | Tecnologia |
|---|---|
| Frontend | Angular 22.3 (standalone, signals, OnPush), SCSS |
| Linguagem | TypeScript **6.0.x**, strict. Não usar 7.x: o Angular 22 exige `>=6.0 <6.1` |
| Banco | Supabase (PostgreSQL), `@supabase/supabase-js` 2.x |
| Testes | Jest 30 + `jest-preset-angular` 17 |
| Runtime | Node 24 LTS (mínimo aceito pelo Angular: 22.22.3 ou 24.15) |
| Hospedagem | GitHub Pages |
| CI/CD | GitHub Actions, a cada push na `main` |

Diferenças intencionais em relação ao FinTrack:

- **Sem `zone.js`**: app novo nasce zoneless.
- **Sem Chart.js/ng2-charts**: os três gráficos (candles, barras, anel) são simples e precisam de brilho e gradiente próprios. SVG nativo é mais fiel e mais leve.
- **Sem `ngx-translate`**: interface só em pt-BR.
- **Sem Karma/Jasmine**: restos não usados no FinTrack.
- **Sem `legacy-peer-deps`**: as dependências devem resolver sem essa opção.

---

## 2. Mapeamento do painel

Origem de cada elemento:
**E** = editável no admin · **C** = calculado · **F** = fixo no código · **D** = decorativo, sem dado por trás

### 2.1 Cabeçalho

| Elemento | Valor na imagem | Origem | Regra |
|---|---|---|---|
| Marca | UNDER É VIDA + traço azul | E | `brand` |
| Aba central | PROJETO 3F + `////` | E | mesmo campo do título |
| UTC | 14:32:17 | C | relógio UTC real, atualiza a cada segundo |
| PING | 12ms | C | tempo real da última consulta ao banco |
| V | 1.0.7 | C | versão do `package.json` |
| Marcas verticais | `\|\|\|\|\|\|\|` | D | |
| Ícone de usuário | círculo | F | link para `/#/admin` |
| Título | PROJETO 3F | E | `name`, efeito cromado |
| Selo | ● EM ANDAMENTO | E | `status`: Planejado, Em andamento, Pausado, Concluído |
| Período | JANEIRO DE 2027 | E | `reference_month` |

### 2.2 Planejamento geral (card em destaque, borda neon forte)

| Elemento | Valor na imagem | Origem | Regra |
|---|---|---|---|
| Etapas | ESTRATÉGIA, **ANÁLISE**, EXECUÇÃO | E | abas clicáveis: filtram o checklist pela etapa, com slide. Abre na etapa atual (`current_stage`), marcada com um ponto — D1 |
| Barra | 45% | C/E | tarefas concluídas ÷ total, com valor manual opcional — D2 |
| Rodapé 1 | DATA DE INÍCIO 15/01/2027 | E | `start_date` |
| Rodapé 2 | PROJETO 3F | E | mesmo campo do título |
| Rodapé 3 | PROJETO FECHADO | E | `access_type`: Fechado, Aberto |
| Rodapé 4 | DURAÇÃO 3 MESES | E | `duration_months` |

Checklist (**E**: criar, editar, reordenar, excluir). Cada tarefa pertence a uma etapa (`stage`): as 3 primeiras a Estratégia, as 2 seguintes a Análise e Ajustes finos a Execução. A barra de progresso considera todas as etapas.

| Tarefa | Data | Status | Data em destaque |
|---|---|---|---|
| Quantidade de alunos definida | 14/12/2026 | Concluída | não |
| Data de início do projeto | 14/12/2026 | Concluída | não |
| Estrutura do projeto | 14/12/2026 | Concluída | não |
| Definição processo de criação de contas Betfair (detalhamento) | 17/12/2026 | Não iniciada | não |
| Reunião pendente (conta Discord, agenda e estruturação) | 17/12/2026 | Pendente | **sim** (amarelo) |
| Ajustes finos | 20/12/2026 | Pendente | não |

O status define checkbox e ícone juntos: Concluída = marcado + check verde; Pendente = vazio + relógio amarelo; Não iniciada = vazio + traço.

### 2.3 Linha do tempo do projeto

Fases (**E**: nome, período, descrição, status):

| Fase | Período | Descrição | Status |
|---|---|---|---|
| FASE 1 | 01/01 – 07/01 | PLANEJAMENTO | Concluída (check azul) |
| FASE 2 | 08/01 – 14/01 | ESTRATÉGIA | Concluída |
| FASE 3 | 15/01 – 21/01 | EXECUÇÃO | Atual (círculo ciano aceso) |
| FASE 4 | 22/01 – 31/01 | ESCALA | Futura (círculo vazio) |

- Status das fases: manual — D3.
- Gráfico de candles (cerca de 48, sobre grade): **D**, série fixa no código — D4.

### 2.4 Criação Betfair Alunos

| Elemento | Valor na imagem | Origem | Regra |
|---|---|---|---|
| Número grande | 0 / 15 | E | contas **criadas** / meta — D5 |
| Legenda | CONTAS PENDENTES DE CRIAÇÃO | F | |
| Anel | 0% ATIVOS | C | contas ativas ÷ meta |
| Total de contas | 0 / 15 + barra | C | contas criadas / meta |

Campos: `accounts_target` (15), `accounts_created` (0), `accounts_active` (0). Validação: ativas ≤ criadas ≤ meta.

### 2.5 Acesso exclusivo Discord

| Elemento | Valor na imagem | Origem | Regra |
|---|---|---|---|
| Logo | Discord | F | |
| Mensagens | ver abaixo | E | texto + data/hora; mostra as 3 mais recentes |
| Selo | COMUNIDADE FECHADA + escudo | E | `community_type`: Fechada, Aberta |
| Membros ativos | 28 / 50 + barra | E/C | `members_active`, `members_capacity`; barra calculada |

Mensagens iniciais: "Novo membro entrou no grupo!" 14:28 · "Material da semana disponível." 12:41 · "Reunião agendada – 17/12/2026." 10:17

Tudo digitado no admin. Integração com o Discord está fora da POC.

### 2.6 Desempenho

- Indicadores (**E**): ACERTO 72% · ESTUDO 18% · GESTÃO 7% · OUTROS 3%. O admin avisa se a soma não der 100%, mas deixa salvar.
- Barras (**E**): 6 colunas crescentes, 3 cinza + 3 ciano/azul. Na imagem não têm rótulo nem relação com os indicadores. Série própria de 6 valores (0 a 100), iniciando em 31, 45, 57, 71, 86, 100 — D6.

### 2.7 Arquivos

| Arquivo | Tamanho | Origem |
|---|---|---|
| ESTRATEGIA_3F.PDF | 12.4 MB | E |
| PLANILHAS.XLSX | 6.8 MB | E |
| NOTAS.PDF | 2.1 MB | E |

- Campos: nome, tamanho e link. O ícone abre o link; sem link, fica desabilitado — D7.
- A imagem traz "PLANTILHAS.XLSX"; tratado como erro de digitação.

### 2.8 Rodapé

| Elemento | Valor na imagem | Origem | Regra |
|---|---|---|---|
| Relógio | [ 14:32:17 14/01/2027 ] | C | horário de Brasília, tempo real |
| Mercado | AO VIVO | E | Ao vivo, Fechado |
| Liquidez | ALTA | E | Alta, Média, Baixa |
| Volatilidade | MÉDIA | E | Alta, Média, Baixa |
| Barra sem rótulo | cerca de 58% | C | % do tempo do projeto já decorrido — D8 |
| ◎ △ ☐ e marcas verticais | | D | |
| Lemas | [ DISCIPLINA ] [ EVOLUÇÃO ] | E | `mottos` |

Os menus `•••` dos cards abrem o card no **modo apresentação** (seção 5.1).

---

## 3. Área de admin

Layout próprio, mesma identidade visual, priorizando legibilidade. Menu lateral com uma tela por card:

| Rota | Conteúdo |
|---|---|
| `/#/admin/general` | Marca, nome, status, período, início, duração, acesso, mercado, lemas |
| `/#/admin/planning` | Etapa atual, progresso manual, checklist |
| `/#/admin/timeline` | Fases |
| `/#/admin/accounts` | Meta, criadas, ativas |
| `/#/admin/discord` | Membros, tipo de comunidade, mensagens |
| `/#/admin/performance` | Indicadores e barras |
| `/#/admin/files` | Arquivos |

- Formulários reativos com validação, aviso de sucesso/erro, confirmação antes de excluir e link "Ver painel".
- O painel público recarrega os dados a cada 60 s, sem precisar de F5.

**Risco aceito na POC:** sem login, com site e repositório públicos, qualquer pessoa pode alterar ou apagar os dados. Por isso, **nunca gravar dados pessoais ou sensíveis**: nada de nome de aluno, CPF, e-mail, conta ou senha Betfair, nem convite do Discord. Só números agregados e textos do painel.

---

## 4. Banco de dados (Supabase)

| Tabela | Colunas principais |
|---|---|
| `projects` | `brand`, `name`, `status`, `reference_month`, `start_date`, `duration_months`, `access_type`, `current_stage`, `progress_override`, `accounts_target/created/active`, `members_active/capacity`, `community_type`, `market_status`, `liquidity`, `volatility`, `performance_bars numeric[]`, `mottos text[]` |
| `planning_tasks` | `title`, `stage`, `due_date`, `status`, `is_highlighted`, `sort_order` |
| `timeline_phases` | `name`, `description`, `start_date`, `end_date`, `status`, `sort_order` |
| `discord_messages` | `content`, `sent_at` |
| `performance_metrics` | `label`, `percentage`, `sort_order` |
| `project_files` | `name`, `size_bytes`, `url`, `sort_order` |

- Todas têm `id uuid`, `created_at`, `updated_at`; as filhas têm `project_id` com `on delete cascade`.
- A POC usa um único projeto. O `project_id` permite outros no futuro sem refazer o modelo.
- Listas de valores: `text` + `check`, códigos em inglês (`DONE`, `PENDING`, `NOT_STARTED`); a tradução fica no frontend.
- RLS **ligado** em todas, com policies `poc_open_*` que liberam o papel `anon` e `grant` explícito. Para fechar o acesso, basta trocar essas policies.
- `projects` não aceita insert nem delete pelo `anon`: ninguém apaga o painel inteiro com um clique.
- SQL versionado em `supabase/migrations/`: `001_schema.sql`, `002_seed.sql` (valores da imagem) e `003_task_stage.sql` (etapa das tarefas). Aplicado pelo conector do Supabase ou no SQL Editor.

---

## 5. Identidade visual

Tokens em `src/styles.scss`, amostrados da imagem e ajustáveis na implementação:

| Token | Cor | Uso |
|---|---|---|
| `--color-bg` | `#000610` | fundo |
| `--color-surface` | `#000912` | cards |
| `--color-cyan` | `#00e1fe` | progresso, valores, ícones |
| `--color-blue` | `#0276f8` | etapa ativa, checkbox, gradientes |
| `--color-track` | `#122436` | trilho das barras |
| `--color-border` | `#516f91` | borda dos cards |
| `--color-success` | `#0be37a` | concluído |
| `--color-warning` | `#ffd42a` | pendente |

- Fontes hospedadas no projeto: títulos condensados (Barlow Condensed) e dados em mono (JetBrains Mono). São aproximações; a imagem não informa as originais.
- Cabeçalho e rodapé com recortes angulares; brilho neon nas bordas; ícones em SVG.
- Desktop ≥ 1280 px: composição da imagem, sem rolagem em 1600×900. Tablet e celular: cards empilhados, na ordem da seção 2.
- Acessibilidade: contraste AA nos textos, foco visível, status nunca só por cor, respeito a `prefers-reduced-motion`.
- Estados de carregando, vazio e erro. Nunca exibir dado fictício quando o banco falhar.

### 5.1 Gráficos e movimento

O painel precisa chamar a atenção em uma apresentação ao vivo, sem perder clareza.

- **Gráficos**: gradiente e brilho neon, entrada animada em sequência, destaque ao passar o mouse. O de candles leva a etiqueta "Ilustrativo", porque não mostra dados reais.
- **Entrada do painel**: cabeçalho desce, rodapé sobe, cards entram pelas laterais em sequência, números contam até o valor.
- **Modo apresentação** (botão "Apresentar" ou `•••`): um card por vez em tela cheia. Setas do teclado ou botões avançam com slide na direção da navegação; Esc fecha com fade.
- **Rotas** (View Transitions): fade entre painel e admin; slide entre telas do admin, para cima ou para baixo conforme a ordem do menu (`sectionOrder`).
- Animar só `transform`, `opacity` e brilho. A atualização automática não repete a animação de entrada.
- `prefers-reduced-motion` desliga os movimentos.

---

## 6. Estrutura e padrões de código

```
src/app/
├── core/
│   ├── models/          # interfaces e enums de domínio
│   ├── repositories/    # contratos (classes abstratas)
│   ├── data/supabase/   # única pasta que conhece o Supabase
│   └── services/        # estado do painel, relógio, log
├── features/
│   ├── dashboard/       # página pública + um componente por card
│   └── admin/           # shell + uma pasta por tela
├── shared/              # card, barra de progresso, anel, ícones, toast
└── layout/              # cabeçalho e rodapé do painel
supabase/migrations/
.github/workflows/deploy.yml
```

Padrões herdados do FinTrack:

- Código, arquivos e banco em inglês; textos de tela em pt-BR.
- Zero `any`, sem números mágicos, sem comentários: código autoexplicativo.
- Prefixo de seletor `tsi-`. Componentes standalone e OnPush; página busca dados, componente filho só exibe.
- `LoggingService` em vez de `console.log`.
- Rotas com hash (`withHashLocation`), para funcionar o F5 no GitHub Pages.
- Testes obrigatórios para cálculos, mapeadores, validações e repositórios. Sem meta de 100% de cobertura na POC.

---

## 7. Preparação para o backend em C#

- Componentes e serviços dependem só dos contratos em `core/repositories/`.
- `@supabase/supabase-js` só pode ser importado em `core/data/supabase/`.
- Trocar o backend = criar `core/data/http/` e mudar os providers em `app.config.ts`.
- Sem triggers de negócio, RPC, Edge Functions ou Realtime: regra de negócio fica no TypeScript e o banco continua um PostgreSQL comum, aproveitável com EF Core.

---

## 8. Deploy

`.github/workflows/deploy.yml`, em push na `main` ou manual:

1. `npm ci` → 2. testes → 3. build de produção com `baseHref` `/TSI.3FProject/` → 4. publicação no GitHub Pages

- Teste ou build com falha não publica; o site anterior continua no ar.
- URL e chave **publishable** do Supabase ficam em `src/environments/`. São públicas por natureza. Chave `secret`/`service_role` e senha do banco **nunca** entram no repositório.

Comandos: `npm start` · `npm test` · `npm run build` · `npm run format`

---

## 9. Decisões aprovadas

| # | Dúvida que a imagem deixa | Decisão |
|---|---|---|
| D1 | ESTRATÉGIA / ANÁLISE / EXECUÇÃO são abas ou indicador? | Abas clicáveis que filtram as tarefas por etapa (revisto em 23/12/2026) |
| D2 | A barra mostra 45%, mas 3 de 6 tarefas dão 50% | Automático, com valor manual opcional. Inicia em 45% manual, igual à imagem |
| D3 | A fase 3 (a partir de 15/01) aparece como atual em 14/01 | Status manual, sem depender da data |
| D4 | Os candles representam dados reais? | Decorativos na POC |
| D5 | "0 / 15 contas pendentes": 0 criadas ou 0 pendentes? | 0 criadas de 15, mantendo o texto da imagem |
| D6 | O que as 6 barras de Desempenho medem? | Série livre de 6 valores, editável |
| D7 | Arquivos: upload ou link? | Link externo (ex.: Drive). Upload aberto permitiria a qualquer um hospedar arquivos no seu Supabase |
| D8 | O que a barra do rodapé mede? | Tempo decorrido do projeto; fica em 0% até 15/01/2027 |

---

## 10. Entregas e aceite

1. **Base**: projeto Angular, tema, contratos, SQL e pipeline publicando
2. **Painel público**: todos os cards lendo do Supabase
3. **Admin**: as 7 telas gravando
4. **Acabamento**: responsivo, acessibilidade, comparação com a imagem

Pronto quando:

- [ ] O painel em 1600×900 corresponde à imagem, salvo os pontos da seção 9
- [ ] Todo item **E** é editável no admin e aparece no painel em até 60 s
- [ ] Push na `main` publica sozinho; falha de teste impede a publicação
- [ ] F5 funciona em todas as rotas
- [ ] Nenhum import do Supabase fora de `core/data/supabase/`

**Fora da POC:** login e permissões, backend em C#, integração com Discord, Betfair ou dados de mercado, upload de arquivos, cadastro individual de alunos, vários projetos, outros idiomas.
