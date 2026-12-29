const stack = [
  {
    label: "Frontend",
    tools: "Next.js, TypeScript, Tailwind, Framer Motion, GSAP, React",
  },
  {
    label: "Backend",
    tools: "Supabase, Postgres, Vercel, Node.js",
  },
  {
    label: "CRM & Growth",
    tools: "GoHighLevel, ActiveCampaign, ClickFunnels, Meta Ads, SEO, content",
  },
  {
    label: "AI / Tooling",
    tools: "LLM workflows, AI agents, Claude, OpenAI, Gemini, local Ollama",
  },
  {
    label: "Automation",
    tools: "n8n, Make, Zapier, GoHighLevel workflows, REST APIs, webhooks",
  },
];

export default function Stack() {
  return (
    <section id="stack" className="px-5 sm:px-8 lg:px-14 py-28 border-t border-line">
      <div className="flex justify-between items-baseline mb-12 gap-4 flex-wrap">
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] tracking-[-0.02em] uppercase">
          The stack
        </h2>
        <span className="font-mono text-xs text-text-faint">
          What&apos;s actually under the hood
        </span>
      </div>
      <div className="border-t border-line">
        {stack.map((s) => (
          <div key={s.label} className="stack-card">
            <div className="font-mono text-[11px] text-text-faint uppercase tracking-wider mb-2.5">
              {s.label}
            </div>
            <div className="text-[15px] leading-relaxed font-medium">
              {s.tools}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
