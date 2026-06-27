import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SEGMENT,
  isValidSegment,
  resolveSegment,
  SEGMENTS,
  VALID_SEGMENTS,
} from '../src/segments/config';

describe('segments config', () => {
  it('define os 6 nichos válidos', () => {
    expect(VALID_SEGMENTS).toEqual([
      'medical',
      'vet',
      'dental',
      'legal',
      'spa',
      'education',
    ]);
  });

  it('valida utm_segment conhecidos', () => {
    expect(isValidSegment('medical')).toBe(true);
    expect(isValidSegment('invalid')).toBe(false);
    expect(isValidSegment(null)).toBe(false);
  });

  it('resolve segmento desconhecido para medical', () => {
    expect(resolveSegment('foo')).toBe(DEFAULT_SEGMENT);
    expect(resolveSegment('legal')).toBe('legal');
  });

  it('possui configuração comercial mínima por nicho', () => {
    for (const segment of VALID_SEGMENTS) {
      const config = SEGMENTS[segment];
      expect(config.headline.length).toBeGreaterThan(10);
      expect(config.fixedCostPerMonth).toBeGreaterThan(0);
      expect(config.payPerUseRate).toBeGreaterThan(0);
      expect(config.competitor.length).toBeGreaterThan(3);
    }
  });
});
