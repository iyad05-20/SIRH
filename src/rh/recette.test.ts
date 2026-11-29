import {describe,it,expect} from 'vitest';
import {establishments} from '../core/model';
import {generateDemo} from './demoData';
import {valid,seniority,addYears,presumedActive,retirementDue,validateRetirement,final} from './rules';
import {inScope,mayWrite,mayPage,scopedEvents,type RHContext} from '../core/rhAccess';
import {defaultPolicies} from '../core/permissions';
import {createInitialStatutoryGrid} from './statutoryGridService';
const ref='2026-11-29',d=generateDemo(establishments,ref),p=d.people[0],grid=createInitialStatutoryGrid();
describe('Données fictives',()=>{
it('volumes exacts',()=>{expect([d.people.length,d.establishments.length,d.departments.length,d.people.reduce((n,p)=>n+(p.careerHistory?.length||0),0),d.events.length,d.people.filter(p=>retirementDue(p,ref,'2035-12-31')).length,d.people.filter(p=>p.retirementExtensions?.length).length]).toEqual([1100,21,90,900,100,60,20])});
it('identifiants uniques',()=>{for(const values of [d.people.map(p=>p.id),d.people.map(p=>p.som),d.people.map(p=>p.cin),d.people.map(p=>p.academicEmail),d.departments.map(p=>p.id),d.establishments.map(p=>p.id),d.events.map(p=>p.id)])expect(new Set(values).size).toBe(values.length)});
it('affectations et événements rattachés',()=>{for(const p of d.people)expect(d.departments.some(x=>x.etab===p.etab&&x.name===p.departement)).toBe(true);for(const e of d.events)expect(d.people.some(p=>p.id===e.personId)).toBe(true)});
it('positions et chronologie',()=>{for(const p of d.people){expect(p.birthDate!<p.recrutement).toBe(true);expect(p.recrutement<=p.gradeEffectiveDate!).toBe(true);expect(p.gradeEffectiveDate!<=p.rangEffectiveDate!).toBe(true);expect(p.rangEffectiveDate!<=ref).toBe(true);expect(validateRetirement(p)).toBeNull();const cadre=grid.cadres[p.cadre as keyof typeof grid.cadres];expect(cadre.grades.some(g=>g.grade===p.grade&&g.ranks.some(r=>r.rang===p.currentRang))).toBe(true)}});
it('reproductibilité',()=>expect(generateDemo(establishments,ref)).toEqual(d));
});
describe('Règles métier',()=>{
it('dates calendaires',()=>{expect(valid('2025-02-29')).toBe(false);expect(valid('2024-02-29')).toBe(true);expect(addYears('2024-02-29',1)).toBe('2025-02-28')});
it('ancienneté',()=>{expect(seniority('2010-09-01',ref)).toBe('16 a 2 m');expect(seniority('2027-01-01',ref)).toBe('—')});
it('estimation non assimilée au départ',()=>expect(presumedActive({...p,birthDate:'1950-01-01',retirementBaseDate:undefined,retirementDate:undefined,retirementExtensions:[]},ref)).toBe(true));
it('prolongation prioritaire',()=>{expect(final(p)).toBe(p.retirementExtensions![0].endDate);expect(validateRetirement({...p,retirementExtensions:[{endDate:addYears(p.retirementBaseDate!,3),reference:'TEST'}]})).not.toBeNull()});
});
describe('Habilitations',()=>{
const local:RHContext={role:'local',etab:p.etab,access:'write'};
it('périmètre local',()=>{expect(inScope(local,p)).toBe(true);expect(inScope(local,{...p,etab:'AUTRE'})).toBe(false);expect(scopedEvents(local,d.people,d.events).every(e=>d.people.some(p=>p.id===e.personId&&p.etab===local.etab))).toBe(true)});
it('lecture seule et refus',()=>{expect(mayWrite({...local,access:'read'},'edit',defaultPolicies)).toBe(false);expect(inScope({...local,access:'none'},p)).toBe(false);expect(mayWrite(local,'edit',{...defaultPolicies,local:{...defaultPolicies.local,edit:false}})).toBe(false)});
it('enseignant et technique',()=>{const t:RHContext={role:'enseignant',etab:p.etab,access:'read',personId:p.id};expect(inScope(t,p)).toBe(true);expect(inScope({...t,personId:undefined},p)).toBe(false);expect(mayPage(t,'Cockpit RH')).toBe(false);expect(inScope({...t,role:'technique'},p)).toBe(false)});
});
