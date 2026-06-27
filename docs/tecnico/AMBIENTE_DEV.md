# Ambiente de desenvolvimento — Sistema Bibi - ServiceOS

Guia completo para rodar, testar e validar a landing no ambiente local.

## Pré-requisitos

| Ferramenta | Versão mínima |
|------------|---------------|
| Node.js | 18+ |
| npm | 9+ |

## Setup inicial (uma vez)

```bash
git clone <repo>
cd leosuuri
npm install
npx playwright install chromium   # necessário para test:e2e
```

## Comandos

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor Vite em **http://localhost:5173** |
| `npm run test` | Vitest — 25 testes unitários/integração |
| `npm run test:coverage` | Vitest + relatório de cobertura |
| `npm run test:e2e` | Playwright — 13 testes no browser (sobe `dev` automaticamente) |
| `npm run test:all` | **Suíte completa**: test + coverage + e2e + build |
| `npm run build` | Build de produção → `dist/` |
| `npm run preview` | Preview do build em **http://localhost:4173** |

## URLs de desenvolvimento por nicho

Substitua `localhost:5173` pelo host local:

```
http://localhost:5173/?utm_segment=medical
http://localhost:5173/?utm_segment=vet
http://localhost:5173/?utm_segment=dental
http://localhost:5173/?utm_segment=legal
http://localhost:5173/?utm_segment=spa
http://localhost:5173/?utm_segment=education
```

### Deep links (seções)

```
http://localhost:5173/?utm_segment=medical#roi
http://localhost:5173/?utm_segment=vet#contato
http://localhost:5173/?utm_segment=dental#roi&utm_source=google&utm_medium=cpc
```

## Validação manual rápida (smoke)

1. `npm run dev`
2. Abrir `/?utm_segment=vet` → label **Veterinária**
3. Ir em **ROI** → marcar disclaimer → **Calcular cenário**
4. DevTools → Console: `window.dataLayer.filter(e => e.event)`
5. Ir em **Demo** → preencher form + disclaimer → **Solicitar demo**
6. Confirmar eventos `lead_submit` e `demo_scheduled`

## Suíte automatizada

### Executar tudo de uma vez

```bash
npm run test:all
```

Ordem de execução:
1. Vitest (25 testes)
2. Cobertura (meta ≥ 80% nos módulos críticos)
3. Playwright E2E (13 testes no Chromium real)
4. Build TypeScript + Vite

### Apenas E2E (ambiente dev)

```bash
npm run test:e2e
```

O Playwright inicia `npm run dev` automaticamente (`playwright.config.ts` → `webServer`). Se o servidor já estiver rodando na porta 5173, ele é reutilizado.

### Modo interativo E2E

```bash
npm run test:e2e:ui
```

## Estrutura de testes

```
tests/
├── analytics.test.ts       # 7 — eventos dataLayer
├── utm.test.ts             # 5 — parse UTM query/hash
├── roi.test.ts             # 5 — calculadora modelada
├── segments.test.ts        # 4 — 6 nichos válidos
├── app.integration.test.ts # 4 — DOM (happy-dom)
└── e2e/
    └── dev.spec.ts         # 13 — browser real (Playwright)
```

## Resultados registrados

Ver [RESULTADOS_TESTES.md](./RESULTADOS_TESTES.md) para o último run documentado.

## Troubleshooting

| Problema | Solução |
|----------|---------|
| `playwright: command not found` | `npm install` + `npx playwright install chromium` |
| Porta 5173 em uso | Encerrar processo ou alterar porta no `vite.config.ts` |
| E2E timeout no webServer | Aguardar `npm run dev` manualmente e rodar `npm run test:e2e` |
| `dataLayer` vazio | Verificar se JS carregou (aba Network, sem bloqueio de scripts) |

## Referências

- [TESTES.md](./TESTES.md) — critérios de aceite e matriz
- [IMPLEMENTACAO.md](./IMPLEMENTACAO.md) — arquitetura
- [GTM_SETUP.md](./GTM_SETUP.md) — tags em produção
- [UTM_URLS.csv](../comercial/UTM_URLS.csv) — URLs de campanha
