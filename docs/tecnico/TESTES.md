# Testes — Sistema Bibi - ServiceOS Landing

## Executar no ambiente dev

```bash
npm install
npx playwright install chromium   # primeira vez
npm run test:all                  # suíte completa (recomendado)
```

| Comando | Escopo |
|---------|--------|
| `npm run test` | 25 testes Vitest (unit + integração DOM) |
| `npm run test:coverage` | Vitest + cobertura v8 |
| `npm run test:e2e` | 13 testes Playwright no browser (dev server auto) |
| `npm run test:all` | test → coverage → e2e → build |

Guia completo: [AMBIENTE_DEV.md](./AMBIENTE_DEV.md)  
Últimos resultados: [RESULTADOS_TESTES.md](./RESULTADOS_TESTES.md)

## Matriz de testes

### Camada 1 — Vitest (happy-dom)

| Arquivo | Testes | Escopo |
|---------|--------|--------|
| `tests/analytics.test.ts` | 7 | Todos os eventos `dataLayer` documentados |
| `tests/utm.test.ts` | 5 | Parse query/hash, merge, buildHeroUrl |
| `tests/roi.test.ts` | 5 | Calculadora ROI modelada, teto 87%, disclaimer |
| `tests/segments.test.ts` | 4 | 6 nichos, validação `utm_segment` |
| `tests/app.integration.test.ts` | 4 | DOM: init, ROI form, lead form, troca de nicho |

### Camada 2 — Playwright E2E (browser real + `npm run dev`)

| Arquivo | Testes | Escopo |
|---------|--------|--------|
| `tests/e2e/dev.spec.ts` | 13 | 6 nichos, fallback, dataLayer, ROI, forms, CTA, navegação |

**Total: 38 testes automatizados**

## Critérios de aceite

- [x] 6 segmentos válidos em `VALID_SEGMENTS`
- [x] Eventos: `page_view_segment`, `section_view`, `roi_calculator_start`, `roi_calculator_complete`, `demo_cta_click`, `lead_submit`, `demo_scheduled`, `roi_disclaimer_ack`
- [x] Formulário de demo **bloqueado** sem aceite do disclaimer ROI
- [x] ROI exibido com nota de cenário modelado (não promessa)
- [x] `npm run build` sem erros TypeScript
- [x] E2E valida copy por nicho no ambiente dev
- [x] Cobertura ≥ 80% nos módulos críticos

## Testes manuais (smoke opcional)

Após `npm run dev` (http://localhost:5173):

1. `/?utm_segment=vet` → headline de veterinária
2. `#roi` → calcular com checkbox → resultado visível
3. DevTools → `window.dataLayer` contém `roi_calculator_complete`
4. `#contato` → enviar sem checkbox → erro (HTML5 ou mensagem JS)
5. Enviar com checkbox → `lead_submit` + `demo_scheduled`
6. Sticky CTA → `demo_cta_click` com `cta_location: sticky`

## Cobertura esperada

Módulos críticos (`analytics/`, `roi/`, `segments/`, `ui/app.ts`) com cobertura de statements ≥ 80% após `npm run test:coverage`. Atual: **~94%**.

## Configuração

- Vitest: `vitest.config.ts` (environment: happy-dom)
- Playwright: `playwright.config.ts` (webServer: `npm run dev`, porta 5173)
- Script agregador: `scripts/test-all.mjs`
