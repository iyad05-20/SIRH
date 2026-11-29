import type {Person,Event} from '../core/model';
import type {Establishment,OrgDepartment} from './Organization';
import {createInitialStatutoryGrid} from './statutoryGridService';
import {CadreCode,type AdministrativeSituationType} from './statutory';
import {addYears,today} from './rules';
import {situationLabels} from './situationsModel';
export function generateDemo(existing: {id:string;nom:string;ville:string}[],ref=today()){
 const year=Number(ref.slice(0,4)),grid=createInitialStatutoryGrid();
 const establishments:Establishment[]=[...existing.map(e=>({...e,active:true})),...Array.from({length:21-existing.length},(_,i)=>({id:'DEMO-ET'+(i+8),nom:'Établissement fictif '+(i+8),ville:['Marrakech','Safi','Essaouira','El Kelaâ des Sraghna'][i%4],active:true}))];
 const names=['Informatique','Mathématiques','Physique','Chimie','Sciences de gestion','Sciences humaines'];
 const departments:OrgDepartment[]=establishments.flatMap((e,i)=>Array.from({length:i<6?5:4},(_,j)=>({id:'DEMO-DEP-'+i+'-'+j,etab:e.id,name:names[(j+i)%names.length],active:true})));
 const people:Person[]=Array.from({length:1100},(_,i)=>{
 const id='DEMO-'+(i+1),dep=departments[i%90],cadre=[CadreCode.MC,CadreCode.MCH,CadreCode.PES][Math.floor(i/7)%3],spec=grid.cadres[cadre],grade=spec.grades[Math.floor(i/13)%spec.grades.length],rank=grade.ranks[i<900?1:i%grade.ranks.length];
 const retirementYear=i<60?year+1+i%9:year+10+i%17;
 const end=retirementYear+'-08-31',extension=i<20?(i%2+1):0,base=addYears(end,-extension),birth=addYears(base,-65);
 const recruitment=addYears(birth,27+i%5),initialDate=grid.effectiveDate,moveDate=year+'-01-15'<=ref&&year+'-01-15'>initialDate?year+'-01-15':initialDate;
 return {id,nom:'Enseignant fictif '+String(i+1).padStart(4,'0'),etab:dep.etab,departement:dep.name,cadre,grade:grade.grade,recrutement:recruitment,birthDate:birth,gender:i%3===0?'F':'H',som:'FICTIF-SOM-'+id,cin:'FICTIF-CIN-'+id,academicEmail:'demo-'+(i+1)+'@example.invalid',specialty:dep.name,currentRang:rank.rang,gridVersionId:grid.versionId,cadreEffectiveDate:initialDate,gradeEffectiveDate:initialDate,rangEffectiveDate:i<900?moveDate:initialDate,retirementBaseDate:base,retirementDate:end,retirementExtensions:extension?[{endDate:end,reference:'FICTIF-PROR-'+id}]:[],careerHistory:i<900?[{id:'DEMO-MVT-'+i,cadre,grade:grade.grade,rang:rank.rang,indice:rank.indice,effectiveDate:moveDate,eventType:'AVANCEMENT_RANG',gridVersionId:grid.versionId,decreeRef:grid.decreeRef,note:'Décision : FICTIF-MVT-'+id+'\nSimulation'}]:[]};
 });
 const events:Event[]=Array.from({length:100},(_,i)=>{const p=people[i+100],type:AdministrativeSituationType=(['MISE_A_DISPOSITION','CONGE_MALADIE','ANNEE_SABBATIQUE'] as const)[i%3],startDate=(year-1+i%3)+'-01-01',endDate=(year-1+i%3)+'-12-31',id='DEMO-SIT-'+i,reference='FICTIF-SIT-'+i;return {id,personId:p.id,type:situationLabels[type],date:startDate,reference,situation:{id,professorId:p.id,type,year:Number(startDate.slice(0,4)),startDate,endDate,periodLabel:startDate+' — '+endDate,decreeOrDecisionRef:reference,hostInstitution:type==='MISE_A_DISPOSITION'?'Organisme fictif':undefined}}});
 return {people,events,establishments,departments};
}
