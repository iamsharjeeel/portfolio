import type { Project } from "./projects";

export const systemCases = [
  {
    key: "agentOps", kind: "agentops", path: "/work/local-ai-operations", title: "Local AI Operations",
    tag: "Personal engineering · AI architecture",
    description: "A local-first AI operations environment built to keep business research and content generation moving independently, with visible queues, validation and audit receipts.",
    stats: [{value:"2",label:"Independent lanes"},{value:"Local LLMs",label:"GPU + CPU"},{value:"n8n",label:"Orchestration"}],
    challenge: "A single desktop was being asked to run research, business workflows and media generation. Heavy inference could starve lighter jobs, failures could block queues, and progress was hard to inspect from mobile.",
    architecture: [
      {title:"Resource-aware execution",text:"An Ollama GPU lane for Qwen-based content work and a smaller Qwen3 4B CPU lane for business research were configured and tested concurrently, with no GPU VRAM assigned to the business model."},
      {title:"Independent work queues",text:"Local scheduling, channel-specific jobs, correction priority, retries and independent QA prevent one held artifact from blocking other work. A rejected output remains held rather than being treated as complete."},
      {title:"Operational visibility",text:"A private mobile-friendly command centre shows queue and run state, quality outcomes and publication receipts, separating work in progress from verified external posts."},
    ],
    verification: "A parallel test demonstrated the CPU-only business model running while a previously failed content artifact was repaired on the content lane. Independent QA and provider limits still govern publication. Runtime availability depends on the host computer being online.",
  },
  {
    key: "acquisition", kind: "acquisition", path: "/work/acquisition-engine", title: "Acquisition Engine",
    tag: "Personal engineering · CRM orchestration",
    description: "An evidence-first lead and opportunity pipeline that researches permitted public sources, de-duplicates prospects and routes qualified records for review, with CRM and draft-first email handoffs.",
    stats: [{value:"HighLevel",label:"Scoped CRM"},{value:"Draft-first",label:"Owner review"},{value:"Audit",label:"Dedup + evidence"}],
    challenge: "Unstructured job and project listings are easy to miss. A useful acquisition system must distinguish actual buying intent from weak matches, avoid duplicate contact, and make human approval frictionless.",
    architecture: [
      {title:"Permission-aware discovery",text:"Official public feeds and permitted business datasets are normalized into source-backed records. Relevance and eligibility checks distinguish a promising prospect from a confirmed opportunity."},
      {title:"Review-only CRM routing",text:"Scoped HighLevel access supports an isolated review pipeline, with duplicate and contact-history controls. Review records are not silently enrolled in outreach campaigns."},
      {title:"Human-controlled email",text:"Email opportunities can produce personalized unsent Gmail drafts and owner notifications. Direct application routes remain distinct; submission receipts and audit logs prevent false completion or duplicate sending."},
    ],
    verification: "The discovery fallback returned real business websites and the CRM review workflow was configured. The system can prepare and route candidates, but it does not claim confirmed clients, closed deals, or unattended submission support on every platform.",
  },
  {
    key: "seoDelivery", kind: "seodelivery", path: "/work/guarded-seo-delivery", title: "Guarded SEO Delivery",
    tag: "Personal engineering · publishing infrastructure",
    description: "A GitHub-backed publishing and technical SEO system with source checks, duplicate and canonical validation, deployment verification, rollback and read-only search analytics.",
    stats: [{value:"174",label:"Routes preserved"},{value:"Cloudflare",label:"Hosting"},{value:"GitHub",label:"Versioned delivery"}],
    challenge: "An autonomous publishing agent needs to improve a new site without sacrificing URL integrity, factual quality or deployment stability. Publishing volume cannot substitute for reliable evidence.",
    architecture: [
      {title:"Versioned delivery",text:"Website source remains in GitHub. The hosting migration moved the public site to Cloudflare while preserving the existing canonical route inventory and redirects, with a retained rollback version."},
      {title:"Guarded content pipeline",text:"Keyword and technical monitoring queue source-backed briefs, detect duplicates and possible keyword cannibalisation, validate facts, metadata, links and formatting, and hold drafts that fail review."},
      {title:"Read-only measurement",text:"Search Console and Analytics are integrated with read-only access to monitor search visibility and site performance. Backlink scouting records relevant opportunities without claiming that links have been earned."},
    ],
    verification: "The migration was verified across 174 canonical HTML routes, and a subsequent audit found no route failures, missing metadata, canonical mismatches or exact duplicates. No autonomous article publication, traffic increase, or new backlink outcome is claimed.",
  },
] as const;

export const systemProjects: Project[] = systemCases.map(c=>({num:"", title:c.title,tag:c.tag,desc:c.description,stats:c.stats.map(s=>({...s})),caseStudyHref:c.path,visual:c.kind}));
