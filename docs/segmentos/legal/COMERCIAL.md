# Campanha B2B — Sistema Bibi - ServiceOS v2.0 | LEGAL

**Nicho:** Jurídico — escritórios de advocacia, departamentos jurídicos e boutiques especializadas.

---

## Parâmetros da campanha

| Campo | Valor |
|-------|-------|
| Nicho | LEGAL |
| `utm_segment` | `legal` |
| ICP | Sócio(a) administrador / CFO / Head de Legal Ops em escritório com **15–80 advogados** ou **200–1.000 processos ativos** |
| Meta | **30 demos qualificadas** em **60 dias** |
| Orçamento | R$ 0 orgânico + **R$ 5.000/mês** mídia paga |
| Concorrente | Plano fechado: Projuris / Astrea / SAJ / licença por usuário |

---

## 1. Plano de campanha

### Proposta de valor

Gestão de processos, timesheet, honorários, faturamento e indicadores de produtividade em **Pay Per Use** — sem licença por advogado ocioso ou estagiário sazonal.

### Mensagens por estágio

| Estágio | Mensagem | Canal |
|---------|----------|-------|
| Awareness | "Licença por usuário enquanto o escritório contrata e desliga?" | LinkedIn, OAB regional, Google |
| Consideração | "Cenário modelado ~87%* vs. licença × headcount" | `#roi` |
| Decisão | "Demo: custo por processo vs. custo por assento" | Outbound sócios, `#contato` |

### Cronograma (60 dias)

| Semana | Ação |
|--------|------|
| 1–2 | Landing `utm_segment=legal`; artigos Legal Ops |
| 2–4 | LinkedIn Ads: sócios, legal ops, CFO escritório |
| 2–4 | Google: "software jurídico pay per use", "gestão escritório advocacia" |
| 3–6 | Outbound boutiques e full service regionais |
| 4 | Webinar: "Legal Ops: TCO de software jurídico" |
| 5–8 | Retargeting + parcerias contabilidade jurídica |

---

## 2. URLs com UTM

### Hero

```
https://bibi.serviceos.com.br/?utm_segment=legal&utm_source=linkedin&utm_medium=paid&utm_campaign=legal_q1_2026&utm_content=hero_socio
```

### ROI

```
https://bibi.serviceos.com.br/?utm_segment=legal#roi&utm_source=google&utm_medium=cpc&utm_campaign=legal_roi_calc&utm_content=search_licenca_usuario
```

### Contato

```
https://bibi.serviceos.com.br/?utm_segment=legal#contato&utm_source=outbound&utm_medium=email&utm_campaign=legal_sdr_w1&utm_content=cta_demo_15min
```

---

## 3. Copy

### Anúncio

**Headline:** Escritório de advocacia: paga por assento ou por processo?

**Texto:** **Sistema Bibi - ServiceOS** — Pay Per Use jurídico. Processos, timesheet e faturamento sem licença fixa por usuário. Cenário modelado **~87%***. Demo 15 min.

### Post LinkedIn

Sócio administrador: você paga licença para 80 advogados no mês que 12 estão em audiências externas o dia todo?

**ServiceOS** alinha software ao volume de processos e atos faturáveis. **~87%*** em cenário modelado vs. Projuris/licença por usuário.

**DEMO** nos comentários.

### E-mail — A (Sócio)

**Assunto:** {{empresa}} — TCO por usuário ou por processo?

### B (Legal Ops)

**Assunto:** Timesheet que não combina com licença ociosa

### C (CFO escritório)

**Assunto:** Margem por cliente vs. custo fixo de plataforma

CTAs → `{{url_contato}}` | Disclaimer **~87%*** modelado.

---

## 4. Roteiro de demo — 15 min

| Tempo | Bloco |
|-------|-------|
| 0–2 | Licença/usuário vs. Pay Per Use |
| 2–5 | Processos, prazos, produtividade |
| 5–8 | Timesheet → honorários → faturamento |
| 8–11 | Simulador: processos ativos × usuários |
| 11–13 | ROI **~87%*** |
| 13–15 | POC área trabalhista ou cível |

---

## 5. Battle card vs. Projuris / licença por usuário

| Critério | ServiceOS | Plano fechado |
|----------|-----------|---------------|
| Preço | Por processo/uso | Por usuário/mês |
| Sazonalidade contratações | Flexível | Licenças ociosas |
| Boutique vs. full | Mesmo modelo | Tier por assento |
| TCO 24 meses | Modelado ~87%* | Previsível mas alto |

---

## 6. KPIs e dataLayer

```javascript
dataLayer.push({ event: 'page_view_segment', utm_segment: 'legal', page_section: 'hero' });
dataLayer.push({ event: 'roi_calculator_start', utm_segment: 'legal', porte: 500 });
dataLayer.push({ event: 'demo_scheduled', utm_segment: 'legal', lead_score: 'sql' });
```

Meta: 30 demos. Ver [KPIS_DATALAYER.md](../../comercial/KPIS_DATALAYER.md)
