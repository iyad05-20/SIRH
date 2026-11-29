import type {Role,Person,Event} from './model';
import {canRH,type RHAction,type Policies} from './permissions';
export type RHContext={role:Role;etab:string;personId?:string;access:'none'|'read'|'write'};
export function inScope(ctx:RHContext,p:Person){return ctx.access!=='none'&&(ctx.role==='central'||((ctx.role==='local'||ctx.role==='gestionnaire')&&!!ctx.etab&&p.etab===ctx.etab)||(ctx.role==='enseignant'&&!!ctx.personId&&p.id===ctx.personId))}
export function mayWrite(ctx:RHContext,action:RHAction,policies:Policies){return ctx.access==='write'&&canRH(ctx.role,action,policies)}
export function scopedEvents(ctx:RHContext,people:Person[],events:Event[]){const ids=new Set(people.filter(p=>inScope(ctx,p)).map(p=>p.id));return events.filter(e=>ids.has(e.personId))}
export function mayPage(ctx:RHContext,page:string){return ctx.access!=='none'&&ctx.role!=='technique'&&(ctx.role!=='enseignant'||['Enseignants','Carrières','Situations administratives','Référentiels statutaires'].includes(page))}
