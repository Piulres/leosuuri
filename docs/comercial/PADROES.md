# Padrões Comerciais — Sistema Bibi - ServiceOS

## Nomenclatura

| Uso | Formato correto |
|-----|-----------------|
| Nome completo do produto | **Sistema Bibi - ServiceOS** |
| Versão | **v2.0** (quando relevante) |
| Modelo comercial | **Pay Per Use** |
| Evitar | "BibiOS", "Service OS", "Sistema BibiOS" |

## ROI modelado (~87%)

### O que pode ser dito

- "Em cenário modelado, operações similares projetam economia de **~87%** vs. plano fechado."
- "Simulador com premissas documentadas — valide com seus números."
- "Inferência baseada em volume, mix de procedimentos e custo fixo de mercado."

### O que **não** pode ser dito

- "Garantimos 87% de economia."
- "Você vai economizar 87%."
- "ROI comprovado de 87%."

### Nota de rodapé padrão

```
*Cenário ilustrativo com premissas documentadas em docs/comercial/. Resultados reais variam conforme volume, mix e operação.
```

## Estrutura de URLs

**Domínio base:** `https://bibi.serviceos.com.br` (ajustar conforme ambiente)

### Hero

```
https://bibi.serviceos.com.br/?utm_segment={segment}&utm_source={source}&utm_medium={medium}&utm_campaign={campaign}&utm_content=hero
```

### Seção ROI

```
https://bibi.serviceos.com.br/?utm_segment={segment}#roi&utm_source={source}&utm_medium={medium}&utm_campaign={campaign}&utm_content=roi_calc
```

### Contato / Demo

```
https://bibi.serviceos.com.br/?utm_segment={segment}#contato&utm_source={source}&utm_medium={medium}&utm_campaign={campaign}&utm_content=cta_demo_15min
```

### Valores de `utm_segment`

| Nicho | `utm_segment` |
|-------|---------------|
| Saúde / Clínicas | `medical` |
| Veterinária | `vet` |
| Odontologia | `dental` |
| Jurídico | `legal` |
| Spa / Estética | `spa` |
| Educação | `education` |

## Parâmetros UTM recomendados

| Parâmetro | Exemplos |
|-----------|----------|
| `utm_source` | `linkedin`, `google`, `outbound`, `parceiro` |
| `utm_medium` | `paid`, `cpc`, `email`, `organic`, `event` |
| `utm_campaign` | `{segment}_q1_2026`, `{segment}_sdr_w1`, `{segment}_webinar` |
| `utm_content` | `hero_cfo`, `roi_calc`, `cta_demo_15min`, `email_var_a` |

## Funil padrão (60 dias)

| Estágio | Objetivo | Métrica proxy |
|---------|----------|---------------|
| Awareness | ICP conhece Pay Per Use no nicho | Impressões, alcance |
| Consideração | Interesse em ROI modelado | Views `#roi`, `roi_calculator_start` |
| Decisão | Demo agendada | `demo_scheduled` |
| Conversão | POC / contrato | Pipeline CRM |

## Meta de volume (por nicho)

| Etapa | Volume 60d | Taxa |
|-------|------------|------|
| Visitantes landing | 2.400 | — |
| Leads (form) | 120 | 5% |
| MQL | 60 | 50% |
| **Demos qualificadas** | **30** | 50% |
