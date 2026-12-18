import { products, productsPage } from "@/content/products";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { PillSwitcher } from "@/components/site/PillSwitcher";
import { Section, SectionHeader } from "@/components/site/Section";
import { CTABand } from "@/components/site/CTABand";
import { Button } from "@/components/site/Button";
import { Wordmark } from "@/components/site/Logo";
import { AskDemo } from "@/components/products/AskDemo";
import { FabricWeave } from "@/components/products/FabricWeave";
import { PillarVisual } from "@/components/products/PillarVisual";
import { cn } from "@/lib/utils";
import { caseStudies } from "@/content/customers";
import { CaseCard } from "@/components/site/CaseCard";
import { TextLink } from "@/components/site/Button";

export const metadata = pageMetadata({ ...productsPage.meta, path: "/products" });

const h3 = "max-w-[760px] text-[clamp(24px,2.6vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em]";

export default function ProductsPage() {
  const { hero, together, stories, cta, illustrativeLabel } = productsPage;
  const productCases = caseStudies.filter((c) => c.products).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead}>
        <PillSwitcher className="mt-10" label="Products" items={products.map((p) => ({ label: `${p.name} · ${p.category}`, href: `#${p.id}` }))} />
      </PageHero>

      {products.map((p, i) => (
        <Section key={p.id} id={p.id} tone={i % 2 === 0 ? "white" : "light"} labelledBy={`${p.id}-title`}>
          {/* Intro: wordmark and one line on one side, the signature visual on the other */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <p className="eyebrow">{p.category}</p>
              <p className="mt-6 text-[clamp(56px,8vw,112px)] leading-[0.9] text-ink">
                <Wordmark text={p.name} />
              </p>
              <h2 id={`${p.id}-title`} className="mt-8 text-[clamp(26px,3vw,38px)] font-semibold leading-[1.12] tracking-[-0.03em]">
                {p.tagline}
              </h2>
              <p className="t-lead mt-5 max-w-[520px]">{p.lead}</p>
              <Button href={p.cta.href} className="mt-8" arrow track={`${p.cta.label} (products)`}>
                {p.cta.label}
              </Button>
            </div>
            <div className={cn(i % 2 === 1 && "lg:order-1")}>
              {p.visual === "weave" ? <FabricWeave className="w-full" /> : <AskDemo name={p.name} items={p.examples} label={illustrativeLabel} />}
            </div>
          </div>

          {/* Problem → fix, shown rather than told */}
          {p.pillars && (
            <div className="mt-20">
              <p className="eyebrow">{p.pillars.eyebrow}</p>
              <h3 className={cn(h3, "mt-4")}>{p.pillars.title}</h3>
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {p.pillars.items.map((it) => (
                  <li key={it.name} className="card flex flex-col p-3">
                    <PillarVisual kind={it.visual} />
                    <div className="px-4 pb-4 pt-5">
                      <p className="text-[30px] font-semibold leading-none tracking-[-0.03em] text-cobalt">{it.name}</p>
                      <p className="mt-3 text-[16px] leading-snug text-ink">{it.fix}</p>
                      <p className="mt-2 text-[14px] leading-snug">Today: {it.problem.charAt(0).toLowerCase() + it.problem.slice(1)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* The Ask demo sits lower for products that lead with another visual */}
          {p.visual !== "ask" && (
            <div className="mt-20 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <p className="eyebrow">Ask {p.name}</p>
                <h3 className={cn(h3, "mt-4")}>Answers that come with how your company does things.</h3>
              </div>
              <AskDemo name={p.name} items={p.examples} label={illustrativeLabel} />
            </div>
          )}

          {/* Capabilities: one line each, detail on demand */}
          <div className="mt-20">
            <p className="eyebrow">What it does</p>
            <ul className="mt-6 grid gap-x-10 border-t border-line md:grid-cols-2 lg:grid-cols-3">
              {p.capabilities.map((c) => (
                <li key={c.title} className="border-b border-line">
                  <details className="cap group">
                    <summary className="flex min-h-14 items-center justify-between gap-4 py-3 text-[17px] font-semibold tracking-[-0.01em] text-ink">
                      {c.title}
                      <svg aria-hidden="true" viewBox="0 0 14 14" width="14" height="14" className="cap-plus shrink-0 text-cobalt" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M7 2v10M2 7h10" strokeLinecap="round" />
                      </svg>
                    </summary>
                    <p className="pb-4 pr-8 text-[15px] leading-relaxed">{c.body}</p>
                  </details>
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex flex-wrap items-center gap-2" aria-label={`${p.name} connects to`}>
              <li className="t-mono mr-2 text-body">Connects to</li>
              {p.connects.map((c) => (
                <li key={c} className={cn("rounded-full border border-line px-3 py-1.5 text-[14px] leading-none text-ink", i % 2 === 0 ? "bg-paper" : "bg-surface")}>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {p.team && (
            <div className="mt-20">
              <p className="eyebrow">{p.team.eyebrow}</p>
              <h3 className={cn(h3, "mt-4")}>{p.team.title}</h3>
              <p className="mt-3 max-w-[620px] text-[17px] leading-relaxed">{p.team.lead}</p>
              <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {p.team.members.map((m, n) => (
                  <li key={m.name} className="card relative p-5">
                    <span className="t-mono text-cobalt">{["I", "II", "III", "IV", "V", "VI"][n]}</span>
                    <h4 className="mt-4 text-[20px] font-semibold tracking-[-0.02em]">{m.name}</h4>
                    <p className="mt-1.5 text-[14px] leading-snug">{m.role}</p>
                    <details className="cap mt-3 border-t border-line pt-1">
                      <summary className="flex min-h-10 items-center justify-between text-[13px] font-medium text-ink">
                        What they do
                        <svg aria-hidden="true" viewBox="0 0 14 14" width="12" height="12" className="cap-plus text-cobalt" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M7 2v10M2 7h10" strokeLinecap="round" />
                        </svg>
                      </summary>
                      <ul className="space-y-1.5 pb-1">
                        {m.does.map((d) => (
                          <li key={d} className="text-[13.5px] leading-snug">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </details>
                    {n < p.team!.members.length - 1 && (
                      <span aria-hidden="true" className="absolute -right-[11px] top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-[11px] text-cobalt lg:flex">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {p.trust && (
            <div className="night mt-16 rounded-[20px] bg-night p-8 text-night-body lg:p-12">
              <h3 className={cn(h3, "text-white")}>{p.trust.title}</h3>
              <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {p.trust.items.map((t) => (
                  <li key={t.title}>
                    <h4 className="text-[17px] font-semibold text-white">{t.title}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed">{t.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      ))}

      <Section tone="white" labelledBy="stories-title">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow={stories.eyebrow} title={stories.title} id="stories-title" />
          <TextLink href={stories.link.href} className="shrink-0">
            {stories.link.label}
          </TextLink>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {productCases.map((c) => (
            <li key={c.slug}>
              <CaseCard c={c} showSystems={false} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="night" labelledBy="together-title">
        <SectionHeader eyebrow={together.eyebrow} title={together.title} lead={together.body} id="together-title" className="mb-12" />
        <ul className="grid gap-px overflow-hidden rounded-[20px] border border-night-line bg-night-line md:grid-cols-3">
          {together.points.map((pt, n) => (
            <li key={pt.title} className="bg-night p-7 lg:p-8">
              <span className="t-mono text-cobalt-on-night">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-[19px] font-semibold">{pt.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{pt.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand title={cta.title} button={cta.button} />
    </>
  );
}
