# Implementação técnica — Landing e analytics

Landing page do **Sistema Bibi - ServiceOS v2.0** com suporte aos 6 nichos via `utm_segment`.

## Stack

| Camada | Tecnologia |
|--------|------------|
| Build | Vite 6 + TypeScript |
| Hospedagem | Netlify (`netlify.toml`) |
| Testes | Vitest + happy-dom |
| Analytics | `window.dataLayer` (GTM-ready) |

## Estrutura do código

```
src/
├── analytics/
│   ├── dataLayer.ts    # Eventos documentados em KPIS_DATALAYER.md
│   └── utm.ts          # Parse de UTMs (query + hash)
├── roi/
│   └── calculator.ts   # Cenário modelado (~87% teto)
├── segments/
│   └── config.ts       # Copy e premissas por nicho
├── ui/
│   └── app.ts          # Binding DOM + tracking
├── main.ts
└── style.css
```

## Seções da landing

| Seção | ID | Eventos |
|-------|-----|---------|
| Hero | `#top` | `page_view_segment`, `demo_cta_click` |
| ROI | `#roi` | `section_view`, `roi_calculator_*`, `roi_disclaimer_ack` |
| Contato | `#contato` | `section_view`, `lead_submit`, `demo_scheduled` |

## Segmentação por URL

```
/?utm_segment=medical
/?utm_segment=vet
/?utm_segment=dental
/?utm_segment=legal
/?utm_segment=spa
/?utm_segment=education
```

Segmento inválido ou ausente → fallback `medical`.

## Comandos

```bash
npm install
npx playwright install chromium   # primeira vez (E2E)
npm run dev        # http://localhost:5173
npm run build      # dist/
npm run test       # 25 testes Vitest
npm run test:e2e   # 13 testes Playwright (dev)
npm run test:all   # suíte completa + build
```

Ver [AMBIENTE_DEV.md](./AMBIENTE_DEV.md) para guia completo do ambiente dev.

## Deploy Netlify

1. Conectar repositório ao Netlify
2. Build: `npm run build` | Publish: `dist`
3. Configurar domínio `bibi.serviceos.com.br`
4. Importar container GTM (ver [GTM_SETUP.md](./GTM_SETUP.md))

## Integração CRM (próximo passo)

O formulário de demo dispara `lead_submit` e `demo_scheduled` no `dataLayer`. Para produção:

1. GTM → tag GA4 Event para cada evento
2. Webhook Netlify Function ou Zapier no `lead_submit`
3. Calendly embed com callback `demo_scheduled`

## Referências

- [KPIS_DATALAYER.md](../comercial/KPIS_DATALAYER.md)
- [UTM_URLS.csv](../comercial/UTM_URLS.csv)
- [TESTES.md](./TESTES.md)
