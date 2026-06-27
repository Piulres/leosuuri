# KPIs e dataLayer — Sistema Bibi - ServiceOS

Referência global. Cada nicho define metas específicas em `docs/segmentos/{niche}/COMERCIAL.md` (seção 6).

## KPIs globais (por nicho / 60 dias)

| KPI | Meta | Fonte |
|-----|------|-------|
| Visitantes com `utm_segment` | 2.400 | GA4 |
| Views seção `#roi` | 480 (20%) | dataLayer |
| Leads (formulário) | 120 | CRM |
| MQL | 60 | CRM |
| **Demos qualificadas** | **30** | Calendly / CRM |
| Custo por demo | ≤ R$ 333 | Ads + SDR |
| Show rate (demo realizada) | ≥ 70% | Calendly |
| Taxa aceite disclaimer ROI | 100% (obrigatório no form) | dataLayer |

## Eventos dataLayer

Implementado em `src/analytics/dataLayer.ts` e consumido pela landing (`src/ui/app.ts`). Configurar tags no GTM conforme [GTM_SETUP.md](../tecnico/GTM_SETUP.md).

Substituir `{segment}` pelo valor do nicho (`medical`, `vet`, etc.).

### Page view segmentado

```javascript
dataLayer.push({
  event: 'page_view_segment',
  utm_segment: '{segment}',
  page_section: 'hero' // hero | roi | contato
});
```

### View da seção ROI

```javascript
dataLayer.push({
  event: 'section_view',
  section_id: 'roi',
  utm_segment: '{segment}'
});
```

### Calculadora ROI — início

```javascript
dataLayer.push({
  event: 'roi_calculator_start',
  utm_segment: '{segment}',
  unidades: null,      // ex.: consultórios, salas, processos/mês
  porte: null          // ex.: vidas, alunos, clientes ativos
});
```

### Calculadora ROI — conclusão

```javascript
dataLayer.push({
  event: 'roi_calculator_complete',
  utm_segment: '{segment}',
  resultado_modelado_pct: 87,
  disclaimer_acknowledged: true
});
```

### Clique em CTA de demo

```javascript
dataLayer.push({
  event: 'demo_cta_click',
  cta_location: 'contato', // hero | roi | contato | sticky
  utm_segment: '{segment}'
});
```

### Envio de formulário (lead)

```javascript
dataLayer.push({
  event: 'lead_submit',
  form_type: 'demo_request', // demo_request | roi_download | newsletter
  utm_segment: '{segment}',
  utm_source: '{{utm_source}}',
  utm_medium: '{{utm_medium}}',
  utm_campaign: '{{utm_campaign}}',
  utm_content: '{{utm_content}}'
});
```

### Demo agendada

```javascript
dataLayer.push({
  event: 'demo_scheduled',
  utm_segment: '{segment}',
  lead_score: 'mql' // mql | sql
});
```

### Aceite do disclaimer ROI (checkbox)

```javascript
dataLayer.push({
  event: 'roi_disclaimer_ack',
  utm_segment: '{segment}',
  context: 'form' // form | calculator | demo_deck
});
```

## Dashboard sugerido (GA4 / Looker)

1. Funil: `page_view_segment` → `section_view (roi)` → `lead_submit` → `demo_scheduled`
2. Breakdown por `utm_segment`, `utm_source`, `utm_campaign`
3. Custo por demo por canal (integração Ads + CRM)
4. Taxa de `roi_disclaimer_ack` antes de `lead_submit`

## Qualificação de demo (SQL)

Critérios mínimos para contar na meta de 30 demos:

- Cargo: decisor ou influenciador direto (CFO, sócio, diretor, gerente com budget)
- Porte: dentro do ICP do nicho (ver `COMERCIAL.md` do segmento)
- Dor confirmada: custo fixo de software, volume variável ou conciliação manual
- Próximo passo: POC, proposta ou call com stakeholder adicional
