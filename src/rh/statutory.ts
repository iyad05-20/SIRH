export enum CadreCode {
  PES = 'PES',
  MCH = 'MCH',
  MC = 'MC',
}

export enum GradeCode {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
  E = 'E',
}

export type RangNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface StatutoryRankEntry {
  rang: RangNumber;
  indice: number;
}

export interface StatutoryGradeSpec {
  grade: GradeCode;
  labelFr: string;
  labelAr: string;
  ranks: StatutoryRankEntry[];
}

export interface StatutoryCadreSpec {
  cadre: CadreCode;
  labelFr: string;
  labelAr: string;
  decreeArticle: string;
  grades: StatutoryGradeSpec[];
}

export interface StatutoryGridVersion {
  versionId: string;
  label: string;
  decreeRef: string;
  effectiveDate: string; // YYYY-MM-DD
  notes: string;
  cadres: Record<CadreCode, StatutoryCadreSpec>;
}

export interface CareerEvent {
  id: string;
  cadre: CadreCode;
  grade: GradeCode;
  rang: RangNumber;
  indice: number;
  effectiveDate: string; // YYYY-MM-DD
  eventType:
    | 'NOMINATION'
    | 'AVANCEMENT_RANG'
    | 'PROMOTION_CHOIX'
    | 'PROMOTION_DIRECTE'
    | 'RECLASSEMENT';
  decreeRef: string;
  gridVersionId: string;
  note?: string;
}

export type AdministrativeSituationType =
  | 'MISE_A_DISPOSITION'
  | 'CONGE_MALADIE'
  | 'ANNEE_SABBATIQUE';

export interface AdministrativeSituationRecord {
  id: string;
  professorId: string;
  type: AdministrativeSituationType;
  year: number;
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  periodLabel: string;
  hostInstitution?: string;
  decreeOrDecisionRef?: string;
  note?: string;
}

