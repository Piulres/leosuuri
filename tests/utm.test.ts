import { describe, expect, it } from 'vitest';
import {
  buildHeroUrl,
  getSectionFromHash,
  mergeUtm,
  parseUtmFromHash,
  parseUtmFromSearch,
} from '../src/analytics/utm';

describe('utm', () => {
  it('parseia query string de UTMs', () => {
    const utm = parseUtmFromSearch('?utm_segment=medical&utm_source=linkedin&utm_campaign=medical_q1_2026');
    expect(utm).toEqual({
      utm_segment: 'medical',
      utm_source: 'linkedin',
      utm_medium: null,
      utm_campaign: 'medical_q1_2026',
      utm_content: null,
    });
  });

  it('parseia UTMs embutidos no hash', () => {
    const utm = parseUtmFromHash('#roi?utm_source=google&utm_medium=cpc&utm_campaign=vet_roi_calc');
    expect(utm.utm_source).toBe('google');
    expect(utm.utm_medium).toBe('cpc');
    expect(utm.utm_campaign).toBe('vet_roi_calc');
  });

  it('prioriza hash sobre search no merge', () => {
    const merged = mergeUtm(
      parseUtmFromSearch('?utm_segment=medical&utm_source=linkedin'),
      parseUtmFromHash('#contato?utm_source=outbound&utm_medium=email'),
    );
    expect(merged.utm_segment).toBe('medical');
    expect(merged.utm_source).toBe('outbound');
    expect(merged.utm_medium).toBe('email');
  });

  it('identifica seção a partir do hash', () => {
    expect(getSectionFromHash('#roi')).toBe('roi');
    expect(getSectionFromHash('#contato?utm_source=outbound')).toBe('contato');
    expect(getSectionFromHash('')).toBe('hero');
  });

  it('monta URL hero com utm_segment', () => {
    const url = buildHeroUrl('https://bibi.serviceos.com.br/', 'dental', 'linkedin', 'dental_q1_2026');
    expect(url).toContain('utm_segment=dental');
    expect(url).toContain('utm_content=hero');
    expect(url).toContain('utm_campaign=dental_q1_2026');
  });
});
