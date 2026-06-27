# Campanha B2B — Sistema Bibi - ServiceOS v2.0 | EDUCATION

**Nicho:** Educação — escolas, cursos livres, edtechs operacionais e redes de ensino.

---

## Parâmetros da campanha

| Campo | Valor |
|-------|-------|
| Nicho | EDUCATION |
| `utm_segment` | `education` |
| ICP | Diretor(a) Financeiro / COO / Mantenedor em instituição com **300–2.000 alunos** ou **3–15 unidades** |
| Meta | **30 demos qualificadas** em **60 dias** |
| Orçamento | R$ 0 orgânico + **R$ 5.000/mês** mídia paga |
| Concorrente | Plano fechado: TOTVS Educacional / Sophia / Sponte / licença por aluno fixa |

---

## 1. Plano de campanha

### Proposta de valor

Matrículas, mensalidades, frequência, comunicação e indicadores financeiros em **Pay Per Use** — sem pagar licença cheia em períodos de recesso ou evasão.

### Mensagens por estágio

| Estágio | Mensagem | Canal |
|---------|----------|-------|
| Awareness | "ERP escolar que não cobra igual em janeiro e em julho" | LinkedIn, Google, eventos mantenedores |
| Consideração | "~87%* modelado vs. licença por aluno/matrícula fixa" | `#roi` |
| Decisão | "Demo: custo por aluno ativo vs. contrato fechado" | Outbound, `#contato` |

### Cronograma (60 dias)

| Semana | Ação |
|--------|------|
| 1–2 | Landing `utm_segment=education`; conteúdo TCO educacional |
| 2–4 | LinkedIn Ads: CFO escolas, mantenedores, COO |
| 2–4 | Google: "software escola pay per use", "gestão educacional custo" |
| 3–6 | Outbound redes com 3+ unidades |
| 4 | Webinar: "Financeiro da escola sem licença ociosa" |
| 5–8 | Retargeting pré-rematrícula |

---

## 2. URLs com UTM

### Hero

```
https://bibi.serviceos.com.br/?utm_segment=education&utm_source=linkedin&utm_medium=paid&utm_campaign=education_q1_2026&utm_content=hero_cfo
```

### ROI

```
https://bibi.serviceos.com.br/?utm_segment=education#roi&utm_source=google&utm_medium=cpc&utm_campaign=education_roi_calc&utm_content=search_erp_escola
```

### Contato

```
https://bibi.serviceos.com.br/?utm_segment=education#contato&utm_source=outbound&utm_medium=email&utm_campaign=education_sdr_w1&utm_content=cta_demo_15min
```

---

## 3. Copy

### Anúncio

**Headline:** Escola: paga ERP cheio com 15% de evasão?

**Texto:** **Sistema Bibi - ServiceOS** — Pay Per Use educacional. Matrículas, mensalidades e gestão por aluno **ativo**. Cenário modelado **~87%***. Demo 15 min.

### Post LinkedIn

Diretor financeiro: sua licença escolar custa o mesmo com 1.800 ou 1.200 alunos pagantes?

**ServiceOS** alinha TI ao aluno ativo e à operação real. **~87%*** em cenário modelado vs. TOTVS Educacional / licença fixa.

Comente **DEMO**.

### E-mail — A (CFO)

**Assunto:** {{instituicao}} — licença por aluno matriculado ou ativo?

### B (Mantenedor)

**Assunto:** TCO de software em rede com {{unidades}} unidades

### C (COO)

**Assunto:** Rematrícula sem renegociar contrato de ERP

CTAs → `{{url_contato}}` | **~87%*** = cenário ilustrativo.

---

## 4. Roteiro de demo — 15 min

| Tempo | Bloco |
|-------|-------|
| 0–2 | Aluno ativo vs. licença fixa |
| 2–5 | Matrícula, mensalidade, inadimplência |
| 5–8 | Frequência, comunicação, multi-unidade |
| 8–11 | Simulador: alunos × mensalidade × churn |
| 11–13 | ROI **~87%*** |
| 13–15 | POC unidade ou semestre piloto |

---

## 5. Battle card vs. TOTVS Educacional / licença fixa

| Critério | ServiceOS | Plano fechado |
|----------|-----------|---------------|
| Preço | Por aluno/uso ativo | Licença + aluno |
| Recesso / férias | Custo variável | Fixo |
| Evasão | Não paga ocioso | Contrato cheio |
| Rede | Escala sem × licença | Por unidade |

---

## 6. KPIs e dataLayer

```javascript
dataLayer.push({ event: 'page_view_segment', utm_segment: 'education', page_section: 'hero' });
dataLayer.push({ event: 'roi_calculator_start', utm_segment: 'education', porte: 1200, unidades: 5 });
dataLayer.push({ event: 'demo_scheduled', utm_segment: 'education', lead_score: 'sql' });
```

Meta: 30 demos. Ver [KPIS_DATALAYER.md](../../comercial/KPIS_DATALAYER.md)
