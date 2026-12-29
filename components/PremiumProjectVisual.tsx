import Image from "next/image";
import type { ProjectVisualKind } from "@/lib/projects";

const frames = {
  product: { title:"S1mpleCRM", label:"PRODUCT INTERFACE / RECOLOURED STUDY", sub:"Multi-tenant CRM", tint:"#dc6b40" },
  saas: { title:"Cadence", label:"EXISTING PORTFOLIO IMAGE", sub:"HR, time & operations", tint:"#bc9a62", image:"cadence.png" },
  growth: { title:"NPI Youth Program", label:"EXISTING PORTFOLIO IMAGE", sub:"Full-funnel acquisition", tint:"#c35c3c", image:"npi-case-study.png" },
  landing: { title:"NSEC Baseball", label:"EXISTING PORTFOLIO IMAGE", sub:"Conversion experience", tint:"#7a8c96", image:"nsec-baseball.png" },
  agentops: { title:"Local AI Operations", label:"ANONYMISED INTERFACE STUDY", sub:"Resource-aware execution", tint:"#858db5" },
  acquisition: { title:"Acquisition Engine", label:"ANONYMISED INTERFACE STUDY", sub:"Opportunity intelligence", tint:"#86a39a" },
  seodelivery: { title:"Guarded SEO Delivery", label:"ANONYMISED INTERFACE STUDY", sub:"Release assurance", tint:"#bba376" },
} as const;
export type PremiumKind=keyof typeof frames;
export function hasPremiumVisual(kind:ProjectVisualKind):kind is PremiumKind {return kind in frames;}
const crmStages = [
 {name:"NEW LEAD", items:[['Website inquiry','Sample contact'], ['Consultation request','Sample contact'],['CRM setup','Sample contact']]},
 {name:"QUALIFIED", items:[['Automation discovery','Sample contact'],['Pipeline scoping','Sample contact']]},
 {name:"IN PROGRESS", items:[['Onboarding workflow','Sample contact'],['Contact data mapping','Sample contact']]},
 {name:"WON", items:[['Implementation handoff','Sample contact']]},
];
function CRM({compact=false}:{compact?:boolean}){return <div className="pv-app pv-crm" style={compact?{width:"120%",transform:"translate(10%,3%) rotate(-5deg)"}:undefined}>
  <div className="pv-browser"><i/><i/><i/><span>workspace / pipeline</span><small>INTERFACE STUDY</small></div>
  <div className="pv-crm-nav"><b>S1mple<span>CRM</span></b><span className="pv-org">Example workspace ▾</span><div>Dashboard <strong>Pipeline</strong> Contacts Tasks Activity Team Settings</div><span className="pv-avatar">S</span></div>
  <div className="pv-crm-main"><div className="pv-eyebrow">WORKSPACE / PIPELINES</div><div className="pv-app-heading"><div><h3>Sales pipeline</h3><p>Move opportunities between stages. Keep ownership clear.</p></div><strong className="pv-button">+ New deal</strong></div>
  <div className="pv-toolbar"><span>All opportunities</span><span>Board view &nbsp; | &nbsp; Filter &nbsp; · &nbsp; Search</span></div><div className="pv-kanban">{crmStages.map((stage,i)=><div className="pv-column" key={stage.name}><div className="pv-column-label"><i style={{background:['#d16a43','#9b8061','#806f53','#618d76'][i]}}/>{stage.name}<span>{stage.items.length}</span></div>{stage.items.map(([label,contact])=><div className="pv-deal" key={label}><b>{label}</b><small>{contact}</small><div><span>Example deal</span><i>•••</i></div></div>)}<div className="pv-add">+ Add opportunity</div></div>)}</div></div>
  <div className="pv-app-footer">Illustrative recolour of the documented public CRM interface · sample records only</div>
</div>}
function Console({kind,compact=false}:{kind:"agentops"|"acquisition"|"seodelivery";compact?:boolean}){
 const config = kind==="agentops" ? {title:"Operations",nav:["Overview","Run queue","Content lane","Business lane","Quality review","Receipts"],caption:"Resource allocation",stack:"Ollama / n8n",heading:"Execution lanes",rows:[['Content inference','GPU / Qwen','Independent QA'],['Business research','CPU / Qwen3 4B','Independent queue'],['Correction work','Priority','Retry / hold'],['Publish check','Verifier','Receipt']],aside:'MODEL ROUTER',asideRows:[['GPU','content'],['CPU','business'],['QA','validate'],['Audit','receipt']],term:[['$','queue.inspect --lanes'],['>','content: gpu / qwen'],['>','business: cpu / qwen3:4b'],['>','quality: independent'],['✓','parallel test: passed']]} : kind==="acquisition" ? {title:"Opportunity review",nav:["Overview","Discovery","Evidence","Review queue","Drafts","Audit trail"],caption:"Evidence-backed discovery",stack:"Public sources / CRM",heading:"Opportunity pipeline",rows:[['Source discovery','Official public feeds','Source recorded'],['Qualification','Relevance / eligibility','Evidence required'],['Contact history','Duplicate guard','Review only'],['Email handoff','Gmail draft','Owner sends']],aside:'REVIEW HANDOFF',asideRows:[['Discover','source'],['Validate','evidence'],['HighLevel','review'],['Gmail','draft']],term:[['$','review.inspect --source'],['>','eligibility: check'],['>','duplicates: reject'],['>','crm: review-only'],['✓','draft: owner-controlled']]} : {title:"Release monitor",nav:["Overview","Source inventory","Validation","Review queue","Deployments","Rollback"],caption:"Version-controlled publishing",stack:"GitHub / Cloudflare",heading:"Release checks",rows:[['Source inventory','174 canonical routes','Verified migration'],['Content quality','Facts / duplication','Review required'],['Deployment','Cloudflare version','Check routes'],['Rollback','Retained version','Failure recovery']],aside:'RELEASE GATE',asideRows:[['GitHub','source'],['QA','validate'],['Cloudflare','deploy'],['Verify','rollback']],term:[['$','release.verify --routes'],['>','canonical inventory: 174'],['>','duplicate checks: required'],['>','analytics: read-only'],['✓','migration: verified']]};
 return <div className="pv-app pv-console" style={compact?{width:"125%",transform:"translate(10%,3%) rotate(-5deg)"}:undefined}>
   <div className="pv-browser"><i/><i/><i/><span>engineering / {kind==='agentops'?'operations':kind==='acquisition'?'review':'release'}</span><small>ANONYMIZED STUDY</small></div>
   <div className="pv-console-inner"><aside><div className="pv-console-brand"><span>SK</span> SYSTEMS<span className="pv-slash">/</span></div><label>WORKSPACE</label>{config.nav.map((n,i)=><div key={n} className={i===0?'pv-active':''}><i/>{n}</div>)}<div className="pv-sidebar-bottom">LOCAL ENGINEERING<br/><span>PRIVATE IMPLEMENTATION</span></div></aside><div className="pv-console-main"><div className="pv-eyebrow">{config.caption} / {config.stack}</div><div className="pv-app-heading"><div><h3>{config.title}</h3><p>Technical interface study · production identities omitted.</p></div><span className="pv-pill"><i/> Reviewed scope</span></div><div className="pv-console-content"><div><div className="pv-table-title">{config.heading}<span>Overview</span></div><div className="pv-table-head"><span>WORKSTREAM</span><span>EXECUTION</span><span>BOUNDARY</span></div>{config.rows.map(([a,b,c])=><div className="pv-table-row" key={a}><b>{a}</b><span>{b}</span><em>{c}</em></div>)}<div className="pv-terminal"><label>IMPLEMENTATION NOTES <span>ILLUSTRATIVE COMMANDS</span></label>{config.term.map(([a,b],i)=><div key={i}><i>{a}</i> {b}</div>)}</div></div><div className="pv-console-detail"><label>{config.aside}</label>{config.asideRows.map(([a,b],i)=><div key={a}><small>0{i+1}</small><b>{a}</b><span>{b}</span></div>)}<div className="pv-console-note">This panel depicts verified system architecture, not a live account or current activity.</div></div></div></div></div>
 </div>
}
export default function PremiumProjectVisual({kind,compact=false}:{kind:PremiumKind;compact?:boolean}){
 const f=frames[kind];
 const source='image' in f ? f.image : null;
 return <div className={`premium-visual ${compact?'premium-compact':'premium-expanded'} ${source?'premium-source':'premium-interface'} premium-${kind}`} style={{'--project-color':f.tint} as React.CSSProperties}>
  <div className="premium-visual-index"><span>{f.label}</span><span>{f.sub}</span></div>
  <div className="premium-stage">
   {source ? <div className="premium-image-frame"><div className="pv-browser"><i/><i/><i/><span>{f.title} / project capture</span><small>PROJECT IMAGE</small></div><Image src={`/projects/${source}`} alt={`${f.title} website image from existing portfolio`} width={1080} height={1350} sizes="(max-width: 768px) 90vw, 60vw" className="premium-source-img"/></div> : kind==='product' ? <CRM compact={compact}/> : <Console compact={compact} kind={kind as 'agentops'|'acquisition'|'seodelivery'}/>}
  </div><div className="premium-visual-caption"><b>{f.title}</b><span>{source?'01 / PROJECT CAPTURE':'01 / INTERFACE STUDY'}</span></div>
 </div>
}
