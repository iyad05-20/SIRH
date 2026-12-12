import type {Person} from '../core/model';
import type {CareerEvent,RangNumber,AdministrativeSituationRecord,StatutoryGridVersion,CadreCode,GradeCode} from './statutory';
export type RHDetails={som?:string;cin?:string;fullNameAr?:string;gender?:'H'|'F';specialty?:string;academicEmail?:string;currentRang?:RangNumber;rangEffectiveDate?:string;gradeEffectiveDate?:string;cadreEffectiveDate?:string;retirementDate?:string;birthDate?:string;retirementBaseDate?:string;retirementExtensions?:{endDate:string;reference:string}[];gridVersionId?:string;careerHistory?:CareerEvent[]};
export type LegacyEventDetails={effectiveDate?:string;statutoryEvent?:CareerEvent;situation?:AdministrativeSituationRecord};
export type Department={id:string;establishmentId:string;name:string;nameAr?:string;active:boolean};
export type Assignment={id:string;personId:string;establishmentId:string;departmentId?:string;startDate:string;endDate?:string;decisionRef?:string};
export function normalizePerson(p:Person):Person{return {...p,careerHistory:p.careerHistory??[]}}
export function gridAtDate(date:string,versions:StatutoryGridVersion[]):StatutoryGridVersion|null{return [...versions].filter(g=>g.effectiveDate<=date).sort((a,b)=>b.effectiveDate.localeCompare(a.effectiveDate))[0]??null}
export function positionIndex(p:Person,versions:StatutoryGridVersion[]):number|null{if(!p.currentRang||!p.gridVersionId)return null;const grid=versions.find(g=>g.versionId===p.gridVersionId);return grid?.cadres[p.cadre as CadreCode]?.grades.find(g=>g.grade===p.grade as GradeCode)?.ranks.find(r=>r.rang===p.currentRang)?.indice??null}
export function departmentsFromPeople(people:Person[]):Department[]{const result=new Map<string,Department>();for(const p of people){const name=p.departement.trim();if(!name)continue;const id=p.etab+':'+name.toLocaleLowerCase('fr');result.set(id,{id,establishmentId:p.etab,name,active:true})}return [...result.values()]}
