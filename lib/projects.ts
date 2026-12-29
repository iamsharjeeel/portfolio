import { systemProjects } from "./system-cases";

export type ProjectVisualKind =
  | "saas"
  | "growth"
  | "landing"
  | "product"
  | "tasks"
  | "lawn"
  | "agentops"
  | "acquisition"
  | "seodelivery";

export interface Project {
  num: string;
  tag: string;
  title: string;
  desc: string;
  stats: { value: string; label: string }[];
  linkLabel?: string;
  href?: string;
  caseStudyHref: string;
  visual: ProjectVisualKind;
}

const featuredProjects: Project[] = [
  {
    num: "01 / 04",
    tag: "CRM · Product engineering",
    title: "S1mpleCRM",
    desc: "A multi-tenant CRM SaaS built with Next.js and Supabase. Organization onboarding, contacts, pipeline, tasks, role-aware data access and email workflows in the app code.",
    stats: [
      { value: "Next.js 15", label: "App router" },
      { value: "Supabase", label: "Auth & data" },
      { value: "RLS", label: "Tenancy" },
    ],
    linkLabel: "View source on GitHub →",
    href: "https://github.com/iamsharjeeel/s1mplecrm",
    caseStudyHref: "/work/s1mplecrm",
    visual: "product",
  },
  {
    num: "02 / 04",
    tag: "Product · SaaS",
    title: "Cadence",
    desc: "A premium multi-tenant timesheet and HR portal, built solo end to end. Role hierarchy, time entry, PDF payslips, leave management — dark UI with a warm gold accent.",
    stats: [
      { value: "7", label: "Build phases" },
      { value: "Next.js 14", label: "App router" },
      { value: "Supabase", label: "Backend" },
    ],
    linkLabel: "View live →",
    href: "https://cadence-eta-five.vercel.app",
    caseStudyHref: "/work/cadence",
    visual: "saas",
  },
  {
    num: "03 / 04",
    tag: "Growth · Case study",
    title: "NPI Youth Program",
    desc: "Full-funnel build for NPI Youth Program: Meta campaign, landing page, GHL pipeline, CAPI tracking. Interactive case study page with GSAP and a Three.js particle field.",
    stats: [
      { value: "486", label: "Leads" },
      { value: "214", label: "Tours booked" },
      { value: "42", label: "Members" },
    ],
    linkLabel: "View live case study →",
    href: "https://casestudies-gamma.vercel.app/xovera-npi",
    caseStudyHref: "/work/npi-youth-program",
    visual: "growth",
  },
  {
    num: "04 / 04",
    tag: "Landing page · Conversion",
    title: "NSEC Baseball",
    desc: "Single-purpose landing page for NSEC baseball & softball lessons. One CTA, one job: book a free evaluation. Pixel + CAPI wired straight into the GHL webhook.",
    stats: [
      { value: "1", label: "CTA, on purpose" },
      { value: "Vercel", label: "Deployed" },
      { value: "Tailwind", label: "Styled" },
    ],
    linkLabel: "View live →",
    href: "https://baseball-lessons-two.vercel.app",
    caseStudyHref: "/work/nsec-baseball",
    visual: "landing",
  },
];

export const projects: Project[] = [...featuredProjects.slice(0,2), ...systemProjects, ...featuredProjects.slice(2)].map((project, i, all) => ({...project, num: `${String(i+1).padStart(2,"0")} / ${String(all.length).padStart(2,"0")}`}));
