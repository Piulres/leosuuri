import { beforeEach, describe, expect, it, vi } from 'vitest';
import { initApp } from '../src/ui/app';

describe('app integration', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <html data-segment="">
        <head></head>
        <body>
          <h1 id="hero-headline"></h1>
          <p id="hero-subheadline"></p>
          <strong id="segment-label"></strong>
          <span id="competitor-label"></span>
          <span id="porte-label"></span>
          <span id="unidades-label"></span>
          <section id="roi"></section>
          <section id="contato"></section>
          <form id="roi-form">
            <input id="porte-input" value="500" />
            <input id="unidades-input" value="6" />
            <input id="roi-disclaimer-check" type="checkbox" />
            <button type="submit">Calcular</button>
          </form>
          <div id="roi-result" hidden></div>
          <form id="contact-form">
            <input name="nome" value="Ana" />
            <input name="email" value="ana@clinica.com" />
            <input name="cargo" value="CFO" />
            <input name="empresa" value="Clínica Exemplo" />
            <input id="form-disclaimer-check" type="checkbox" />
            <button type="submit">Enviar</button>
          </form>
          <p id="form-feedback"></p>
          <button data-cta="hero">CTA</button>
          <a data-nav="roi" href="#roi">ROI</a>
        </body>
      </html>
    `;

    window.dataLayer = [];
    vi.stubGlobal('location', {
      search: '?utm_segment=medical&utm_source=linkedin&utm_campaign=medical_q1_2026',
      hash: '#roi',
    });
  });

  it('inicializa com segmento medical e dispara page_view_segment', () => {
    const state = initApp(document, window as Window & typeof globalThis);
    expect(state.segment).toBe('medical');
    expect(document.documentElement.dataset.segment).toBe('medical');
    expect(window.dataLayer.some((e) => e.event === 'page_view_segment')).toBe(true);
  });

  it('calcula ROI e dispara eventos ao submeter calculadora', () => {
    initApp(document, window as Window & typeof globalThis);
    const disclaimer = document.getElementById('roi-disclaimer-check') as HTMLInputElement;
    disclaimer.checked = true;

    const form = document.getElementById('roi-form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    const result = document.getElementById('roi-result');
    expect(result?.hidden).toBe(false);
    expect(window.dataLayer.some((e) => e.event === 'roi_calculator_complete')).toBe(true);
    expect(window.dataLayer.some((e) => e.event === 'roi_disclaimer_ack')).toBe(true);
  });

  it('bloqueia lead sem disclaimer e aceita com checkbox', () => {
    initApp(document, window as Window & typeof globalThis);
    const form = document.getElementById('contact-form') as HTMLFormElement;
    const feedback = document.getElementById('form-feedback');

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(feedback?.dataset.status).toBe('error');
    expect(window.dataLayer.some((e) => e.event === 'lead_submit')).toBe(false);

    const disclaimer = document.getElementById('form-disclaimer-check') as HTMLInputElement;
    disclaimer.checked = true;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(feedback?.dataset.status).toBe('success');
    expect(window.dataLayer.some((e) => e.event === 'lead_submit')).toBe(true);
    expect(window.dataLayer.some((e) => e.event === 'demo_scheduled')).toBe(true);
  });

  it('adapta copy para segmento vet', () => {
    vi.stubGlobal('location', {
      search: '?utm_segment=vet',
      hash: '',
    });
    initApp(document, window as Window & typeof globalThis);
    expect(document.getElementById('segment-label')?.textContent).toBe('Veterinária');
  });
});
