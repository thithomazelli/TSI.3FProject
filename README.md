# Projeto 3F · Under é Vida

Painel web para acompanhar o Projeto 3F: planejamento, fases, contas, comunidade, desempenho e arquivos.

![Referência visual do painel](docs/reference/painel-3f.jpg)

| Área | Endereço |
|---|---|
| Painel público | <https://thithomazelli.github.io/TSI.3FProject/> |
| Administração | <https://thithomazelli.github.io/TSI.3FProject/#/admin> |

> **POC:** a administração está aberta, sem login. Não cadastre dados pessoais, credenciais ou convites privados.

## Recursos

- Painel animado e responsivo, atualizado a cada 60 segundos
- Modo apresentação: um card por vez em tela cheia, com as setas `←` `→` e `Esc`
- Administração com 7 telas para alimentar todo o painel

## Tecnologias

Angular 22 · TypeScript · SCSS · Supabase (PostgreSQL) · Jest · GitHub Actions · GitHub Pages

## Configuração

1. Crie um projeto no [Supabase](https://supabase.com).
2. No **SQL Editor**, execute nesta ordem:
   1. `supabase/migrations/001_schema.sql` (tabelas e permissões)
   2. `supabase/migrations/002_seed.sql` (dados iniciais)
   3. `supabase/migrations/003_task_stage.sql` (etapa de cada tarefa)
3. Preencha `src/environments/environment.ts` com a URL do projeto e a chave **publishable**.

A chave publishable é pública por natureza. Nunca coloque no repositório a chave `secret`/`service_role` nem a senha do banco.

## Desenvolvimento

Requer Node 24 (ou 22.22.3+).

```bash
npm ci
npm start
```

| Comando | Função |
|---|---|
| `npm start` | Servidor local em `http://localhost:4200` |
| `npm test` | Testes unitários |
| `npm run build` | Build de produção |
| `npm run format` | Formata o código |

## Publicação

Cada push na `main` executa testes, build e publicação no GitHub Pages. Se algo falhar, a versão anterior continua no ar.

No repositório, **Settings → Pages → Source** precisa estar em **GitHub Actions**.

## Documentação

Escopo, regras do painel, modelo de dados e padrões de código estão em [CLAUDE.md](CLAUDE.md).
