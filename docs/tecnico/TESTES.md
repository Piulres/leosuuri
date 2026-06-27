# Testes — Sistema Bibi - ServiceOS Landing

## Executar

```bash
npm install
npm run test
npm run test:coverage
```

## Suites

| Arquivo | Escopo |
|---------|--------|
| `tests/analytics.test.ts` | Todos os eventos `dataLayer` documentados |
| `tests/utm.test.ts` | Parse query/hash, merge, buildHeroUrl |
| `tests/roi.test.ts` | Calculadora ROI modelada, teto 87%, disclaimer |
| `tests/segments.test.ts` | 6 nichos, validação `utm_segment` |
| `tests/app.integration.test.ts` | DOM: init, ROI form, lead form, troca de nicho |

## Critérios de aceite

- [x] 6 segmentos válidos em `VALID_SEGMENTS`
- [x] Eventos: `page_view_segment`, `section_view`, `roi_calculator_start`, `roi_calculator_complete`, `demo_cta_click`, `lead_submit`, `demo_scheduled`, `roi_disclaimer_ack`
- [x] Formulário de demo **bloqueado** sem aceite do disclaimer ROI
- [x] ROI exibido com nota de cenário modelado (não promessa)
- [x] `npm run build` sem erros TypeScript

## Testes manuais (smoke)

Após `npm run dev`:

1. Abrir `/?utm_segment=vet` → headline de veterinária
2. Calcular ROI com checkbox marcado → resultado visível
3. Abrir DevTools → `window.dataLayer` contém `roi_calculator_complete`
4. Enviar demo sem checkbox → mensagem de erro
5. Enviar demo com checkbox → `lead_submit` + `demo_scheduled`
6. Clicar sticky CTA → `demo_cta_click` com `cta_location: sticky`

## Cobertura esperada

Módulos críticos (`analytics/`, `roi/`, `segments/`, `ui/app.ts`) com cobertura de statements ≥ 80% após `npm run test:coverage`.
