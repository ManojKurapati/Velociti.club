import Link from "next/link";
import type { CaseStudy } from "@/content/customers";
import { cn } from "@/lib/utils";
import { Arrow } from "./Button";
import { AnimatedValue } from "./StatBand";
import { StoryArt } from "@/components/art/StoryArt";
import { StoryPhoto } from "@/components/art/StoryPhoto";
import { IndustryArt } from "@/components/art/IndustryArt";

export function CaseCard({ c, className, showSystems = true }: { c: CaseStudy; className?: string; showSystems?: boolean }) {
  return (
    <Link
      href={`/customers/${c.slug}`}
      className={cn("card group flex h-full flex-col overflow-hidden p-7 transition-colors hover:border-ink/40 lg:p-8", className)}
    >
      {c.story && (
        <div className="-mx-7 -mt-7 mb-7 aspect-[21/9] overflow-hidden bg-[#0F1520] lg:-mx-8 lg:-mt-8 lg:mb-8">
          {c.story.photo ? (
            <StoryPhoto photo={c.story.photo} decorative sizes="(min-width:1024px) 400px, 100vw" className="transition-transform duration-500 group-hover:scale-[1.04]" />
          ) : c.story.art ? (
            <StoryArt name={c.story.art} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]" />
          ) : (
            <IndustryArt slug={c.industrySlug} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]" />
          )}
        </div>
      )}
      <div className="t-mono flex items-center justify-between gap-3 text-body">
        <span className="text-cobalt">{c.industry}</span>
        <span>{c.weeks ? `${c.weeks} wks` : c.products?.join(" + ")}</span>
      </div>
      <p className={cn(c.story ? "mt-7" : "mt-10", "text-cobalt", /\d/.test(c.headline.value) ? "t-stat" : "text-[clamp(34px,3.4vw,46px)] font-semibold leading-[1.05] tracking-[-0.035em]")}>
        <AnimatedValue value={c.headline.value} />
      </p>
      <p className="mt-2 text-[15px]">{c.headline.label}</p>
      <h3 className="mt-8 text-[20px] font-semibold leading-snug tracking-[-0.015em] text-ink">{c.title}</h3>
      {showSystems && (
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Systems connected">
          {c.systems.map((s) => (
            <li key={s} className="rounded-full border border-line px-2.5 py-1 text-[13px] leading-none">
              {s}
            </li>
          ))}
        </ul>
      )}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-medium text-cobalt">
        Read the case study <Arrow className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
