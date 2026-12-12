export type SystemConfig={welcome:string;announcement:string;supportEmail:string};
export const defaultConfig:SystemConfig={welcome:'Bienvenue dans votre espace',announcement:'',supportEmail:''};
export type AuditRecord={id:string;date:string;actor:string;category:string;message:string};
export function makeAudit(message:string,actor:string):AuditRecord{const m=message.toLowerCase();const category=/connexion/.test(m)?'Session':/configuration/.test(m)?'Configuration':/groupe/.test(m)?'Groupes':/compte/.test(m)?'Utilisateurs':/permission/.test(m)?'Permissions':/catalogue|application/.test(m)?'Applications':'Métier';return {id:crypto.randomUUID(),date:new Date().toISOString(),actor,category,message}}
