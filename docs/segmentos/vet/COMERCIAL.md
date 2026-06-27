# Campanha B2B — Sistema Bibi - ServiceOS v2.0 | VET

**Nicho:** Veterinária — clínicas, hospitais veterinários, pet shops com serviços clínicos.

---

## Parâmetros da campanha

| Campo | Valor |
|-------|-------|
| Nicho | VET |
| `utm_segment` | `vet` |
| ICP | Sócio(a) / Gerente Financeiro em rede ou clínica vet com **3–15 unidades** ou **800–3.000 atendimentos/mês** |
| Meta | **30 demos qualificadas** em **60 dias** |
| Orçamento | R$ 0 orgânico + **R$ 5.000/mês** mídia paga |
| Concorrente | Plano fechado: SimplesVet / VetSoft / ERP genérico + planilha |

---

## 1. Plano de campanha

### Proposta de valor

Gestão de agenda, prontuário pet, estoque de insumos, pacotes e faturamento em **Pay Per Use** — ideal para sazonalidade (vacinas, castrações, alta temporada).

### Mensagens por estágio

| Estágio | Mensagem | Canal |
|---------|----------|-------|
| Awareness | "Software vet que não cobra no mês que a agenda esvazia" | Instagram Ads, LinkedIn, Google |
| Consideração | "Simule ~87%* de economia vs. licença fixa por unidade" | `#roi`, parcerias distribuidores pet |
| Decisão | "Veja seu ticket médio e margem por procedimento em 15 min" | Outbound, `#contato` |

### Cronograma (60 dias)

| Semana | Ação |
|--------|------|
| 1–2 | Landing `utm_segment=vet`; posts em grupos vet + LinkedIn |
| 2–4 | Meta/Instagram Ads: donos de clínica vet, gestores |
| 2–4 | Google: "software veterinário preço", "sistema clínica vet" |
| 3–6 | Outbound para redes com 3+ unidades |
| 4 | Webinar com distribuidor pet: "Margem na clínica veterinária" |
| 5–8 | Retargeting + indicação pós-demo |

---

## 2. URLs com UTM

### Hero

```
https://bibi.serviceos.com.br/?utm_segment=vet&utm_source=instagram&utm_medium=paid&utm_campaign=vet_q1_2026&utm_content=hero_socio
```

### ROI

```
https://bibi.serviceos.com.br/?utm_segment=vet#roi&utm_source=google&utm_medium=cpc&utm_campaign=vet_roi_calc&utm_content=search_software_vet
```

### Contato

```
https://bibi.serviceos.com.br/?utm_segment=vet#contato&utm_source=outbound&utm_medium=email&utm_campaign=vet_sdr_w1&utm_content=cta_demo_15min
```

---

## 3. Copy

### Anúncio

**Headline:** Clínica vet: paga licença mesmo em janeiro vazio?

**Texto:** O **Sistema Bibi - ServiceOS** é Pay Per Use — cobrança por atendimento processado. Cenário modelado*: **~87%** vs. ERP com licença por unidade. Agende 15 min.

*Cenário ilustrativo.

### Post LinkedIn

Sócio de clínica vet: quantas licenças você paga por unidade que não fatura no pico certo?

**ServiceOS** alinha custo de software ao volume real: agenda, prontuário, estoque e financeiro. Cenário modelado **~87%*** vs. plano fechado.

**DEMO** nos comentários.

### E-mail — A (Sócio)

**Assunto:** {{empresa}} — licença por unidade ou por atendimento?

{{nome}}, redes vet com {{unidades}} unidades pagam fixo mesmo na baixa. ServiceOS: **Pay Per Use**. Cenário **~87%*** → {{url_contato}}

### B (Gerente Financeiro)

**Assunto:** Margem por procedimento (consulta, cirurgia, pacote)

Conciliação manual entre caixa e estoque? Demo de 15 min com simulador → {{url_roi}}

### C (Expansão)

**Assunto:** Abrir unidade sem multiplicar licença

Nova unidade sem novo contrato de 36 meses. Modelo variável. **~87%*** modelado → {{url_contato}}

---

## 4. Roteiro de demo — 15 min

| Tempo | Bloco |
|-------|-------|
| 0–2 | Abertura: Pay Per Use para sazonalidade vet |
| 2–5 | Dor: licença/unidade, estoque, pacotes |
| 5–8 | Fluxo: triagem → consulta → procedimento → cobrança |
| 8–11 | Simulador por atendimentos/mês |
| 11–13 | ROI **~87%*** com premissas |
| 13–15 | POC ou call multi-unidade |

---

## 5. Battle card vs. SimplesVet / plano fechado

| Critério | ServiceOS | Plano fechado |
|----------|-----------|---------------|
| Multi-unidade | Pay Per Use centralizado | Licença × unidade |
| Sazonalidade | Custo variável | Fixo |
| Estoque + clínica | Integrado | Módulos extras |
| Expansão | Sem novo contrato longo | Reimplantação cara |

---

## 6. KPIs e dataLayer

```javascript
dataLayer.push({ event: 'page_view_segment', utm_segment: 'vet', page_section: 'hero' });
dataLayer.push({ event: 'roi_calculator_start', utm_segment: 'vet', unidades: 5, porte: 1500 });
dataLayer.push({ event: 'demo_scheduled', utm_segment: 'vet', lead_score: 'sql' });
```

Meta: 30 demos | 2.400 visitantes | Ver [KPIS_DATALAYER.md](../../comercial/KPIS_DATALAYER.md)
