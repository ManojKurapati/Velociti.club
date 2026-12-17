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
