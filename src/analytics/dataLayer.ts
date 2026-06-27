import type { Segment } from '../segments/config';
import type { UtmParams } from './utm';

export type PageSection = 'hero' | 'roi' | 'contato';
export type CtaLocation = PageSection | 'sticky';
export type FormType = 'demo_request' | 'roi_download' | 'newsletter';
export type LeadScore = 'mql' | 'sql';
export type DisclaimerContext = 'form' | 'calculator' | 'demo_deck';

export interface DataLayerEvent {
  event: string;
  [key: string]: string | number | boolean | null | undefined;
}

declare global {
  interface Window {
    dataLayer: DataLayerEvent[];
  }
}

export function ensureDataLayer(): DataLayerEvent[] {
  if (typeof window === 'undefined') return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

export function pushEvent(payload: DataLayerEvent, layer: DataLayerEvent[] = ensureDataLayer()): void {
  layer.push(payload);
}

export function trackPageViewSegment(segment: Segment, pageSection: PageSection): void {
  pushEvent({
    event: 'page_view_segment',
    utm_segment: segment,
    page_section: pageSection,
  });
}

export function trackSectionView(segment: Segment, sectionId: 'roi' | 'contato'): void {
  pushEvent({
    event: 'section_view',
    section_id: sectionId,
    utm_segment: segment,
  });
}

export function trackRoiCalculatorStart(
  segment: Segment,
  unidades: number | null,
  porte: number | null,
): void {
  pushEvent({
    event: 'roi_calculator_start',
    utm_segment: segment,
    unidades,
    porte,
  });
}

export function trackRoiCalculatorComplete(
  segment: Segment,
  resultadoModeladoPct: number,
  disclaimerAcknowledged: boolean,
): void {
  pushEvent({
    event: 'roi_calculator_complete',
    utm_segment: segment,
    resultado_modelado_pct: resultadoModeladoPct,
    disclaimer_acknowledged: disclaimerAcknowledged,
  });
}

export function trackDemoCtaClick(segment: Segment, ctaLocation: CtaLocation): void {
  pushEvent({
    event: 'demo_cta_click',
    cta_location: ctaLocation,
    utm_segment: segment,
  });
}

export function trackLeadSubmit(
  segment: Segment,
  formType: FormType,
  utm: UtmParams,
): void {
  pushEvent({
    event: 'lead_submit',
    form_type: formType,
    utm_segment: segment,
    utm_source: utm.utm_source ?? '',
    utm_medium: utm.utm_medium ?? '',
    utm_campaign: utm.utm_campaign ?? '',
    utm_content: utm.utm_content ?? '',
  });
}

export function trackDemoScheduled(segment: Segment, leadScore: LeadScore): void {
  pushEvent({
    event: 'demo_scheduled',
    utm_segment: segment,
    lead_score: leadScore,
  });
}

export function trackRoiDisclaimerAck(segment: Segment, context: DisclaimerContext): void {
  pushEvent({
    event: 'roi_disclaimer_ack',
    utm_segment: segment,
    context,
  });
}

export function getEventsByName(layer: DataLayerEvent[], eventName: string): DataLayerEvent[] {
  return layer.filter((item) => item.event === eventName);
}
