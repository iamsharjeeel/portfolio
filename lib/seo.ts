import type { Metadata } from "next";

export const SITE_URL = "https://sharjeel.cc";
export const SITE_NAME = "Sharjeel Kanwal";
export const SITE_TITLE =
  "Sharjeel Kanwal — CRM, AI & Automation Specialist";
export const SITE_DESCRIPTION =
  "CRM, AI and automation specialist. GoHighLevel, n8n, Make, Zapier, API integrations, web development, technical SEO and content systems.";
export const SITE_EMAIL = "hello@sharjeel.cc";
export const SITE_JOB_TITLE = "CRM, AI and Automation Specialist";

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/iamsharjeeel/",
  github: "https://github.com/iamsharjeeel",
} as const;

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  absoluteTitle?: string;
  index: boolean;
};

export const pages = {
  home: {
    path: "/",
    title: SITE_NAME,
    absoluteTitle: SITE_TITLE,
    description: SITE_DESCRIPTION,
    index: true,
  },
  about: {
    path: "/about",
    title: "About",
    description:
      "Career and technical experience of Sharjeel Kanwal in CRM, AI, automation, integrations, web development, SEO and content.",
    index: true,
  },
  work: {
    path: "/work",
    title: "Selected work",
    description:
      "Selected CRM, automation, SaaS, local AI operations, acquisition, SEO publishing and conversion projects.",
    index: true,
  },
  s1mplecrm: {
    path: "/work/s1mplecrm",
    title: "S1mpleCRM",
    description:
      "Multi-tenant CRM SaaS source case study: Next.js 15, Supabase authentication, RLS, contacts, pipeline and operational workflows.",
    index: true,
  },
  agentOps: {path: "/work/local-ai-operations", title:"Local AI Operations", description:"Local-first Ollama and n8n operations, resource-aware model lanes, separate queues, validation, and a private mobile command centre.", index:true},
  acquisition: {path:"/work/acquisition-engine", title:"Acquisition Engine", description:"Permission-aware lead discovery, evidence-backed scoring, HighLevel review routing, Gmail draft-first handoffs and audit controls.", index:true},
  seoDelivery: {path:"/work/guarded-seo-delivery", title:"Guarded SEO Delivery", description:"GitHub-backed technical SEO and guarded publishing, Cloudflare migration with 174 canonical routes preserved, validation and rollback.", index:true},
  cadence: {
    path: "/work/cadence",
    title: "Cadence",
    description:
      "Cadence is a multi-tenant timesheet and HR portal built solo on Next.js 14 and Supabase — role hierarchy, time entry, PDF payslips, and leave management.",
    index: true,
  },
  npi: {
    path: "/work/npi-youth-program",
    title: "NPI Youth Program",
    description:
      "Full-funnel build for NPI Youth Program: Meta campaign, landing page, GoHighLevel pipeline, and CAPI tracking. 486 leads, 214 tours booked, 42 members.",
    index: true,
  },
  nsec: {
    path: "/work/nsec-baseball",
    title: "NSEC Baseball",
    description:
      "Single-purpose landing page for NSEC baseball and softball lessons. One CTA to book a free evaluation, with Meta Pixel and CAPI wired into a GoHighLevel webhook.",
    index: true,
  },
  fullStack: {
    path: "/services/full-stack-product",
    title: "Full-stack product engineering",
    description:
      "Product engineering with Next.js, TypeScript and Supabase, including S1mpleCRM, Cadence and SimpleOps.",
    index: true,
  },
  growth: {
    path: "/services/growth-paid-acquisition",
    title: "Growth and paid acquisition",
    description:
      "Paid acquisition and conversion pages: Meta ads, CAPI, GoHighLevel pipelines, and landing pages for NPI Youth Program, NSEC Baseball, and Smart Lawn Care.",
    index: true,
  },
  systems: {
    path: "/services/systems-automation",
    title: "CRM, AI and automation",
    description:
      "CRM, LLM workflows and business automation using GoHighLevel, n8n, Make, Zapier, APIs and webhooks.",
    index: true,
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description:
      "Contact Sharjeel Kanwal for remote roles, contracts or freelance CRM, AI, automation and web projects.",
    index: true,
  },
  book: {
    path: "/book",
    title: "Book a call",
    description:
      "Request a time with Sharjeel to discuss a remote role, implementation contract or systems project.",
    index: true,
  },
} as const satisfies Record<string, SeoPage>;

export type PageKey = keyof typeof pages;

export const indexablePages: SeoPage[] = Object.values(pages).filter(
  (page) => page.index
);

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path}`;
}

export function displayTitle(page: SeoPage): string {
  return page.absoluteTitle ?? `${page.title} · ${SITE_NAME}`;
}

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
} as const;

export function buildMetadata(page: SeoPage): Metadata {
  const url = absoluteUrl(page.path);
  const title = displayTitle(page);
  return {
    title: page.absoluteTitle
      ? { absolute: page.absoluteTitle }
      : page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: page.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [OG_IMAGE.url],
    },
    robots: page.index
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
