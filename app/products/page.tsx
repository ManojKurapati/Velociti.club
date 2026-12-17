import { products, productsPage } from "@/content/products";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { PillSwitcher } from "@/components/site/PillSwitcher";
import { Section, SectionHeader } from "@/components/site/Section";
import { RunLogPanel } from "@/components/site/RunLogPanel";
import { CTABand } from "@/components/site/CTABand";
import { Button } from "@/components/site/Button";
import { Wordmark } from "@/components/site/Logo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({ ...productsPage.meta, path: "/products" });

export default function ProductsPage() {
  const { hero, together, cta, illustrativeLabel } = productsPage;
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead}>
        <PillSwitcher className="mt-10" label="Products" items={products.map((p) => ({ label: `${p.name} · ${p.category}`, href: `#${p.id}` }))} />
      </PageHero>

      {products.map((p, i) => (
        <Section key={p.id} id={p.id} tone={i % 2 === 0 ? "white" : "light"} labelledBy={`${p.id}-title`}>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <p className="eyebrow">{p.category}</p>
              <p className="mt-6 text-[clamp(56px,8vw,112px)] leading-[0.9] text-ink">
                <Wordmark text={p.name} />
              </p>
              <h2 id={`${p.id}-title`} className="mt-8 text-[clamp(26px,3vw,38px)] font-semibold leading-[1.12] tracking-[-0.03em]">
                {p.tagline}
              </h2>
              <p className="t-lead mt-6">{p.lead}</p>
              <Button href={p.cta.href} className="mt-9" arrow track={`${p.cta.label} (products)`}>
                {p.cta.label}
              </Button>
            </div>
            <div className={cn("space-y-4 lg:sticky lg:top-28", i % 2 === 1 && "lg:order-1")}>
              <RunLogPanel {...p.panel} label={illustrativeLabel} />
              <div className="card p-6">
                <p className="t-mono text-cobalt">Ask {p.name}</p>
                <ul className="mt-4 space-y-2.5">
                  {p.examples.map((e) => (
                    <li key={e} className="text-[16px] leading-snug text-ink">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {p.pillars && (
            <div className="mt-16">
              <p className="eyebrow">{p.pillars.eyebrow}</p>
              <h3 className="mt-4 max-w-[760px] text-[clamp(24px,2.6vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em]">{p.pillars.title}</h3>
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {p.pillars.items.map((it) => (
                  <li key={it.name} className="card flex flex-col p-7">
                    <span className="text-[34px] font-semibold leading-none tracking-[-0.03em] text-cobalt">{it.name}</span>
                    <p className="mt-6 text-[15px] leading-relaxed">{it.problem}</p>
                    <p className="mt-4 border-t border-line pt-4 text-[16px] leading-relaxed text-ink">{it.fix}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mt-16 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {p.capabilities.map((c, n) => (
              <li key={c.title} className={cn("p-7 lg:p-8", i % 2 === 0 ? "bg-paper" : "bg-surface")}>
                <span className="t-mono text-cobalt">{String(n + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.015em]">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{c.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="t-mono text-body">Connects to</p>
            <ul className="flex flex-wrap gap-2">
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
              <h3 className="mt-4 max-w-[760px] text-[clamp(24px,2.6vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em]">{p.team.title}</h3>
              <p className="mt-4 max-w-[680px] text-[17px] leading-relaxed">{p.team.lead}</p>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {p.team.members.map((m, n) => (
                  <li key={m.name} className="card flex flex-col p-6">
                    <span className="t-mono text-cobalt">{["I", "II", "III", "IV", "V", "VI"][n]}</span>
                    <h4 className="mt-5 text-[20px] font-semibold tracking-[-0.02em]">{m.name}</h4>
                    <p className="mt-2 text-[14px] leading-snug text-ink">{m.role}</p>
                    <ul className="mt-4 space-y-2 border-t border-line pt-4">
                      {m.does.map((d) => (
                        <li key={d} className="text-[14px] leading-snug">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {p.trust && (
            <div className="night mt-16 rounded-[20px] bg-night p-8 text-night-body lg:p-12">
              <h3 className="text-[clamp(24px,2.6vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white">{p.trust.title}</h3>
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
