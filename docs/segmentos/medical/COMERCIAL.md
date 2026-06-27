# Campanha B2B — Sistema Bibi - ServiceOS v2.0 | MEDICAL

**Nicho:** Saúde — clínicas, consultórios, redes ambulatoriais e operadoras de saúde ocupacional.

---

## Parâmetros da campanha

| Campo | Valor |
|-------|-------|
| Nicho | MEDICAL |
| `utm_segment` | `medical` |
| ICP | CFO / Diretor(a) Administrativo / RH em PME de saúde com **200–800 vidas** (benefício corporativo ou rede ambulatorial) |
| Meta | **30 demos qualificadas** em **60 dias** |
| Orçamento | R$ 0 orgânico + **R$ 5.000/mês** mídia paga (LinkedIn R$ 3k + Google R$ 2k) |
| Concorrente | Plano fechado: TOTVS Saúde / MV / iClinic (licença fixa) + planilha |

---

## 1. Plano de campanha

### Proposta de valor

Unificar agendamento, prontuário operacional, faturamento de convênios (TUSS) e indicadores financeiros em modelo **Pay Per Use** — sem licença fixa nem contrato de 36 meses.

### Mensagens por estágio

| Estágio | Mensagem | Canal |
|---------|----------|-------|
| Awareness | "Pare de pagar licença por cadeira vazia" | LinkedIn Ads, Google Search |
| Consideração | "Cenário modelado: ~87%* vs. ERP fechado — valide com seus números" | Landing `#roi`, webinar |
| Decisão | "Demo 15 min: sua operação no ServiceOS" | Outbound, retargeting `#contato` |

### Cronograma (60 dias)

| Semana | Ação |
|--------|------|
| 1–2 | Setup UTMs, pixels, dataLayer; landing `utm_segment=medical` |
| 1–2 | 3 posts LinkedIn (dor CFO, Pay Per Use, ROI modelado) |
| 2–4 | LinkedIn Ads: CFO, RH, "gestão clínica", "clínica médica" |
| 2–4 | Google Search: "software clínica pay per use", "ERP clínica custo" |
| 3–6 | Outbound: 150 contatos/semana (3 variações e-mail) |
| 4 | Webinar: "CFO na saúde: do custo fixo ao Pay Per Use" |
| 5–8 | Retargeting visitantes `#roi` sem demo |
| 6–8 | Battle cards + follow-up pós-demo no CRM |

---

## 2. URLs com UTM

**Base:** `https://bibi.serviceos.com.br`

### Hero

```
https://bibi.serviceos.com.br/?utm_segment=medical&utm_source=linkedin&utm_medium=paid&utm_campaign=medical_q1_2026&utm_content=hero_cfo
```

### ROI (`#roi`)

```
https://bibi.serviceos.com.br/?utm_segment=medical#roi&utm_source=google&utm_medium=cpc&utm_campaign=medical_roi_calc&utm_content=search_erp_custo
```

### Contato (`#contato`)

```
https://bibi.serviceos.com.br/?utm_segment=medical#contato&utm_source=outbound&utm_medium=email&utm_campaign=medical_sdr_w1&utm_content=cta_demo_15min
```

---

## 3. Copy

### Anúncio (LinkedIn Ads)

**Headline:** ERP de clínica sem licença fixa?

**Texto:** Seu custo de software não deveria crescer mais rápido que sua receita. O **Sistema Bibi - ServiceOS** cobra Pay Per Use: pague por procedimento processado, não por cadeira vazia. Cenário modelado*: economia de **~87%** vs. plano fechado. Demo de 15 min.

*Cenário ilustrativo. Resultados reais variam.

### Post LinkedIn

CFO de clínica: você sabe quanto custa *cada* consulta em software?

A maioria das PMEs paga licença fixa mesmo quando o volume cai. O **Sistema Bibi - ServiceOS** é **Pay Per Use** — agendamento, convênios e financeiro numa plataforma.

Modelamos um cenário (200–800 vidas): economia projetada de **~87%*** vs. ERP fechado. Não é promessa — é simulação.

Comente **DEMO** ou use a calculadora de ROI (link nos comentários).

*Inferência com premissas documentadas.

### E-mail outbound — Variação A (CFO)

**Assunto:** {{empresa}} — licença de ERP ou custo variável?

Olá {{nome}}, clínicas com {{vidas}} vidas costumam gastar R$ {{ticket}}/mês em ERP fixo. O **Sistema Bibi - ServiceOS** cobra por uso real. Cenário modelado: **~87%*** de economia. Demo de 15 min? → {{url_contato}}

### Variação B (Dir. Administrativo)

**Assunto:** Menos planilha, mais margem por procedimento

{{nome}}, muitas clínicas conciliam convênio em planilha e só veem a margem no fechamento. ServiceOS unifica o fluxo com **Pay Per Use**. Validamos o cenário **~87%*** em 15 min → {{url_roi}}

### Variação C (RH)

**Assunto:** Benefício interno sem estourar budget de TI

{{nome}}, para {{vidas}} colaboradores, plataforma fixa pesa no RH. **Pay Per Use** alinhado ao volume real. Cenário modelado **~87%*** vs. contrato fechado. Agenda? → {{url_contato}}

---

## 4. Roteiro de demo — 15 min

| Tempo | Bloco | Conteúdo |
|-------|-------|----------|
| 0–2 | Abertura | Pay Per Use + ROI modelado da {{empresa}} |
| 2–5 | Diagnóstico | Licença fixa, conciliação convênio, margem opaca |
| 5–8 | Produto | Agendamento → atendimento → faturamento TUSS |
| 8–11 | Pay Per Use | Simulador: volume → custo variável vs. fixo |
| 11–13 | ROI | Cenário **~87%*** com premissas na tela |
| 13–15 | CTA | POC 30 dias ou call com TI/contabilidade |

**Regra:** verbalizar que 87% é cenário modelado, não garantia.

---

## 5. Battle card vs. plano fechado (TOTVS / MV / iClinic)

| Critério | ServiceOS | Plano fechado |
|----------|-----------|---------------|
| Preço | Por procedimento/uso | Licença + manutenção |
| Contrato | Flexível | 24–36 meses |
| Convênios / TUSS | Nativo medical | Módulo extra |
| Sazonalidade | Custo variável | Fixo em baixa |
| ROI | ~87% modelado* | — |

**Ganhamos:** PME 200–800 vidas, volume variável, dor com custo fixo.  
**Perdemos:** Hospital grande, ERP corporativo homologado.

Ver também: [BATTLE_CARD_PLANO_FECHADO.md](../../comercial/BATTLE_CARD_PLANO_FECHADO.md)

---

## 6. KPIs e dataLayer

Meta: **30 demos** em 60 dias | Visitantes: 2.400 | Leads: 120 | MQL: 60

```javascript
dataLayer.push({ event: 'page_view_segment', utm_segment: 'medical', page_section: 'hero' });
dataLayer.push({ event: 'roi_calculator_complete', utm_segment: 'medical', resultado_modelado_pct: 87, disclaimer_acknowledged: true });
dataLayer.push({ event: 'demo_scheduled', utm_segment: 'medical', lead_score: 'sql' });
```

Referência completa: [KPIS_DATALAYER.md](../../comercial/KPIS_DATALAYER.md)
