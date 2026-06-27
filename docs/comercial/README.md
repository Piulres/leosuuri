# Documentação Comercial — Sistema Bibi - ServiceOS v2.0

Plataforma **Pay Per Use** multi-nicho: saúde, veterinária, odontologia, jurídico, spa e educação.

## Índice

| Documento | Descrição |
|-----------|-----------|
| [PADROES.md](./PADROES.md) | Nomenclatura, disclaimers de ROI, regras de UTM |
| [KPIS_DATALAYER.md](./KPIS_DATALAYER.md) | KPIs globais e eventos `dataLayer` (GTM/GA4) |
| [BATTLE_CARD_PLANO_FECHADO.md](./BATTLE_CARD_PLANO_FECHADO.md) | Battle card genérico vs. ERP/plano fechado |
| [UTM_URLS.csv](./UTM_URLS.csv) | URLs com UTM por nicho (hero, roi, contato) |

## Documentação técnica

| Documento | Descrição |
|-----------|-----------|
| [../tecnico/IMPLEMENTACAO.md](../tecnico/IMPLEMENTACAO.md) | Landing Vite, dataLayer, deploy Netlify |
| [../tecnico/AMBIENTE_DEV.md](../tecnico/AMBIENTE_DEV.md) | Setup dev, comandos, URLs de teste |
| [../tecnico/TESTES.md](../tecnico/TESTES.md) | Matriz de testes (38 automatizados) |
| [../tecnico/RESULTADOS_TESTES.md](../tecnico/RESULTADOS_TESTES.md) | Último run da suíte no dev |
| [../tecnico/GTM_SETUP.md](../tecnico/GTM_SETUP.md) | Tags GTM/GA4 para o funil |

## Planos de campanha por nicho

Cada arquivo contém os **6 entregáveis** da campanha B2B:

1. Plano de campanha (canais, cronograma, mensagens por estágio)
2. URLs com UTM (`hero`, `#roi`, `#contato`)
3. Copy: anúncio, post LinkedIn, e-mail outbound (3 variações)
4. Roteiro de demo 15 min
5. Battle card vs. concorrente/plano fechado
6. KPIs e eventos `dataLayer` (segmento)

| Nicho | Segmento UTM | Documento |
|-------|--------------|-----------|
| Saúde / Clínicas | `medical` | [../segmentos/medical/COMERCIAL.md](../segmentos/medical/COMERCIAL.md) |
| Veterinária | `vet` | [../segmentos/vet/COMERCIAL.md](../segmentos/vet/COMERCIAL.md) |
| Odontologia | `dental` | [../segmentos/dental/COMERCIAL.md](../segmentos/dental/COMERCIAL.md) |
| Jurídico | `legal` | [../segmentos/legal/COMERCIAL.md](../segmentos/legal/COMERCIAL.md) |
| Spa / Estética / Wellness | `spa` | [../segmentos/spa/COMERCIAL.md](../segmentos/spa/COMERCIAL.md) |
| Educação | `education` | [../segmentos/education/COMERCIAL.md](../segmentos/education/COMERCIAL.md) |

## Parâmetros padrão da campanha (60 dias)

| Parâmetro | Valor padrão |
|-----------|--------------|
| Meta | 30 demos qualificadas |
| Orçamento orgânico | R$ 0 (LinkedIn, outbound, parcerias) |
| Orçamento mídia paga | R$ 5.000/mês (LinkedIn Ads + Google Search) |
| Hero URL | `/?utm_segment={segment}` |

## Disclaimer obrigatório (ROI)

> **ROI ~87%** = cenário **modelado** (inferência com premissas documentadas). **Não é promessa** de resultado. Todo material comercial deve incluir nota de rodapé equivalente.
