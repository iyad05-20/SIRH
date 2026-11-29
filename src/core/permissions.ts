import type {Role} from './model';
export type RHAction='create'|'edit'|'career';
export type Policies=Record<Role,Record<RHAction,boolean>>;
export const defaultPolicies:Policies={central:{create:true,edit:true,career:true},local:{create:true,edit:true,career:true},gestionnaire:{create:true,edit:true,career:true},enseignant:{create:false,edit:false,career:false},technique:{create:false,edit:false,career:false}};
export function canRH(role:Role,action:RHAction,policies:Policies):boolean{return (role==='central'||role==='local'||role==='gestionnaire')&&policies[role]?.[action]===true}
