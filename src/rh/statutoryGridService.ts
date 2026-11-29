import {
  CadreCode,
  GradeCode,
  RangNumber,
  StatutoryCadreSpec,
  StatutoryGridVersion,
} from './statutory';

const OFFICIAL_CADRES_2023: Record<CadreCode, StatutoryCadreSpec> = {
  [CadreCode.PES]: {
    cadre: CadreCode.PES,
    labelFr: "Professeur de l'Enseignement Supérieur",
    labelAr: 'أستاذ التعليم العالي',
    decreeArticle: 'Article 13 · Décret n° 2.23.545',
    grades: [
      {
        grade: GradeCode.A,
        labelFr: 'Grade A',
        labelAr: 'الدرجة أ',
        ranks: [
          { rang: 1, indice: 760 },
          { rang: 2, indice: 785 },
          { rang: 3, indice: 810 },
          { rang: 4, indice: 835 },
        ],
      },
      {
        grade: GradeCode.B,
        labelFr: 'Grade B',
        labelAr: 'الدرجة ب',
        ranks: [
          { rang: 1, indice: 860 },
          { rang: 2, indice: 885 },
          { rang: 3, indice: 915 },
          { rang: 4, indice: 945 },
        ],
      },
      {
        grade: GradeCode.C,
        labelFr: 'Grade C',
        labelAr: 'الدرجة ج',
        ranks: [
          { rang: 1, indice: 975 },
          { rang: 2, indice: 1005 },
          { rang: 3, indice: 1035 },
          { rang: 4, indice: 1065 },
        ],
      },
      {
        grade: GradeCode.D,
        labelFr: 'Grade D',
        labelAr: 'الدرجة د',
        ranks: [
          { rang: 1, indice: 1095 },
          { rang: 2, indice: 1125 },
          { rang: 3, indice: 1155 },
          { rang: 4, indice: 1185 },
          { rang: 5, indice: 1215 },
        ],
      },
    ],
  },
  [CadreCode.MCH]: {
    cadre: CadreCode.MCH,
    labelFr: 'Maître de Conférences Habilité',
    labelAr: 'أستاذ محاضر مؤهل',
    decreeArticle: 'Article 16 · Décret n° 2.23.545',
    grades: [
      {
        grade: GradeCode.A,
        labelFr: 'Grade A',
        labelAr: 'الدرجة أ',
        ranks: [
          { rang: 1, indice: 580 },
          { rang: 2, indice: 620 },
          { rang: 3, indice: 660 },
          { rang: 4, indice: 720 },
        ],
      },
      {
        grade: GradeCode.B,
        labelFr: 'Grade B',
        labelAr: 'الدرجة ب',
        ranks: [
          { rang: 1, indice: 779 },
          { rang: 2, indice: 812 },
          { rang: 3, indice: 840 },
          { rang: 4, indice: 870 },
        ],
      },
      {
        grade: GradeCode.C,
        labelFr: 'Grade C',
        labelAr: 'الدرجة ج',
        ranks: [
          { rang: 1, indice: 900 },
          { rang: 2, indice: 930 },
          { rang: 3, indice: 960 },
          { rang: 4, indice: 990 },
          { rang: 5, indice: 1020 },
        ],
      },
    ],
  },
  [CadreCode.MC]: {
    cadre: CadreCode.MC,
    labelFr: 'Maître de Conférences',
    labelAr: 'أستاذ محاضر',
    decreeArticle: 'Article 18 · Décret n° 2.23.545',
    grades: [
      {
        grade: GradeCode.A,
        labelFr: 'Grade A',
        labelAr: 'الدرجة أ',
        ranks: [
          { rang: 1, indice: 509 },
          { rang: 2, indice: 542 },
          { rang: 3, indice: 574 },
          { rang: 4, indice: 606 },
        ],
      },
      {
        grade: GradeCode.B,
        labelFr: 'Grade B',
        labelAr: 'الدرجة ب',
        ranks: [
          { rang: 1, indice: 639 },
          { rang: 2, indice: 704 },
          { rang: 3, indice: 746 },
          { rang: 4, indice: 779 },
        ],
      },
      {
        grade: GradeCode.C,
        labelFr: 'Grade C',
        labelAr: 'الدرجة ج',
        ranks: [
          { rang: 1, indice: 812 },
          { rang: 2, indice: 840 },
          { rang: 3, indice: 870 },
          { rang: 4, indice: 900 },
        ],
      },
      {
        grade: GradeCode.D,
        labelFr: 'Grade D',
        labelAr: 'الدرجة د',
        ranks: [
          { rang: 1, indice: 930 },
          { rang: 2, indice: 960 },
          { rang: 3, indice: 990 },
          { rang: 4, indice: 1020 },
        ],
      },
    ],
  },
};

export function createInitialStatutoryGrid(): StatutoryGridVersion {
  return {
    versionId: 'GRID-2024.12',
    label: 'Grille statutaire en vigueur',
    decreeRef:
      'Décret n° 2.23.545 consolidé par Décret n° 2.24.1056 (Art. 13, 16, 18)',
    effectiveDate: '2024-12-26',
    notes: 'Grilles indiciaires officielles PES (A–D), MCH (A–C) et MC (A–D).',
    cadres: JSON.parse(JSON.stringify(OFFICIAL_CADRES_2023)) as Record<
      CadreCode,
      StatutoryCadreSpec
    >,
  };
}

export const STATUTORY_GRID_VERSIONS: StatutoryGridVersion[] = [
  createInitialStatutoryGrid(),
];

