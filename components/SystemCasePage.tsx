import SiteChrome from "@/components/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import PageHeader from "@/components/seo/PageHeader";
import CtaBand from "@/components/seo/CtaBand";
import RelatedLinks from "@/components/seo/RelatedLinks";
import ProjectCaseArtwork from "@/components/ProjectCaseArtwork";
import { breadcrumbJsonLd, creativeWorkJsonLd, jsonLdGraph, personJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { systemCases } from "@/lib/system-cases";

type Case = typeof systemCases[number];
export default function SystemCasePage({project}:{project:Case}){
  const crumbs=[{name:"Home",href:"/"},{name:"Work",href:"/work"},{name:project.title}];
  return <SiteChrome><JsonLd data={jsonLdGraph([personJsonLd(), websiteJsonLd(),creativeWorkJsonLd({name:project.title,description:project.description,path:project.path}), breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Work",path:"/work"},{name:project.title,path:project.path}])])}/><main id="main">
    <PageHeader eyebrow={`// ${project.tag}`} title={project.title} lede={project.description} crumbs={crumbs}/>
    <ProjectCaseArtwork kind={project.kind} note="Anonymised interface study · no private production data" evidence="Personal AI-assisted implementation"/>
    <section className="px-5 sm:px-8 lg:px-14 py-12 border-b border-line"><div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-8">{project.stats.map(s=><div className="border border-line p-5 md:p-7" key={s.label}><b className="block font-display font-extrabold text-[clamp(23px,3vw,34px)]">{s.value}</b><span className="font-mono text-[11px] uppercase tracking-wider text-text-faint">{s.label}</span></div>)}</div></section>
    <section className="px-5 sm:px-8 lg:px-14 py-16 border-b border-line"><p className="font-mono text-[11px] text-accent tracking-wider uppercase mb-5">{"// PERSONAL ENGINEERING PROJECT · AI-ASSISTED IMPLEMENTATION"}</p><h2 className="font-display font-extrabold text-[clamp(26px,3.5vw,44px)] uppercase leading-none tracking-[-0.04em] mb-6">The challenge</h2><p className="max-w-3xl text-base leading-relaxed text-text-dim">{project.challenge}</p></section>
    <section className="px-5 sm:px-8 lg:px-14 py-16 border-b border-line"><h2 className="font-display font-extrabold text-[clamp(26px,3.5vw,44px)] uppercase tracking-[-0.04em] mb-8">Architecture & implementation</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line">{project.architecture.map((item,i)=><article key={item.title} className="bg-bg p-6 md:p-8"><p className="font-mono text-xs text-accent mb-8">0{i+1} / SYSTEM</p><h3 className="font-display font-bold text-[22px] leading-tight mb-4">{item.title}</h3><p className="text-sm leading-[1.8] text-text-dim">{item.text}</p></article>)}</div></section>
    <section className="px-5 sm:px-8 lg:px-14 py-16 border-b border-line"><h2 className="font-display font-extrabold text-[clamp(26px,3.5vw,44px)] uppercase tracking-[-0.04em] mb-6">Verified scope & boundaries</h2><p className="max-w-3xl text-base text-text-dim leading-relaxed">{project.verification}</p><p className="max-w-3xl text-sm text-text-faint leading-relaxed mt-5">This is a personal engineering implementation developed with AI-assisted tooling, not an employer engagement or a client performance claim. Private operational services and credentials are intentionally not linked.</p></section>
    <RelatedLinks heading="Related engineering" links={[...systemCases.filter(c=>c.key!==project.key).map(c=>({href:c.path,label:c.title,hint:c.description})),{href:"/services/systems-automation",label:"CRM, AI and automation",hint:"Explore implementation services."}]}/><CtaBand/>
  </main></SiteChrome>
}
