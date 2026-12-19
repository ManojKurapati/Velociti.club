import Link from "next/link";
import type { CaseStudy } from "@/content/customers";
import { StoryArt } from "@/components/art/StoryArt";
import { StoryPhoto } from "@/components/art/StoryPhoto";
import { IndustryImage } from "@/components/art/IndustryImage";
import { getIndustry } from "@/content/industries";
import { copy, hasCopy } from "./Copy";
import { FabricWeave } from "@/components/products/FabricWeave";
import { PillarVisual } from "@/components/products/PillarVisual";
import { Breadcrumbs } from "./Breadcrumbs";
import { CaseCard } from "./CaseCard";
import { CTABand } from "./CTABand";
import { Wordmark } from "./Logo";
import { Section } from "./Section";
import { StatBand, toStat } from "./StatBand";
import { Arrow } from "./Button";

const Tick = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Cross = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
  </svg>
);

/** Visual layout for Fabrik + FiBr case studies: pictures first, a few words each. */
export function StoryPage({ c, related }: { c: CaseStudy; related: CaseStudy[] }) {
  const s = c.story!;
  const path = `/customers/${c.slug}`;
  const ind = getIndustry(c.industrySlug);
  const isProduct = !!(s.fabrik && s.fibr);
  return (
    <>
      {/* Dark hero with the story photo or illustration */}
      <section className="night bg-night pb-28 pt-12 text-night-body lg:pb-36 lg:pt-16">
        <div className="container-site">
          <Breadcrumbs tone="night" items={[{ name: "Home", path: "/" }, { name: "Customers", path: "/customers" }, { name: c.industry, path }]} />
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-2">{c.industry}</span>
            {!c.products && c.weeks && <span className="t-mono rounded-full border border-night-line px-3 py-1.5 text-night-body">{c.weeks} weeks to production</span>}
            {c.products?.map((p) => (
              <Link key={p} href={`/products#${p.toLowerCase()}`} className="rounded-full border border-night-line px-3 py-1.5 text-[13px] font-semibold leading-none text-white hover:border-white">
                <Wordmark text={p} className="tracking-[-0.02em]" />
              </Link>
            ))}
          </div>
          <h1 className="mt-6 max-w-[980px] text-[clamp(40px,6vw,88px)] font-semibold leading-[1] tracking-[-0.04em] text-white">{c.title}</h1>
          {hasCopy(c.client) && <p className="mt-6 max-w-[620px] text-[18px] leading-relaxed">{copy(c.client)}{c.weeks ? ` · ${c.weeks} weeks from kickoff to production` : "."}</p>}
          <div className="relative mt-12 h-[220px] overflow-hidden rounded-[24px] border border-night-line sm:h-auto sm:aspect-[21/9]">
            {s.photo ? (
              <StoryPhoto photo={s.photo} priority sizes="(min-width:1248px) 1200px, 100vw" />
            ) : s.art ? (
              <StoryArt name={s.art} chips={s.chips} className="h-full w-full" />
            ) : (
              <>
                <IndustryImage slug={c.industrySlug} variant="alt" alt={ind?.imageAlt ?? c.industry} chips={s.chips} priority sizes="(min-width:1248px) 1200px, 100vw" />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0B0D12]/25" />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Headline outcomes, lifted over the hero edge */}
      <div className="container-site relative z-10 -mt-16 lg:-mt-20">
        <StatBand stats={c.stats.map((st) => toStat(st.value, st.label))} />
      </div>

      {/* Before → now */}
      <Section labelledBy="change-title">
        <h2 id="change-title" className="sr-only">
          What changed
        </h2>
        <div className="seq change grid gap-4 lg:grid-cols-[1fr_auto_1.15fr] lg:items-stretch">
          <div className="change-before card p-8 lg:p-10">
            <p className="t-mono text-body">Before</p>
            <ul className="mt-6 space-y-5">
              {s.before.map((b) => (
                <li key={b} className="flex gap-3.5 text-[19px] leading-snug text-body">
                  <Cross className="mt-1.5 shrink-0 text-[#B4523F]" />
                  <span className="change-strike">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div aria-hidden="true" className="flex items-center justify-center">
            <span className="change-arrow inline-flex h-12 w-12 rotate-90 items-center justify-center rounded-full bg-ink text-white lg:rotate-0">
              <Arrow />
            </span>
          </div>
          <div className="change-now rounded-[20px] bg-cobalt p-8 text-white lg:p-10">
            <p className="t-mono text-white">Now</p>
            <ul className="mt-6 space-y-5">
              {s.now.map((n) => (
                <li key={n} className="flex gap-3.5 text-[21px] font-medium leading-snug tracking-[-0.01em]">
                  <Tick className="mt-1.5 shrink-0" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Flow: their systems → Fabrik + FiBr → the result */}
      <Section tone="white" labelledBy="flow-title">
        <p className="eyebrow">How it fits together</p>
        <h2 id="flow-title" className="t-h2 mt-4 max-w-[760px]">
          {isProduct ? "Their systems, untouched. One fabric on top." : "Their systems, untouched. Agents on top."}
        </h2>
        <div className="mt-12 grid items-center gap-4 lg:grid-cols-[1fr_72px_1.1fr_72px_1fr]">
          <ul className="flex flex-wrap gap-2 lg:flex-col" aria-label="Systems connected">
            {c.systems.map((sys) => (
              <li key={sys} className="rounded-[12px] border border-line bg-paper px-4 py-3 text-[15px] font-medium text-ink">
                {sys}
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="flow-line" />
          <div className="night rounded-[20px] bg-night p-7 text-center text-night-body">
            <p className="t-mono text-cobalt-on-night">{isProduct ? "Read-only · human approves" : "Human approves what matters"}</p>
            {isProduct ? (
              <>
                <p className="mt-5 flex items-center justify-center gap-x-3 whitespace-nowrap text-[clamp(28px,2.9vw,40px)] leading-none text-white">
                  <Wordmark text="Fabrik" />
                  <span className="text-[0.5em] text-night-body">+</span>
                  <Wordmark text="FiBr" />
                </p>
                <p className="mt-5 text-[14px]">Operations fabric · Financial brain</p>
              </>
            ) : (
              <>
                <p className="mt-5 text-[clamp(28px,2.9vw,40px)] leading-none text-white">
                  <Wordmark text="Velociti agents" />
                </p>
                <p className="mt-5 text-[14px]">Guardrails · Approvals · Audit logs</p>
              </>
            )}
          </div>
          <span aria-hidden="true" className="flow-line" />
          <div className="rounded-[20px] border-2 border-cobalt p-7 text-center">
            <p className="t-mono text-cobalt">What comes out</p>
            <p className="mt-4 text-[26px] font-semibold leading-tight tracking-[-0.025em] text-ink">{s.result}</p>
          </div>
        </div>
      </Section>

      {/* What was put in place: the two products, or the agents that were built */}
      {isProduct ? (
      <Section labelledBy="products-title">
        <h2 id="products-title" className="sr-only">
          How they use Fabrik and FiBr
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {(
            [
              { name: "Fabrik", role: "Runs the operations", items: s.fabrik!, visual: <FabricWeave className="w-full" /> },
              { name: "FiBr", role: "Runs the numbers", items: s.fibr!, visual: <PillarVisual kind="clean" /> },
            ] as const
          ).map((p) => (
            <article key={p.name} className="card flex flex-col p-3">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[14px] bg-[#0F1520] sm:aspect-[16/10] [&>*]:h-full [&>*]:w-full [&>*]:rounded-none [&>div]:aspect-auto">{p.visual}</div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-7">
                <p className="t-mono text-cobalt">{p.role}</p>
                <p className="mt-3 text-[44px] leading-none text-ink">
                  <Wordmark text={p.name} />
                </p>
                <ul className="mt-6 space-y-3">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[17px] leading-snug text-ink">
                      <Tick className="mt-1 shrink-0 text-cobalt" />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link href={`/products#${p.name.toLowerCase()}`} className="group mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-medium text-cobalt">
                  More about {p.name} <Arrow className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
      ) : (
        <Section labelledBy="built-title">
          <p className="eyebrow">What we built</p>
          <h2 id="built-title" className="t-h2 mt-4">
            Agents that do the work. People who approve it.
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {s.built?.map((b, i) => (
              <li key={b.title} className="card flex flex-col p-8">
                <span className="t-stat text-[56px] text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-[24px] font-semibold leading-tight tracking-[-0.02em]">{b.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed">{b.line}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* Go-live stepper */}
      <Section tone="night" labelledBy="steps-title">
        <p className="eyebrow">Going live</p>
        <h2 id="steps-title" className="t-h2 mt-4">
          {c.weeks ? `From kickoff to production in ${c.weeks} weeks.` : "From first connection to live."}
        </h2>
        <ol className={`stepper mt-14 grid gap-10 md:gap-6 ${s.steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
          {s.steps.map((st, i) => (
            <li key={st.title} className="relative">
              <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-cobalt-on-night bg-night text-[15px] font-semibold text-white">{i + 1}</span>
              {st.when && <p className="t-mono mt-6 text-cobalt-on-night">{st.when}</p>}
              <h3 className={`${st.when ? "mt-2" : "mt-6"} text-[24px] font-semibold tracking-[-0.02em]`}>{st.title}</h3>
              <p className="mt-2 max-w-[240px] text-[15px] leading-relaxed">{st.line}</p>
            </li>
          ))}
        </ol>
      </Section>

      {c.quote && hasCopy(c.quote.text) && (
        <Section labelledBy="quote-title">
          <h2 id="quote-title" className="sr-only">
            In their words
          </h2>
          <figure className="mx-auto max-w-[900px] text-center">
            <span aria-hidden="true" className="block text-[80px] font-semibold leading-none text-cobalt">“</span>
            <blockquote className="mt-2 text-[clamp(26px,3.2vw,40px)] font-medium leading-[1.25] tracking-[-0.02em] text-ink">{copy(c.quote.text)}</blockquote>
            <figcaption className="mt-8 text-[15px]">
              <span className="font-semibold text-ink">{c.quote.name}</span> · {c.quote.role}
            </figcaption>
          </figure>
        </Section>
      )}

      <Section tone="white" labelledBy="related">
        <h2 id="related" className="t-h2 mb-10">
          More stories
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <CaseCard c={r} showSystems={false} />
            </li>
          ))}
        </ul>
      </Section>

      {isProduct ? <CTABand title="See Fabrik and FiBr on your own workflows." button={{ label: "Book a product demo", href: "/contact" }} /> : <CTABand />}
    </>
  );
}
