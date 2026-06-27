# GTM / GA4 — Setup de tags

Guia para conectar o `dataLayer` da landing ao Google Tag Manager e GA4.

## 1. Container GTM

Criar container web e inserir no `index.html` (produção):

```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
```

## 2. Variáveis de camada de dados (Data Layer Variables)

| Nome GTM | Chave DL |
|----------|----------|
| DL - utm_segment | `utm_segment` |
| DL - page_section | `page_section` |
| DL - section_id | `section_id` |
| DL - cta_location | `cta_location` |
| DL - form_type | `form_type` |
| DL - resultado_modelado_pct | `resultado_modelado_pct` |
| DL - disclaimer_acknowledged | `disclaimer_acknowledged` |
| DL - lead_score | `lead_score` |

## 3. Acionadores (Triggers)

| Trigger | Tipo | Event name |
|---------|------|------------|
| CE - page_view_segment | Custom Event | `page_view_segment` |
| CE - section_view | Custom Event | `section_view` |
| CE - roi_calculator_complete | Custom Event | `roi_calculator_complete` |
| CE - lead_submit | Custom Event | `lead_submit` |
| CE - demo_scheduled | Custom Event | `demo_scheduled` |
| CE - demo_cta_click | Custom Event | `demo_cta_click` |

## 4. Tags GA4 Event (exemplo)

**Tag:** GA4 - lead_submit  
**Event Name:** `lead_submit`  
**Parameters:**
- `utm_segment` → `{{DL - utm_segment}}`
- `form_type` → `{{DL - form_type}}`
- `campaign` → URL variable `utm_campaign`

Repetir para cada evento do funil.

## 5. Funil no GA4 Explorations

```
page_view_segment → section_view (section_id=roi) → roi_calculator_complete → lead_submit → demo_scheduled
```

Filtro opcional: `utm_segment = medical` (ou outro nicho).

## 6. Validação

1. GTM Preview Mode
2. Navegar `/?utm_segment=dental#roi`
3. Confirmar disparos na aba Tags
4. GA4 DebugView em tempo real

## Referência de eventos

Ver [KPIS_DATALAYER.md](../comercial/KPIS_DATALAYER.md).
