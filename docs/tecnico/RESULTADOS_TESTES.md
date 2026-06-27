# Resultados de testes — ambiente dev

Registro da última execução completa da suíte no ambiente de desenvolvimento.

## Metadados

| Campo | Valor |
|-------|-------|
| Data | 2026-06-27 |
| Branch | `cursor/docs-campanha-comercial-6572` |
| Comando | `npm run test:all` |
| Node | 18+ |
| Browser E2E | Chromium (Playwright) |
| Servidor dev | Vite `http://localhost:5173` |

## Resumo

| Camada | Arquivos | Testes | Status |
|--------|----------|--------|--------|
| Vitest (unit + integração) | 5 | **25/25** | ✅ Passou |
| Vitest (cobertura) | — | ≥ 80% críticos | ✅ 94% statements |
| Playwright E2E (dev) | 1 | **13/13** | ✅ Passou |
| Build produção | — | tsc + vite | ✅ Passou |
| **Total** | **6** | **38** | **✅ 100%** |

## Vitest — detalhamento

| Arquivo | Testes | Status |
|---------|--------|--------|
| `tests/analytics.test.ts` | 7 | ✅ |
| `tests/utm.test.ts` | 5 | ✅ |
| `tests/roi.test.ts` | 5 | ✅ |
| `tests/segments.test.ts` | 4 | ✅ |
| `tests/app.integration.test.ts` | 4 | ✅ |

### Cobertura (módulos críticos)

| Módulo | Statements | Branches | Functions |
|--------|------------|----------|-----------|
| `src/analytics/` | 99.3% | 82.0% | 100% |
| `src/roi/` | 97.1% | 80.0% | 100% |
| `src/segments/` | 100% | 100% | 100% |
| `src/ui/app.ts` | 85.3% | 88.2% | 88.9% |
| **Total src/** | **94%** | **83.3%** | **93.3%** |

## Playwright E2E — detalhamento

| Cenário | Nicho / escopo | Status |
|---------|----------------|--------|
| Copy correta | medical | ✅ |
| Copy correta | vet | ✅ |
| Copy correta | dental | ✅ |
| Copy correta | legal | ✅ |
| Copy correta | spa | ✅ |
| Copy correta | education | ✅ |
| Fallback utm inválido | → medical | ✅ |
| `page_view_segment` no dataLayer | medical | ✅ |
| ROI + disclaimer + eventos | dental | ✅ |
| Form bloqueado sem disclaimer | legal | ✅ |
| Form + `lead_submit` + `demo_scheduled` | spa | ✅ |
| Sticky CTA `demo_cta_click` | education | ✅ |
| Nav `#roi` → `section_view` | vet | ✅ |

## Eventos dataLayer validados

- [x] `page_view_segment`
- [x] `section_view`
- [x] `roi_calculator_start`
- [x] `roi_calculator_complete`
- [x] `roi_disclaimer_ack`
- [x] `demo_cta_click`
- [x] `lead_submit`
- [x] `demo_scheduled`

## Como reproduzir

```bash
npm install
npx playwright install chromium
npm run test:all
```

Saída esperada final: `✅ Todos os testes e build concluídos com sucesso.`

## Reproduzir e atualizar este documento

Após cada release ou mudança relevante, rodar `npm run test:all` e atualizar a tabela de resumo com data e contagem de testes.
