/** Wire contract v1: no dependency on either application's internal models. */
export const CONTRACT_VERSION='1.0' as const;
export type Cadre='MC'|'MCH'|'PES';
export type Grade='A'|'B'|'C'|'D'|'E';
export type Rank=1|2|3|4|5|6;
export type Position={cadre:Cadre;grade:Grade;rank:Rank;index:number;gridVersionId:string};
export type TeacherSnapshot={contractVersion:typeof CONTRACT_VERSION;teacherId:string;referenceDate:string;fullName:string;establishmentId:string;departmentId:string;departmentName:string;position:Position;gradeEffectiveDate:string;rankEffectiveDate:string};
export type EstablishmentDTO={id:string;name:string;city:string;active:boolean};
export type PromotionProposal={contractVersion:typeof CONTRACT_VERSION;transmissionId:string;teacherId:string;campaignId:string;referenceDate:string;pvReference:string;decision:'RETAINED';sourcePosition:Position;targetPosition:Position;proposedEffectiveDate:string;ruleVersionId:string};
export type ProposalReceipt={transmissionId:string;status:'RECEIVED'|'UNDER_REVIEW'|'REJECTED'|'APPLIED'};
export type ErrorCode='FORBIDDEN'|'INVALID_DATE'|'HISTORY_UNAVAILABLE'|'INCOMPLETE_RECORD'|'UNKNOWN_ESTABLISHMENT'|'UNKNOWN_DEPARTMENT'|'UNKNOWN_GRID'|'INVALID_POSITION'|'INVALID_PAYLOAD'|'STALE_POSITION';
export type Result<T>={ok:true;data:T}|{ok:false;code:ErrorCode;fields?:string[]};
