import {
  trackDemoCtaClick,
  trackDemoScheduled,
  trackLeadSubmit,
  trackPageViewSegment,
  trackRoiCalculatorComplete,
  trackRoiCalculatorStart,
  trackRoiDisclaimerAck,
  trackSectionView,
} from '../analytics/dataLayer';
import { getSectionFromHash, mergeUtm, parseUtmFromHash, parseUtmFromSearch } from '../analytics/utm';
import { calculateRoi, formatCurrencyBrl, ROI_DISCLAIMER } from '../roi/calculator';
import { resolveSegment, SEGMENTS, type Segment } from '../segments/config';

export interface AppState {
  segment: Segment;
  utm: ReturnType<typeof mergeUtm>;
  roiStarted: boolean;
  disclaimerAcknowledged: boolean;
}

export function initApp(doc: Document = document, win: Window = window): AppState {
  const searchUtm = parseUtmFromSearch(win.location.search);
  const hashUtm = parseUtmFromHash(win.location.hash);
  const utm = mergeUtm(searchUtm, hashUtm);
  const segment = resolveSegment(utm.utm_segment ?? win.location.search.match(/utm_segment=([^&]+)/)?.[1]);

  const state: AppState = { segment, utm, roiStarted: false, disclaimerAcknowledged: false };

  renderSegment(doc, segment);
  bindNavigation(doc, state);
  bindRoiCalculator(doc, state);
  bindContactForm(doc, state);
  bindCtaButtons(doc, state);
  if (typeof IntersectionObserver !== 'undefined') {
    setupSectionObserver(doc, state);
  }

  const initialSection = getSectionFromHash(win.location.hash);
  trackPageViewSegment(segment, initialSection);
  if (initialSection === 'roi') trackSectionView(segment, 'roi');
  if (initialSection === 'contato') trackSectionView(segment, 'contato');

  return state;
}

function renderSegment(doc: Document, segment: Segment): void {
  const config = SEGMENTS[segment];
  doc.documentElement.dataset.segment = segment;

  setText(doc, '#hero-headline', config.headline);
  setText(doc, '#hero-subheadline', config.subheadline);
  setText(doc, '#segment-label', config.label);
  setText(doc, '#competitor-label', config.competitor);
  setText(doc, '#porte-label', config.porteLabel);
  setText(doc, '#unidades-label', config.unidadesLabel);

  const porteInput = doc.querySelector<HTMLInputElement>('#porte-input');
  const unidadesInput = doc.querySelector<HTMLInputElement>('#unidades-input');
  if (porteInput) porteInput.value = String(config.porteDefault);
  if (unidadesInput) unidadesInput.value = String(config.unidadesDefault);
}

function setText(doc: Document, selector: string, value: string): void {
  const el = doc.querySelector(selector);
  if (el) el.textContent = value;
}

function bindNavigation(doc: Document, state: AppState): void {
  doc.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = link.dataset.nav as 'hero' | 'roi' | 'contato';
      if (!target) return;
      event.preventDefault();
      const el = doc.getElementById(target === 'hero' ? 'top' : target);
      el?.scrollIntoView({ behavior: 'smooth' });
      if (target === 'roi') trackSectionView(state.segment, 'roi');
      if (target === 'contato') trackSectionView(state.segment, 'contato');
    });
  });
}

function bindRoiCalculator(doc: Document, state: AppState): void {
  const form = doc.getElementById('roi-form') as HTMLFormElement | null;
  const disclaimer = doc.getElementById('roi-disclaimer-check') as HTMLInputElement | null;
  const resultBox = doc.getElementById('roi-result');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const config = SEGMENTS[state.segment];
    const porte = Number((doc.getElementById('porte-input') as HTMLInputElement).value);
    const unidades = Number((doc.getElementById('unidades-input') as HTMLInputElement).value);

    if (!state.roiStarted) {
      trackRoiCalculatorStart(state.segment, unidades, porte);
      state.roiStarted = true;
    }

    const acknowledged = Boolean(disclaimer?.checked);
    state.disclaimerAcknowledged = acknowledged;
    if (acknowledged) trackRoiDisclaimerAck(state.segment, 'calculator');

    const result = calculateRoi(config, { volume: porte, unidades });
    trackRoiCalculatorComplete(state.segment, result.modeledPercent, acknowledged);

    if (resultBox) {
      resultBox.hidden = false;
      resultBox.innerHTML = `
        <p><strong>Custo modelado (plano fechado):</strong> ${formatCurrencyBrl(result.fixedMonthlyCost)}/mês</p>
        <p><strong>Custo modelado (Pay Per Use):</strong> ${formatCurrencyBrl(result.variableMonthlyCost)}/mês</p>
        <p><strong>Economia modelada:</strong> ${formatCurrencyBrl(result.savingsMonthly)}/mês (~${result.modeledPercent}%)*</p>
        <p class="disclaimer">*${ROI_DISCLAIMER}</p>
      `;
    }
  });
}

function bindContactForm(doc: Document, state: AppState): void {
  const form = doc.getElementById('contact-form') as HTMLFormElement | null;
  const disclaimer = doc.getElementById('form-disclaimer-check') as HTMLInputElement | null;
  const feedback = doc.getElementById('form-feedback');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!disclaimer?.checked) {
      if (feedback) {
        feedback.textContent = 'Aceite o disclaimer do cenário modelado para continuar.';
        feedback.dataset.status = 'error';
      }
      return;
    }

    trackRoiDisclaimerAck(state.segment, 'form');
    trackLeadSubmit(state.segment, 'demo_request', state.utm);
    trackDemoScheduled(state.segment, 'sql');

    if (feedback) {
      feedback.textContent = 'Demo solicitada com sucesso! Entraremos em contato em até 1 dia útil.';
      feedback.dataset.status = 'success';
    }
    form.reset();
  });
}

function bindCtaButtons(doc: Document, state: AppState): void {
  doc.querySelectorAll<HTMLElement>('[data-cta]').forEach((button) => {
    button.addEventListener('click', () => {
      const location = (button.dataset.cta as 'hero' | 'roi' | 'contato' | 'sticky') ?? 'hero';
      trackDemoCtaClick(state.segment, location);
      const contato = doc.getElementById('contato');
      contato?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function setupSectionObserver(doc: Document, state: AppState): void {
  const seen = new Set<string>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        if ((id === 'roi' || id === 'contato') && !seen.has(id)) {
          seen.add(id);
          trackSectionView(state.segment, id);
        }
      });
    },
    { threshold: 0.4 },
  );

  ['roi', 'contato'].forEach((id) => {
    const el = doc.getElementById(id);
    if (el) observer.observe(el);
  });
}
