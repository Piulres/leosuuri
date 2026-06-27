import { describe, expect, it } from 'vitest';
import { calculateRoi, ROI_DISCLAIMER } from '../src/roi/calculator';
import { SEGMENTS } from '../src/segments/config';

describe('roi calculator', () => {
  it('calcula economia modelada para medical com volume alto', () => {
    const result = calculateRoi(SEGMENTS.medical, { volume: 5000, unidades: 8 });
    expect(result.fixedMonthlyCost).toBeGreaterThan(result.variableMonthlyCost);
    expect(result.savingsMonthly).toBeGreaterThan(0);
    expect(result.modeledPercent).toBeLessThanOrEqual(87);
    expect(result.isModeledScenario).toBe(true);
  });

  it('limita percentual modelado ao teto de 87%', () => {
    const result = calculateRoi(SEGMENTS.spa, { volume: 10000, unidades: 10 });
    expect(result.modeledPercent).toBeLessThanOrEqual(87);
  });

  it('retorna zero economia quando Pay Per Use supera plano fechado', () => {
    const result = calculateRoi(SEGMENTS.education, { volume: 10000, unidades: 1 });
    expect(result.savingsMonthly).toBe(0);
    expect(result.modeledPercent).toBe(0);
  });

  it('escala custo fixo com unidades', () => {
    const one = calculateRoi(SEGMENTS.vet, { volume: 1000, unidades: 1 });
    const many = calculateRoi(SEGMENTS.vet, { volume: 1000, unidades: 5 });
    expect(many.fixedMonthlyCost).toBeGreaterThan(one.fixedMonthlyCost);
  });

  it('expõe disclaimer obrigatório', () => {
    expect(ROI_DISCLAIMER).toMatch(/cenário ilustrativo/i);
    expect(ROI_DISCLAIMER).toMatch(/não/i);
  });
});
