import { cn } from "@/lib/utils";

/** Graded case-study photo (AVIF/WebP). No file-system access, so it also works in client components. */
export function StoryPhoto({
  photo,
  className,
  sizes = "100vw",
  priority,
  decorative,
}: {
  photo: { base: string; widths: number[]; alt: string };
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Card thumbnails sit inside a link that already names the story. */
  decorative?: boolean;
}) {
  const srcset = (ext: string) => photo.widths.map((w) => `${photo.base}-${w}.${ext} ${w}w`).join(", ");
  const largest = photo.widths[photo.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcset("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset("webp")} sizes={sizes} />
      <img
        src={`${photo.base}-${largest}.webp`}
        alt={decorative ? "" : photo.alt}
        className={cn("h-full w-full object-cover", className)}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
