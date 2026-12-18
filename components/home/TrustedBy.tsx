import fs from "node:fs";
import path from "node:path";
import { home } from "@/content/home";

const LOGO_DIR = path.join(process.cwd(), "public", "logos");

/** "L&M Energy" → "l-m-energy" */
function logoSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Finds public/logos/logo-<client>.svg (or .png) at build time. */
function logoSrc(name: string) {
  for (const ext of ["svg", "png"]) {
    const file = `logo-${logoSlug(name)}.${ext}`;
    if (fs.existsSync(path.join(LOGO_DIR, file))) return `/logos/${file}`;
  }
  return null;
}

/** Shows each client's logo when its file exists in public/logos, and the name as text until then. */
export function TrustedBy() {
  const { trustedBy } = home;
  const logos = trustedBy.logos.filter((l) => l.approved);
  if (!logos.length) return null;
  return (
    <section aria-labelledby="trusted-title" className="border-y border-line py-12 lg:py-16">
      <div className="container-site">
        <h2 id="trusted-title" className="text-center text-[15px] font-normal tracking-normal text-body">
          {trustedBy.line}
        </h2>
        <ul className="mt-8 grid grid-cols-2 items-center gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((l) => {
            const src = logoSrc(l.name);
            return (
              <li
                key={l.name}
                className="flex items-center justify-center text-center text-[19px] font-semibold tracking-[-0.03em] text-[#6b6e76] transition-colors hover:text-ink"
              >
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt={l.name}
                    loading="lazy"
                    className="h-9 w-auto max-w-[150px] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                ) : (
                  l.name
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
