import type {Person} from '../core/model';
import {inScope,type RHContext} from '../core/rhAccess';
import type {Establishment,OrgDepartment} from '../rh/Organization';
import type {StatutoryGridVersion} from '../rh/statutory';
import {valid,today,presumedActive} from '../rh/rules';
import {gridAtDate} from '../rh/model';
import {CONTRACT_VERSION,type TeacherSnapshot,type EstablishmentDTO,type Result,type Position,type PromotionProposal} from './contracts';
export function establishmentDTO(e:Establishment):EstablishmentDTO{return {id:e.id,name:e.nom,city:e.ville,active:e.active}}
function position(cadre:string,grade:string,rank:number|undefined,grid:StatutoryGridVersion):Position|null{
 if(!['MC','MCH','PES'].includes(cadre)||!['A','B','C','D','E'].includes(grade)||!rank||!Number.isInteger(rank)||rank<1||rank>6)return null;
 const c=cadre as Position['cadre'],g=grade as Position['grade'],r=rank as Position['rank'];
 const index=grid.cadres[c]?.grades.find(x=>x.grade===g)?.ranks.find(x=>x.rang===r)?.indice;
 return index&&Number.isSafeInteger(index)&&index>0?{cadre:c,grade:g,rank:r,index,gridVersionId:grid.versionId}:null;
}
/** Current-day only: no reliable historical assignment reconstruction yet. Context must be server-derived in production. */
export function teacherSnapshot(p:Person,ctx:RHContext,establishments:Establishment[],departments:OrgDepartment[],grids:StatutoryGridVersion[],referenceDate:string,asOf=today()):Result<TeacherSnapshot>{
 if(!inScope(ctx,p))return {ok:false,code:'FORBIDDEN'};
 if(!valid(referenceDate)||!valid(asOf)||referenceDate>asOf)return {ok:false,code:'INVALID_DATE'};
 if(referenceDate!==asOf)return {ok:false,code:'HISTORY_UNAVAILABLE'};
 const gradeDate=p.gradeEffectiveDate,rankDate=p.rangEffectiveDate;
 if(!p.id.trim()||!p.nom.trim()||!valid(p.recrutement)||!valid(gradeDate)||!valid(rankDate)||!p.gridVersionId||!p.currentRang)return {ok:false,code:'INCOMPLETE_RECORD'};
 if(p.recrutement>gradeDate||gradeDate>rankDate||rankDate>referenceDate||!presumedActive(p,referenceDate))return {ok:false,code:'INVALID_DATE'};
 if(!establishments.some(e=>e.id===p.etab&&e.active))return {ok:false,code:'UNKNOWN_ESTABLISHMENT'};
 const ds=departments.filter(d=>d.etab===p.etab&&d.name===p.departement&&d.active);
 if(ds.length!==1)return {ok:false,code:'UNKNOWN_DEPARTMENT'};
 const grid=gridAtDate(referenceDate,grids);
 if(!grid||!grids.some(g=>g.versionId===p.gridVersionId&&g.effectiveDate<=referenceDate))return {ok:false,code:'UNKNOWN_GRID'};
 const pos=position(p.cadre,p.grade,p.currentRang,grid);
 if(!pos)return {ok:false,code:'INVALID_POSITION'};
 return {ok:true,data:{contractVersion:CONTRACT_VERSION,teacherId:p.id,referenceDate,fullName:p.nom,establishmentId:p.etab,departmentId:ds[0].id,departmentName:ds[0].name,position:pos,gradeEffectiveDate:gradeDate,rankEffectiveDate:rankDate}};
}
/** Structural validation only; no career mutation, no eligibility or legal validation. */
export function validateProposal(input:unknown,grids:StatutoryGridVersion[]):Result<PromotionProposal>{
 if(!input||typeof input!=='object'||Array.isArray(input))return {ok:false,code:'INVALID_PAYLOAD'};
 const x=input as Record<string,unknown>;
 const keys=['transmissionId','teacherId','campaignId','pvReference','ruleVersionId'] as const;
 if(x.contractVersion!==CONTRACT_VERSION||x.decision!=='RETAINED'||keys.some(k=>typeof x[k]!=='string'||!(x[k] as string).trim()||(x[k] as string).length>256))return {ok:false,code:'INVALID_PAYLOAD'};
 if(typeof x.referenceDate!=='string'||typeof x.proposedEffectiveDate!=='string'||!valid(x.referenceDate)||!valid(x.proposedEffectiveDate))return {ok:false,code:'INVALID_DATE'};
 function parse(v:unknown,date:string):Position|null{
 if(!v||typeof v!=='object')return null;
 const q=v as Record<string,unknown>,grid=gridAtDate(date,grids);
 if(!grid||grid.versionId!==q.gridVersionId||typeof q.cadre!=='string'||typeof q.grade!=='string'||typeof q.rank!=='number')return null;
 const p=position(q.cadre,q.grade,q.rank,grid);return p&&p.index===q.index?p:null;
 }
 const sourcePosition=parse(x.sourcePosition,x.referenceDate),targetPosition=parse(x.targetPosition,x.proposedEffectiveDate);
 if(!sourcePosition||!targetPosition||sourcePosition.cadre!==targetPosition.cadre||sourcePosition.grade>=targetPosition.grade)return {ok:false,code:'INVALID_POSITION'};
 return {ok:true,data:{contractVersion:CONTRACT_VERSION,transmissionId:x.transmissionId as string,teacherId:x.teacherId as string,campaignId:x.campaignId as string,pvReference:x.pvReference as string,ruleVersionId:x.ruleVersionId as string,decision:'RETAINED',referenceDate:x.referenceDate,proposedEffectiveDate:x.proposedEffectiveDate,sourcePosition,targetPosition}};
}
