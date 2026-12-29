import ProjectCaseArtwork from "@/components/ProjectCaseArtwork";
import SiteChrome from "@/components/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import PageHeader from "@/components/seo/PageHeader";
import CtaBand from "@/components/seo/CtaBand";
import RelatedLinks from "@/components/seo/RelatedLinks";
import {
  breadcrumbJsonLd, creativeWorkJsonLd, jsonLdGraph, personJsonLd, websiteJsonLd,
} from "@/lib/jsonld";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata(pages.s1mplecrm);

export default function S1mpleCRMPage() {
  return (
    <SiteChrome>
      <JsonLd data={jsonLdGraph([
        personJsonLd(), websiteJsonLd(),
        creativeWorkJsonLd({ name: "S1mpleCRM", description: pages.s1mplecrm.description, path: pages.s1mplecrm.path }),
        breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: "S1mpleCRM", path: "/work/s1mplecrm" }]),
      ])} />
      <main id="main">
        <PageHeader eyebrow="// CRM · Product engineering" title="S1mpleCRM" lede="A multi-tenant CRM SaaS application, with organization onboarding, authenticated sessions, contacts, deal pipelines and operational workflows." crumbs={[{ name: "Home", href: "/" }, { name: "Work", href: "/work" }, { name: "S1mpleCRM" }]} />
        <ProjectCaseArtwork kind="product" />
        <section className="px-5 sm:px-8 lg:px-14 py-16 border-b border-line">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{value: "Next.js 15", label: "App router"}, {value: "Supabase", label: "Auth & backend"}, {value: "RLS", label: "Tenant data access"}].map((stat) => (
              <div key={stat.label} className="border border-line p-6"><b className="block font-display font-extrabold text-[28px]">{stat.value}</b><span className="font-mono text-[11px] uppercase tracking-wider text-text-faint">{stat.label}</span></div>
            ))}
          </div>
        </section>
        <section className="px-5 sm:px-8 lg:px-14 py-16 border-b border-line max-w-3xl">
          <h2 className="font-display font-extrabold text-[clamp(22px,3vw,32px)] tracking-[-0.02em] uppercase mb-6">What the source contains</h2>
          <p className="text-[16px] leading-relaxed text-text-dim">The repository documents organization onboarding, contact records and email composition, deal pipelines, tasks, activity, settings and team invitations. The application foundation includes Supabase Auth, Postgres row-level security and storage, with a Next.js App Router interface.</p>
          <p className="mt-5 text-[16px] leading-relaxed text-text-dim">The implementation notes distinguish completed app-code phases from the required environment configuration and database migration. This case study is based on the public source, not an unverified claim of customer adoption or revenue.</p>
        </section>
        <section className="px-5 sm:px-8 lg:px-14 py-16 max-w-3xl">
          <h2 className="font-display font-extrabold text-[clamp(22px,3vw,32px)] tracking-[-0.02em] uppercase mb-6">Public repository</h2>
          <p className="text-[16px] leading-relaxed text-text-dim mb-6">Explore the application structure, architecture and setup documentation in the public GitHub repository.</p>
          <a href="https://github.com/iamsharjeeel/s1mplecrm" target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-wide border-b border-text pb-1">View S1mpleCRM source on GitHub</a>
        </section>
        <RelatedLinks heading="Related" links={[
          {href:"/work/cadence", label:"Cadence", hint:"Multi-tenant HR and internal operations."},
          {href:"/services/systems-automation", label:"CRM, AI and automation", hint:"Workflows and integrations across business systems."},
          {href:"/work", label:"All selected work", hint:"Other public product and acquisition projects."}
        ]} />
        <CtaBand />
      </main>
    </SiteChrome>
  );
}
