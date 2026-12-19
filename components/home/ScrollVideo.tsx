"use client";

import { useEffect, useRef, useState } from "react";

const POSTER = "/video/velociti-poster.webp";

/**
 * The Home film as a full-width background band: it plays muted on a loop while on screen,
 * with no player, controls or sound. Reduced motion shows the still poster instead.
 */
export function ScrollVideo({ title }: { title: string }) {
  const bandRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Attach the video only once the band is near the viewport.
  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play while any real part of the band is visible; pause when it leaves.
  useEffect(() => {
    const el = bandRef.current;
    const video = videoRef.current;
    if (!el || !video || !near || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.2) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: [0, 0.2] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, reduce]);

  return (
    <section aria-label={title} data-no-reveal className="bg-night">
      <div ref={bandRef} className="relative mx-auto aspect-video max-h-[92vh] w-full max-w-[1920px] overflow-hidden">
        {near && !reduce ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            poster={POSTER}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            disablePictureInPicture
          >
            <source src="/video/velociti-480.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/video/velociti-1080.mp4" type="video/mp4" media="(min-width: 1280px)" />
            <source src="/video/velociti-720.mp4" type="video/mp4" />
          </video>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
        )}
      </div>
    </section>
  );
}
