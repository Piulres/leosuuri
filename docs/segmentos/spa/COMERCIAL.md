# Campanha B2B — Sistema Bibi - ServiceOS v2.0 | SPA

**Nicho:** Spa, estética, wellness — clínicas de estética, spas, studios e redes de bem-estar.

---

## Parâmetros da campanha

| Campo | Valor |
|-------|-------|
| Nicho | SPA |
| `utm_segment` | `spa` |
| ICP | Proprietário(a) / Gerente Comercial em operação com **2–10 salas** ou **500–2.500 atendimentos/mês** (pacotes, assinaturas, comissões) |
| Meta | **30 demos qualificadas** em **60 dias** |
| Orçamento | R$ 0 orgânico + **R$ 5.000/mês** mídia paga |
| Concorrente | Plano fechado: Belasis / Trinks / sistema de salão com licença fixa |

---

## 1. Plano de campanha

### Proposta de valor

Agenda, comandas, pacotes, comissões de profissionais, estoque e CRM em **Pay Per Use** — ideal para sazonalidade (verão, datas comemorativas) e redes em expansão.

### Mensagens por estágio

| Estágio | Mensagem | Canal |
|---------|----------|-------|
| Awareness | "Software de spa que não cobra no mês fraco" | Instagram, LinkedIn, Google |
| Consideração | "~87%* modelado vs. licença + comissão manual em planilha" | `#roi` |
| Decisão | "Demo: margem por pacote e por profissional" | Outbound, `#contato` |

### Cronograma (60 dias)

| Semana | Ação |
|--------|------|
| 1–2 | Landing `utm_segment=spa`; Reels/carrossel custo fixo |
| 2–4 | Meta Ads: donos estética/spa, gestores rede |
| 2–4 | Google: "software spa gestão", "sistema clínica estética" |
| 3–6 | Outbound redes regionais e franquias wellness |
| 4 | Webinar: "Comissão + pacotes sem planilha" |
| 5–8 | Retargeting Black Friday / verão (sazonal) |

---

## 2. URLs com UTM

### Hero

```
https://bibi.serviceos.com.br/?utm_segment=spa&utm_source=instagram&utm_medium=paid&utm_campaign=spa_q1_2026&utm_content=hero_proprietario
```

### ROI

```
https://bibi.serviceos.com.br/?utm_segment=spa#roi&utm_source=google&utm_medium=cpc&utm_campaign=spa_roi_calc&utm_content=search_software_spa
```

### Contato

```
https://bibi.serviceos.com.br/?utm_segment=spa#contato&utm_source=outbound&utm_medium=email&utm_campaign=spa_sdr_w1&utm_content=cta_demo_15min
```

---

## 3. Copy

### Anúncio

**Headline:** Spa com agenda vazia ainda paga licença cheia?

**Texto:** **Sistema Bibi - ServiceOS** — Pay Per Use para estética e wellness. Atendimentos, pacotes e comissões sem mensalidade fixa. Cenário **~87%*** modelado. Demo 15 min.

### Post LinkedIn / Instagram

Você paga o mesmo software em janeiro e em dezembro — mas o faturamento não é o mesmo.

**ServiceOS** cobra por atendimento. Comissões e pacotes integrados. **~87%*** em cenário modelado vs. Belasis/Trinks.

**DEMO** no link da bio.

### E-mail — A (Proprietário)

**Assunto:** {{empresa}} — mensalidade fixa ou custo por atendimento?

### B (Gerente Comercial)

**Assunto:** Pacotes e comissões sem planilha no fim do mês

### C (Franquia wellness)

**Assunto:** Nova unidade sem novo contrato de software

CTAs → `{{url_contato}}` | **~87%*** = inferência modelada.

---

## 4. Roteiro de demo — 15 min

| Tempo | Bloco |
|-------|-------|
| 0–2 | Sazonalidade spa + Pay Per Use |
| 2–5 | Agenda, comandas, profissionais |
| 5–8 | Pacotes, assinaturas, comissões |
| 8–11 | Simulador atendimentos/mês × ticket |
| 11–13 | ROI **~87%*** |
| 13–15 | POC unidade ou temporada piloto |

---

## 5. Battle card vs. Belasis / Trinks

| Critério | ServiceOS | Plano fechado |
|----------|-----------|---------------|
| Mensalidade | Variável (uso) | Fixa |
| Sazonalidade | Custo acompanha | Igual todo mês |
| Comissões | Integrado | Planilha / módulo |
| Multi-unidade | Pay Per Use | Licença × loja |

---

## 6. KPIs e dataLayer

```javascript
dataLayer.push({ event: 'page_view_segment', utm_segment: 'spa', page_section: 'hero' });
dataLayer.push({ event: 'roi_calculator_complete', utm_segment: 'spa', resultado_modelado_pct: 87, disclaimer_acknowledged: true });
dataLayer.push({ event: 'demo_scheduled', utm_segment: 'spa', lead_score: 'sql' });
```

Meta: 30 demos. Ver [KPIS_DATALAYER.md](../../comercial/KPIS_DATALAYER.md)
