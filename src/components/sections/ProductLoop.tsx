"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Loop } from "@/content/types";
import { cx } from "@/components/ui";

const noSubscribe = () => () => {};
const phoneQuery = "(max-width: 639px)";
const isPhone = () => matchMedia(phoneQuery).matches;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A silent product loop rendered with Remotion from real screenshots. Phones get the portrait
 * cut. It plays only while on screen, never autoplays with reduced motion, and always has a
 * visible pause/play control. The steps it shows are listed as text for screen readers.
 */
export function ProductLoop({ loop, priority = false, className }: { loop: Loop; priority?: boolean; className?: string }) {
  const phone = useSyncExternalStore(noSubscribe, isPhone, () => false);
  const reduced = useSyncExternalStore(noSubscribe, reducedMotion, () => true);
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const id = loop.id + (phone ? "-m" : "");

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced || userPaused) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, userPaused, id]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <figure className={cx("relative m-0", className)}>
      <video
        key={id}
        ref={ref}
        className="block h-auto w-full rounded-2xl bg-ink"
        src={`/loops/${id}.mp4`}
        poster={`/loops/${id}.jpg`}
        width={phone ? 720 : 1280}
        height={phone ? 900 : 800}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "none"}
        aria-label={loop.title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the product loop" : "Play the product loop"}
        className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border border-paper/25 bg-ink/80 text-paper backdrop-blur hover:border-teal"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-current">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}
        </svg>
      </button>
      <figcaption className="sr-only">
        {loop.title}. Steps shown: {loop.steps.join("; ")}.
      </figcaption>
    </figure>
  );
}
