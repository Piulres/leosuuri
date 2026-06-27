# leosuuri

**Sistema Bibi - ServiceOS v2.0** — plataforma Pay Per Use multi-nicho (saúde, vet, odonto, jurídico, spa, educação).

## Quick start

```bash
npm install
npx playwright install chromium   # primeira vez
npm run dev      # landing em http://localhost:5173
npm run test     # 25 testes Vitest
npm run test:e2e # 13 testes E2E no browser
npm run test:all # suíte completa + build
```

### URLs de teste por nicho

- `/?utm_segment=medical`
- `/?utm_segment=vet`
- `/?utm_segment=dental`
- `/?utm_segment=legal`
- `/?utm_segment=spa`
- `/?utm_segment=education`

## Documentação

### Comercial

| Recurso | Caminho |
|---------|---------|
| Índice comercial | [docs/comercial/README.md](docs/comercial/README.md) |
| Padrões (UTM, ROI, nomenclatura) | [docs/comercial/PADROES.md](docs/comercial/PADROES.md) |
| KPIs e dataLayer | [docs/comercial/KPIS_DATALAYER.md](docs/comercial/KPIS_DATALAYER.md) |
| URLs UTM (CSV) | [docs/comercial/UTM_URLS.csv](docs/comercial/UTM_URLS.csv) |
| Battle card genérico | [docs/comercial/BATTLE_CARD_PLANO_FECHADO.md](docs/comercial/BATTLE_CARD_PLANO_FECHADO.md) |

### Técnico

| Recurso | Caminho |
|---------|---------|
| Ambiente dev | [docs/tecnico/AMBIENTE_DEV.md](docs/tecnico/AMBIENTE_DEV.md) |
| Implementação | [docs/tecnico/IMPLEMENTACAO.md](docs/tecnico/IMPLEMENTACAO.md) |
| Testes (38 auto) | [docs/tecnico/TESTES.md](docs/tecnico/TESTES.md) |
| Resultados testes | [docs/tecnico/RESULTADOS_TESTES.md](docs/tecnico/RESULTADOS_TESTES.md) |
| GTM / GA4 | [docs/tecnico/GTM_SETUP.md](docs/tecnico/GTM_SETUP.md) |

### Planos de campanha por nicho

- [Medical](docs/segmentos/medical/COMERCIAL.md)
- [Vet](docs/segmentos/vet/COMERCIAL.md)
- [Dental](docs/segmentos/dental/COMERCIAL.md)
- [Legal](docs/segmentos/legal/COMERCIAL.md)
- [Spa](docs/segmentos/spa/COMERCIAL.md)
- [Education](docs/segmentos/education/COMERCIAL.md)

## Deploy

Configuração Netlify em [netlify.toml](netlify.toml): build `npm run build`, publish `dist/`.
