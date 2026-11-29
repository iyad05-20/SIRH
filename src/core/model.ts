export type Role='central'|'local'|'gestionnaire'|'enseignant'|'technique';
export type Person={id:string;nom:string;etab:string;departement:string;cadre:string;grade:string;recrutement:string};
export type Event={id:string;personId:string;type:string;date:string;reference:string};
export const establishments=[{id:'ENSA',nom:'École nationale des sciences appliquées',ville:'Marrakech'},{id:'FSSM',nom:'Faculté des sciences Semlalia',ville:'Marrakech'},{id:'FSTG',nom:'Faculté des sciences et techniques',ville:'Marrakech'}];
export const modules=[{id:'rh',name:'Gestion RH',desc:'Enseignants, carrières et situations administratives',roles:['central','local','gestionnaire','enseignant']},{id:'promotion',name:'Promotion-UCA',desc:'Campagnes, expertises et délibérations',roles:['central','local','enseignant']},{id:'pes',name:'MCH → PES',desc:'Accès au cadre PES',roles:['central','local','enseignant']},{id:'admin',name:'Administration Technique',desc:'Registre des modules, habilitations et Design System',roles:['technique']}];
export const seed:Person[]=Array.from({length:18},(_,i)=>({id:'DEMO-'+(i+1),nom:'Enseignant exemple '+(i+1),etab:establishments[i%3].id,departement:['Informatique','Mathématiques','Physique'][i%3],cadre:['MC','MCH','PES'][Math.floor(i/3)%3],grade:'A',recrutement:(2010+i%12)+'-09-01'}));
export function load<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem('sirh-demo-'+key)||'null')??fallback}catch{return fallback}}
export function save<T>(key:string,value:T){localStorage.setItem('sirh-demo-'+key,JSON.stringify(value))}
