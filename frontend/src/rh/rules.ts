import type {Person} from '../core/model';
export const today=()=>new Date().toISOString().slice(0,10);
export const valid=(s?:string):s is string=>!!s&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
export function addYears(s:string,n:number){const y=Number(s.slice(0,4))+n,m=Number(s.slice(5,7)),d=Number(s.slice(8,10));return String(y).padStart(4,'0')+s.slice(4,8)+String(Math.min(d,new Date(Date.UTC(y,m,0)).getUTCDate())).padStart(2,'0')}
export const base=(p:Person)=>(valid(p.retirementBaseDate)?p.retirementBaseDate:'')||(valid(p.birthDate)?addYears(p.birthDate,65):'');
export const final=(p:Person)=>administrativeRetirement(p)||base(p);
export const age=(p:Person,ref:string)=>valid(p.birthDate)&&p.birthDate<=ref?Number(ref.slice(0,4))-Number(p.birthDate.slice(0,4))-(ref.slice(5)<p.birthDate.slice(5)?1:0):null;
export function validateRetirement(p:Person):string|null{if(p.birthDate&&(!valid(p.birthDate)||p.birthDate>today()||p.recrutement&&p.birthDate>=p.recrutement))return 'Date de naissance invalide';if(p.retirementBaseDate&&(!valid(p.retirementBaseDate)||p.recrutement&&p.retirementBaseDate<p.recrutement))return 'Date initiale invalide';const a=p.retirementExtensions||[];if(a.length>3)return 'Au maximum trois décisions de prolongation';let start=p.retirementBaseDate||'';for(const x of a){if(!valid(start)||!valid(x.endDate)||x.endDate<=start||x.endDate>addYears(start,2)||!x.reference.trim())return 'Chaque prolongation exige une date initiale administrative, une fin postérieure de deux ans maximum et une référence';start=x.endDate}if(p.retirementDate&&(!valid(p.retirementDate)||p.retirementDate!==(a.at(-1)?.endDate||p.retirementBaseDate)))return 'Date finale incohérente';return null}

export function administrativeRetirement(p:Person):string {const d=p.retirementExtensions?.at(-1)?.endDate||p.retirementDate||p.retirementBaseDate;return valid(d)?d:''}
export function presumedActive(p:Person,ref:string):boolean {const d=administrativeRetirement(p);return (!valid(p.recrutement)||p.recrutement<=ref)&&(!d||d>ref)}
export function retirementDue(p:Person,ref:string,limit:string):boolean {const d=final(p);return presumedActive(p,ref)&&valid(d)&&d>=ref&&d<=limit}
export function seniority(s:string|undefined,ref:string):string {if(!valid(s)||!valid(ref)||s>ref)return '—';const a=s.split('-').map(Number),b=ref.split('-').map(Number);const months=(b[0]-a[0])*12+b[1]-a[1]-(b[2]<a[2]?1:0);return Math.floor(months/12)+' a '+months%12+' m'}
export function missingFields(p:Person):string[]{return [['Département',!!p.departement.trim()],['SOM',!!p.som?.trim()],['CIN',!!p.cin?.trim()],['Email académique',!!p.academicEmail?.trim()],['Recrutement',valid(p.recrutement)],['Rang',!!p.currentRang],['Effet grade',valid(p.gradeEffectiveDate)],['Effet rang',valid(p.rangEffectiveDate)]].filter(x=>!x[1]).map(x=>String(x[0]))}
export const incomplete=(p:Person)=>missingFields(p).length>0;
