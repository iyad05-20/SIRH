import type {DemoUser} from './users';
export type Access='none'|'read'|'write';
export type UserGroup={id:string;name:string;description:string;active:boolean;memberIds:string[];access:Record<string,Access>};
export function resolveAccess(user:DemoUser,groups:UserGroup[],ids:string[]):Record<string,Access>{const result:Record<string,Access>={};for(const id of ids){const direct=user.access[id];if(!user.active||id==='admin'){result[id]='none';continue}if(direct&&direct!=='inherit'){result[id]=direct;continue}const grants=groups.filter(g=>g.active&&g.memberIds.includes(user.id)).map(g=>g.access[id]);result[id]=grants.includes('write')?'write':grants.includes('read')?'read':'none'}return result}
