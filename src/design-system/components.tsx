import type {ButtonHTMLAttributes,ReactNode,InputHTMLAttributes} from 'react';
import {Search,Inbox} from 'lucide-react';
import './tokens.css';import './ui.css';
export function Button({variant='primary',className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'secondary'|'danger'|'ghost'}){return <button type="button" {...props} className={'ds-button ds-'+variant+' '+className}/>}
export function Badge({tone='neutral',children}:{tone?:'neutral'|'success'|'warning'|'danger'|'info';children:ReactNode}){return <span className={'ds-badge ds-tone-'+tone}>{children}</span>}
export function Card({children,className=''}:{children:ReactNode;className?:string}){return <section className={'ds-card '+className}>{children}</section>}
export function StatCard({label,value,icon}:{label:string;value:ReactNode;icon?:ReactNode}){return <Card><div className="ds-stat-icon">{icon}</div><div className="ds-muted">{label}</div><div className="ds-stat">{value}</div></Card>}
export function PageHeader({title,description,actions}:{title:string;description?:string;actions?:ReactNode}){return <div className="ds-page-header"><div><h1>{title}</h1>{description&&<p>{description}</p>}</div>{actions}</div>}
export function SearchInput(props:InputHTMLAttributes<HTMLInputElement>){return <label className="ds-search"><Search size={18} aria-hidden="true"/><input aria-label="Rechercher" {...props}/></label>}
export function EmptyState({title='Aucun résultat',description,action}:{title?:string;description?:string;action?:ReactNode}){return <div className="ds-empty"><Inbox size={32}/><h3>{title}</h3>{description&&<p>{description}</p>}{action}</div>}
export function DataTable<T>({rows,columns,rowKey}:{rows:T[];columns:{label:string;render:(row:T)=>ReactNode}[];rowKey:(row:T)=>string}){return <div className="ds-table-wrap"><table className="ds-table"><thead><tr>{columns.map((c,i)=><th scope="col" key={i}>{c.label}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={rowKey(r)}>{columns.map((c,i)=><td key={i}>{c.render(r)}</td>)}</tr>)}</tbody></table>{!rows.length&&<EmptyState/>}</div>}