export function getAllGridVersions(): StatutoryGridVersion[] {
  try { const stored=localStorage.getItem('sirh-statutory-versions-v1'); if(stored){const parsed=JSON.parse(stored);if(Array.isArray(parsed)&&parsed.length)return parsed as StatutoryGridVersion[];} } catch {} return JSON.parse(JSON.stringify(STATUTORY_GRID_VERSIONS));
}

export function getGridVersionById(
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): StatutoryGridVersion {
  if (customGrid && (!versionId || customGrid.versionId === versionId)) {
    return customGrid;
  }
  return (
    getAllGridVersions().find((g) => g.versionId === versionId) ??
    customGrid ??
    STATUTORY_GRID_VERSIONS[0]
  );
}

export function getGridVersionForDate(
  _dateStr: string,
  customGrid?: StatutoryGridVersion,
): StatutoryGridVersion {
  return customGrid ?? STATUTORY_GRID_VERSIONS[0];
}

export function getCadreSpec(
  cadre: CadreCode,
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): StatutoryCadreSpec {
  const grid = getGridVersionById(versionId, customGrid);
  return grid.cadres[cadre];
}

export function getValidGradesForCadre(
  cadre: CadreCode,
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): GradeCode[] {
  const spec = getCadreSpec(cadre, versionId, customGrid);
  return spec.grades.map((g) => g.grade);
}

export function getValidRanksForCadreGrade(
  cadre: CadreCode,
  grade: GradeCode,
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): { rang: RangNumber; indice: number }[] {
  const spec = getCadreSpec(cadre, versionId, customGrid);
  const gradeSpec = spec.grades.find((g) => g.grade === grade);
  return gradeSpec ? gradeSpec.ranks : [];
}

export function getIndexForPosition(
  cadre: CadreCode,
  grade: GradeCode,
  rang: RangNumber,
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): number | null {
  const ranks = getValidRanksForCadreGrade(
    cadre,
    grade,
    versionId,
    customGrid,
  );
  const found = ranks.find((r) => r.rang === rang);
  return found ? found.indice : null;
}

export function validateStatutoryPosition(
  cadre: CadreCode,
  grade: GradeCode,
  rang: RangNumber,
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): { valid: boolean; reason?: string; indice: number | null } {
  const validGrades = getValidGradesForCadre(cadre, versionId, customGrid);
  if (!validGrades.includes(grade)) {
    return {
      valid: false,
      indice: null,
      reason: `Combinaison statutaire invalide : le grade ${grade} n'existe pas dans le cadre ${cadre} (grades autorisés : ${validGrades.join(', ')}).`,
    };
  }
  const validRanks = getValidRanksForCadreGrade(
    cadre,
    grade,
    versionId,
    customGrid,
  );
  const rankEntry = validRanks.find((r) => r.rang === rang);
  if (!rankEntry) {
    return {
      valid: false,
      indice: null,
      reason: `Combinaison statutaire invalide : le rang ${rang} n'existe pas pour ${cadre} Grade ${grade} (rangs autorisés : ${validRanks.map((r) => r.rang).join(', ')}).`,
    };
  }
  return { valid: true, indice: rankEntry.indice };
}

export function getNextGradeInCadre(
  cadre: CadreCode,
  currentGrade: GradeCode,
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): GradeCode | null {
  const grades = getValidGradesForCadre(cadre, versionId, customGrid);
  const idx = grades.indexOf(currentGrade);
  if (idx === -1 || idx >= grades.length - 1) {
    return null;
  }
  return grades[idx + 1];
}

export function getNextRankInGrade(
  cadre: CadreCode,
  currentGrade: GradeCode,
  currentRang: RangNumber,
  versionId?: string,
  customGrid?: StatutoryGridVersion,
): RangNumber | null {
  const ranks = getValidRanksForCadreGrade(
    cadre,
    currentGrade,
    versionId,
    customGrid,
  );
  const idx = ranks.findIndex((r) => r.rang === currentRang);
  if (idx === -1 || idx >= ranks.length - 1) {
    return null;
  }
  return ranks[idx + 1].rang;
}

export function publishGrid(d:StatutoryGridVersion,people:import('../core/model').Person[]):StatutoryGridVersion[]|string{
const versions=getAllGridVersions();if(!d.versionId.trim()||!d.label.trim()||!d.decreeRef.trim())return 'Identifiant, libellé et référence requis';
if(!/^\d{4}-\d{2}-\d{2}$/.test(d.effectiveDate)||!Number.isFinite(Date.parse(d.effectiveDate))||new Date(d.effectiveDate).toISOString().slice(0,10)!==d.effectiveDate)return 'Date invalide';
if(versions.some(v=>v.versionId===d.versionId||v.effectiveDate>=d.effectiveDate))return 'Identifiant unique et date postérieure aux versions existantes requis';
if(people.some(p=>(p.careerHistory||[]).some(e=>e.effectiveDate>=d.effectiveDate)))return 'Date en conflit avec des mouvements historiques enregistrés';
for(const c of Object.values(CadreCode)){const grades=d.cadres[c]?.grades;if(!grades?.length||new Set(grades.map(g=>g.grade)).size!==grades.length)return 'Grades invalides';for(const g of grades){if(!g.ranks.length||g.ranks.some((r,i)=>r.rang!==i+1||r.rang>6||!Number.isSafeInteger(r.indice)||r.indice<=0))return 'Rangs consécutifs et indices entiers positifs requis';}}
const next=[...versions,JSON.parse(JSON.stringify(d))];try{localStorage.setItem('sirh-statutory-versions-v1',JSON.stringify(next))}catch{return 'Échec de la persistance locale'}return next;
}
