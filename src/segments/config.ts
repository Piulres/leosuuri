export const VALID_SEGMENTS = [
  'medical',
  'vet',
  'dental',
  'legal',
  'spa',
  'education',
] as const;

export type Segment = (typeof VALID_SEGMENTS)[number];

export interface SegmentConfig {
  id: Segment;
  label: string;
  headline: string;
  subheadline: string;
  porteLabel: string;
  porteDefault: number;
  unidadesLabel: string;
  unidadesDefault: number;
  fixedCostPerMonth: number;
  payPerUseRate: number;
  competitor: string;
}

export const SEGMENTS: Record<Segment, SegmentConfig> = {
  medical: {
    id: 'medical',
    label: 'Saúde',
    headline: 'Clínicas sem licença fixa de ERP',
    subheadline:
      'Agendamento, convênios e financeiro em Pay Per Use — pague por procedimento, não por cadeira vazia.',
    porteLabel: 'Vidas / beneficiários',
    porteDefault: 500,
    unidadesLabel: 'Procedimentos/mês',
    unidadesDefault: 1200,
    fixedCostPerMonth: 4800,
    payPerUseRate: 2.8,
    competitor: 'TOTVS Saúde / MV',
  },
  vet: {
    id: 'vet',
    label: 'Veterinária',
    headline: 'Software vet que acompanha a sazonalidade',
    subheadline:
      'Agenda, prontuário pet e financeiro em Pay Per Use — sem licença cheia no mês fraco.',
    porteLabel: 'Atendimentos/mês',
    porteDefault: 1500,
    unidadesLabel: 'Unidades',
    unidadesDefault: 5,
    fixedCostPerMonth: 3200,
    payPerUseRate: 2.2,
    competitor: 'SimplesVet / VetSoft',
  },
  dental: {
    id: 'dental',
    label: 'Odontologia',
    headline: 'Pare de pagar licença por cadeira vazia',
    subheadline:
      'Planos de tratamento, convênios e financeiro com cobrança por procedimento.',
    porteLabel: 'Procedimentos/mês',
    porteDefault: 2500,
    unidadesLabel: 'Cadeiras',
    unidadesDefault: 6,
    fixedCostPerMonth: 3600,
    payPerUseRate: 2.5,
    competitor: 'Dental Office / Clinicorp',
  },
  legal: {
    id: 'legal',
    label: 'Jurídico',
    headline: 'Escritório: custo por processo, não por assento',
    subheadline:
      'Processos, timesheet e honorários em Pay Per Use — sem licença ociosa.',
    porteLabel: 'Processos ativos',
    porteDefault: 500,
    unidadesLabel: 'Advogados',
    unidadesDefault: 35,
    fixedCostPerMonth: 5200,
    payPerUseRate: 3.5,
    competitor: 'Projuris / Astrea',
  },
  spa: {
    id: 'spa',
    label: 'Spa & Estética',
    headline: 'Spa com custo de software na mesma curva do faturamento',
    subheadline:
      'Agenda, pacotes, comissões e CRM em Pay Per Use para wellness e estética.',
    porteLabel: 'Atendimentos/mês',
    porteDefault: 1200,
    unidadesLabel: 'Salas',
    unidadesDefault: 4,
    fixedCostPerMonth: 2800,
    payPerUseRate: 1.9,
    competitor: 'Belasis / Trinks',
  },
  education: {
    id: 'education',
    label: 'Educação',
    headline: 'ERP escolar alinhado ao aluno ativo',
    subheadline:
      'Matrículas, mensalidades e gestão multi-unidade sem licença fixa em recesso.',
    porteLabel: 'Alunos ativos',
    porteDefault: 1200,
    unidadesLabel: 'Unidades',
    unidadesDefault: 5,
    fixedCostPerMonth: 4500,
    payPerUseRate: 2.1,
    competitor: 'TOTVS Educacional / Sophia',
  },
};

export const DEFAULT_SEGMENT: Segment = 'medical';

export function isValidSegment(value: string | null | undefined): value is Segment {
  return VALID_SEGMENTS.includes(value as Segment);
}

export function resolveSegment(value: string | null | undefined): Segment {
  return isValidSegment(value) ? value : DEFAULT_SEGMENT;
}
