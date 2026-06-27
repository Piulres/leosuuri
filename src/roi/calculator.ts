import type { SegmentConfig } from '../segments/config';

export interface RoiInput {
  volume: number;
  unidades: number;
}

export interface RoiResult {
  fixedMonthlyCost: number;
  variableMonthlyCost: number;
  savingsMonthly: number;
  savingsPercent: number;
  modeledPercent: number;
  isModeledScenario: true;
}

const MODELED_SAVINGS_CAP = 87;

/**
 * Calcula economia modelada vs. plano fechado.
 * O teto de ~87% é cenário de referência documentado (inferência), não garantia.
 */
export function calculateRoi(config: SegmentConfig, input: RoiInput): RoiResult {
  const volume = Math.max(0, input.volume);
  const unidades = Math.max(1, input.unidades);

  const licenseMultiplier = 1 + (unidades - 1) * 0.35;
  const fixedMonthlyCost = Math.round(config.fixedCostPerMonth * licenseMultiplier);
  const variableMonthlyCost = Math.round(volume * config.payPerUseRate);
  const rawSavings = fixedMonthlyCost - variableMonthlyCost;
  const savingsMonthly = Math.max(0, rawSavings);

  let savingsPercent = fixedMonthlyCost > 0
    ? Math.round((savingsMonthly / fixedMonthlyCost) * 100)
    : 0;

  savingsPercent = Math.min(savingsPercent, MODELED_SAVINGS_CAP);

  const modeledPercent = savingsPercent >= MODELED_SAVINGS_CAP - 5
    ? MODELED_SAVINGS_CAP
    : savingsPercent;

  return {
    fixedMonthlyCost,
    variableMonthlyCost,
    savingsMonthly,
    savingsPercent,
    modeledPercent,
    isModeledScenario: true,
  };
}

export function formatCurrencyBrl(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export const ROI_DISCLAIMER =
  'Cenário ilustrativo com premissas documentadas. Resultados reais variam conforme volume, mix e operação. Não constitui promessa de economia.';
