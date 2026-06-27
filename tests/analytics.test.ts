import { describe, expect, it, beforeEach } from 'vitest';
import {
  getEventsByName,
  trackDemoCtaClick,
  trackDemoScheduled,
  trackLeadSubmit,
  trackPageViewSegment,
  trackRoiCalculatorComplete,
  trackRoiCalculatorStart,
  trackRoiDisclaimerAck,
  trackSectionView,
} from '../src/analytics/dataLayer';

describe('dataLayer', () => {
  beforeEach(() => {
    window.dataLayer = [];
  });

  it('empilha page_view_segment com segmento e seção', () => {
    trackPageViewSegment('medical', 'hero');
    const events = getEventsByName(window.dataLayer, 'page_view_segment');
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ utm_segment: 'medical', page_section: 'hero' });
  });

  it('registra section_view para roi e contato', () => {
    trackSectionView('vet', 'roi');
    expect(getEventsByName(window.dataLayer, 'section_view')[0]).toMatchObject({
      section_id: 'roi',
      utm_segment: 'vet',
    });
  });

  it('registra roi_calculator_start com porte e unidades', () => {
    trackRoiCalculatorStart('dental', 6, 2500);
    expect(getEventsByName(window.dataLayer, 'roi_calculator_start')[0]).toMatchObject({
      unidades: 6,
      porte: 2500,
    });
  });

  it('registra roi_calculator_complete com percentual modelado', () => {
    trackRoiCalculatorComplete('legal', 87, true);
    expect(getEventsByName(window.dataLayer, 'roi_calculator_complete')[0]).toMatchObject({
      resultado_modelado_pct: 87,
      disclaimer_acknowledged: true,
    });
  });

  it('registra demo_cta_click com localização', () => {
    trackDemoCtaClick('spa', 'sticky');
    expect(getEventsByName(window.dataLayer, 'demo_cta_click')[0].cta_location).toBe('sticky');
  });

  it('registra lead_submit com UTMs', () => {
    trackLeadSubmit('education', 'demo_request', {
      utm_segment: 'education',
      utm_source: 'outbound',
      utm_medium: 'email',
      utm_campaign: 'education_sdr_w1',
      utm_content: 'cta_demo_15min',
    });
    expect(getEventsByName(window.dataLayer, 'lead_submit')[0]).toMatchObject({
      form_type: 'demo_request',
      utm_source: 'outbound',
    });
  });

  it('registra demo_scheduled e roi_disclaimer_ack', () => {
    trackDemoScheduled('medical', 'sql');
    trackRoiDisclaimerAck('medical', 'form');
    expect(getEventsByName(window.dataLayer, 'demo_scheduled')[0].lead_score).toBe('sql');
    expect(getEventsByName(window.dataLayer, 'roi_disclaimer_ack')[0].context).toBe('form');
  });
});
