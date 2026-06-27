# Campanha B2B — Sistema Bibi - ServiceOS v2.0 | DENTAL

**Nicho:** Odontologia — clínicas, ortodontia, redes odontológicas e franquias.

---

## Parâmetros da campanha

| Campo | Valor |
|-------|-------|
| Nicho | DENTAL |
| `utm_segment` | `dental` |
| ICP | Sócio(a) / CFO em clínica ou rede odontológica com **2–12 cadeiras** ou **1.000–5.000 procedimentos/mês** |
| Meta | **30 demos qualificadas** em **60 dias** |
| Orçamento | R$ 0 orgânico + **R$ 5.000/mês** mídia paga |
| Concorrente | Plano fechado: Dental Office / Easy Dental / Clinicorp (licença por cadeira) |

---

## 1. Plano de campanha

### Proposta de valor

Agenda por cadeira, odontograma, planos de tratamento, convênios odontológicos e financeiro em **Pay Per Use** — sem pagar por cadeira ociosa.

### Mensagens por estágio

| Estágio | Mensagem | Canal |
|---------|----------|-------|
| Awareness | "Pare de pagar licença por cadeira vazia" | LinkedIn, Google, Instagram |
| Consideração | "ROI modelado ~87%* vs. licença por cadeira" | `#roi` |
| Decisão | "Demo: margem por plano de tratamento" | Outbound sócios, `#contato` |

### Cronograma (60 dias)

| Semana | Ação |
|--------|------|
| 1–2 | Landing `utm_segment=dental`; conteúdo "custo por cadeira" |
| 2–4 | LinkedIn Ads: sócios odonto, gestores de rede |
| 2–4 | Google: "software odontológico pay per use", "sistema clínica dental" |
| 3–6 | Outbound franquias e redes regionais |
| 4 | Webinar: "Financeiro odontológico sem licença fixa" |
| 5–8 | Retargeting ortodontia (alto ticket, longo ciclo) |

---

## 2. URLs com UTM

### Hero

```
https://bibi.serviceos.com.br/?utm_segment=dental&utm_source=linkedin&utm_medium=paid&utm_campaign=dental_q1_2026&utm_content=hero_socio
```

### ROI

```
https://bibi.serviceos.com.br/?utm_segment=dental#roi&utm_source=google&utm_medium=cpc&utm_campaign=dental_roi_calc&utm_content=search_licenca_cadeira
```

### Contato

```
https://bibi.serviceos.com.br/?utm_segment=dental#contato&utm_source=outbound&utm_medium=email&utm_campaign=dental_sdr_w1&utm_content=cta_demo_15min
```

---

## 3. Copy

### Anúncio

**Headline:** Paga licença por cadeira mesmo quando está vazia?

**Texto:** **Sistema Bibi - ServiceOS**: Pay Per Use odontológico. Procedimentos, planos e convênios sem licença fixa por cadeira. Cenário modelado **~87%***. Demo 15 min.

### Post LinkedIn

Sócio odonto: sua licença de software custa o mesmo com 40% ou 100% de ocupação das cadeiras?

**ServiceOS** cobra por procedimento processado. Cenário modelado **~87%*** vs. Dental Office / planos por cadeira.

Comente **DEMO**.

### E-mail — A (Sócio)

**Assunto:** {{empresa}} — licença por cadeira ou por procedimento?

### B (CFO rede)

**Assunto:** Margem do plano de tratamento vs. custo de TI

### C (Franquia)

**Assunto:** Padronizar rede sem multiplicar contrato

Três variações com CTA → `{{url_contato}}` e menção a **~87%*** modelado.

---

## 4. Roteiro de demo — 15 min

| Tempo | Bloco |
|-------|-------|
| 0–2 | Custo por cadeira vs. Pay Per Use |
| 2–5 | Agenda, odontograma, plano de tratamento |
| 5–8 | Convênio + particulares + parcelamento |
| 8–11 | Simulador: cadeiras × ocupação × procedimentos |
| 11–13 | ROI **~87%*** |
| 13–15 | POC unidade piloto |

---

## 5. Battle card vs. Dental Office / Clinicorp

| Critério | ServiceOS | Licença por cadeira |
|----------|-----------|---------------------|
| Modelo | Por procedimento | Por cadeira/mês |
| Cadeira ociosa | Sem custo extra | Paga igual |
| Rede/franquia | Escala variável | Licença × cadeira |
| Ortodontia longa | Custo alinhado ao fluxo | Fixo |

---

## 6. KPIs e dataLayer

```javascript
dataLayer.push({ event: 'page_view_segment', utm_segment: 'dental', page_section: 'roi' });
dataLayer.push({ event: 'roi_calculator_complete', utm_segment: 'dental', resultado_modelado_pct: 87, disclaimer_acknowledged: true });
dataLayer.push({ event: 'demo_scheduled', utm_segment: 'dental', lead_score: 'sql' });
```

Meta: 30 demos em 60 dias. Ver [KPIS_DATALAYER.md](../../comercial/KPIS_DATALAYER.md)
