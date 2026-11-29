import {presumedActive,incomplete as isIncomplete,administrativeRetirement} from './rules';
import {situationStatus,isSituation} from './situationsModel';
import {useState} from 'react';
import {Users,Building2,ShieldCheck,CalendarClock,Briefcase,History} from 'lucide-react';
import {Button,StatCard,Card,Badge} from '../design-system';
import {GenderDonut,FlowChart,StackedChart} from './Charts';
import type {Person,Event} from '../core/model';
import './central.css';
import './local.css';
const cadres=['MC','MCH','PES'];
const situations=['Mise à disposition','Congé de maladie','Année sabbatique'];
export function LocalCockpit({people,events,establishment,etab,onNavigate}:{people:Person[];events:Event[];establishment:string;etab:string;onNavigate:(page:string)=>void}){
const [department,D]=useState('all'),[cadre,C]=useState('all');
const local=people.filter(p=>p.etab===etab);
const departments=[...new Set(local.map(p=>p.departement||'Non renseigné'))].sort();
const filtered=local.filter(p=>(department==='all'||(p.departement||'Non renseigné')===department)&&(cadre==='all'||p.cadre===cadre));
const today=new Date().toISOString().slice(0,10),year=Number(today.slice(0,4)),limit=new Date(Date.now()+90*86400000).toISOString().slice(0,10);
const active=filtered.filter(p=>presumedActive(p,today));
const ids=new Set(filtered.map(p=>p.id));
const history=events.filter(e=>ids.has(e.personId));
const incomplete=filtered.filter(isIncomplete);
const upcoming=active.filter(p=>administrativeRetirement(p)>today&&administrativeRetirement(p)<=limit).sort((a,b)=>administrativeRetirement(a).localeCompare(administrativeRetirement(b)));
const rows=departments.filter(d=>department==='all'||d===department).map(d=>{const list=active.filter(p=>(p.departement||'Non renseigné')===d);return {id:d,total:list.length,counts:cadres.map(c=>list.filter(p=>p.cadre===c).length)}});
const gender=[['Hommes',active.filter(p=>p.gender==='H').length],['Femmes',active.filter(p=>p.gender==='F').length],['Non renseigné',active.filter(p=>p.gender!=='H'&&p.gender!=='F').length]] as const;
const years=Array.from({length:5},(_,i)=>year-4+i).map(y=>({year:y,in:filtered.filter(p=>p.recrutement?.startsWith(y+'-')&&p.recrutement<=today).length,out:filtered.filter(p=>administrativeRetirement(p).startsWith(y+'-')&&administrativeRetirement(p)<=today).length}));
const recent=[...history].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
return <div className="rh-central rh-local"><article className="rh-central-filter"><div><small>PILOTAGE OPÉRATIONNEL · {etab}</small><h2>{establishment}</h2><p>Suivi administratif et effectifs de votre établissement</p></div><label>Département<select value={department} onChange={e=>D(e.target.value)}><option value="all">Tous les départements</option>{departments.map(d=><option key={d}>{d}</option>)}</select></label><label>Cadre<select value={cadre} onChange={e=>C(e.target.value)}><option value="all">Tous les cadres</option>{cadres.map(c=><option key={c}>{c}</option>)}</select></label><Button variant="secondary" onClick={()=>{D('all');C('all')}}>Réinitialiser</Button></article>
<div className="rh-kpis"><StatCard label="Effectif présumé actif" value={active.length} icon={<Users/>}/><StatCard label="Départements représentés" value={rows.filter(r=>r.total>0).length} icon={<Building2/>}/><StatCard label="Dossiers à compléter" value={incomplete.length} icon={<ShieldCheck/>}/><StatCard label="Retraites renseignées à 90 jours" value={upcoming.length} icon={<CalendarClock/>}/></div>
<Card><h2>Effectifs par département et cadre</h2><StackedChart rows={rows}/><Button variant="secondary" onClick={()=>onNavigate('Enseignants')}>Consulter l’annuaire</Button></Card>
<div className="rh-dashboard-grid"><Card><h2>Recrutements et retraites renseignés</h2><FlowChart years={years}/><small>Flux datés selon l’affectation actuelle.</small></Card><Card><h2>Répartition par genre</h2><GenderDonut values={gender}/></Card></div>
<div className="rh-dashboard-grid"><Card><h2><Briefcase size={18}/> Situations administratives enregistrées</h2><small>Situations en cours selon les périodes renseignées.</small>{situations.map(s=><div className="rh-local-line" key={s}><span>{s}</span><Badge>{history.filter(e=>e.type===s&&situationStatus(e,today)==='En cours').length}</Badge></div>)}<h3>Fins de période à 30 jours</h3>{history.filter(e=>isSituation(e)&&e.situation?.endDate&&e.situation.endDate>=today&&e.situation.endDate<=new Date(Date.now()+30*86400000).toISOString().slice(0,10)&&situationStatus(e,today)==='En cours').map(e=><div className="rh-local-line" key={e.id}><span>{filtered.find(p=>p.id===e.personId)?.nom}</span><b>{e.situation?.endDate}</b></div>)}<Button variant="secondary" onClick={()=>onNavigate('Situations administratives')}>Consulter les situations</Button></Card><Card><h2><CalendarClock size={18}/> Échéances de retraite</h2><small>90 prochains jours · dates renseignées uniquement</small>{upcoming.length?upcoming.map(p=><div className="rh-local-line" key={p.id}><span>{p.nom}</span><b>{administrativeRetirement(p)}</b></div>):<p>Aucune échéance renseignée dans ce périmètre.</p>}</Card></div>
<Card><h2><History size={18}/> Derniers événements enregistrés</h2><div className="scroll"><table><thead><tr><th>Date</th><th>Enseignant</th><th>Événement</th><th>Référence</th></tr></thead><tbody>{recent.map(e=><tr key={e.id}><td>{e.date}</td><td>{filtered.find(p=>p.id===e.personId)?.nom}</td><td>{e.type}</td><td>{e.reference||'—'}</td></tr>)}</tbody></table></div>{!recent.length&&<p>Aucun événement enregistré.</p>}<Button variant="secondary" onClick={()=>onNavigate('Carrières')}>Consulter les carrières</Button></Card>
<Card><h2>Qualité des dossiers</h2><p>{incomplete.length} dossier(s) avec des champs administratifs ou statutaires manquants. Les dates inconnues ne sont pas estimées.</p><Button variant="secondary" onClick={()=>onNavigate('Qualité des données')}>Consulter la qualité des données</Button></Card></div>}
