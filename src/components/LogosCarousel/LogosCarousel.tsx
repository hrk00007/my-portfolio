import React, { useEffect, useRef } from "react";
import styles from "./LogosCarousel.module.css";

export interface LogoItem {
  id?: string | number;
  name: string;
  logo: string; // path like "/images/logos/apple.png"
  href?: string; // url to open on click
}

interface LogosCarouselProps {
  title?: string;
  items: LogoItem[];
}

/**
 * LogosCarousel
 * - horizontal scroller of logo tiles
 * - thumbs and track synced with scroll
 * - click logo to open href in new tab (if provided)
 */
export default function LogosCarousel({ title, items }: LogosCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  // compute and update thumb
  const updateThumb = () => {
    const scrollEl = scrollRef.current;
    const trackEl = trackRef.current;
    const thumbEl = thumbRef.current;
    if (!scrollEl || !trackEl || !thumbEl) return;

    const visible = scrollEl.clientWidth;
    const total = scrollEl.scrollWidth;
    const trackW = trackEl.clientWidth;

    if (total <= visible) {
      thumbEl.style.width = `${trackW}px`;
      thumbEl.style.transform = `translateX(0px)`;
      return;
    }

    const thumbWpx = Math.max(28, (visible / total) * trackW);
    thumbEl.style.width = `${thumbWpx}px`;

    const maxScroll = total - visible;
    const maxThumbLeft = Math.max(0, trackW - thumbWpx);
    const leftPx = (scrollEl.scrollLeft / maxScroll) * maxThumbLeft;
    thumbEl.style.transform = `translateX(${leftPx}px)`;
  };

  // attach scroll and resize observers
  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    const onScroll = () => updateThumb();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(() => updateThumb());
    ro.observe(scrollEl);
    if (trackRef.current) ro.observe(trackRef.current);
    ro.observe(document.documentElement);

    // initial compute (images might load later)
    setTimeout(updateThumb, 60);

    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  // thumb drag and track click
  useEffect(() => {
    const trackEl = trackRef.current;
    const thumbEl = thumbRef.current;
    const scrollEl = scrollRef.current;
    if (!trackEl || !thumbEl || !scrollEl) return;

    let dragging = false;
    let startX = 0;
    let startLeft = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      const transform = getComputedStyle(thumbEl).transform;
      startLeft = transform === "none" ? 0 : parseFloat(transform.split(",")[4]);
      thumbEl.setPointerCapture?.((e as any).pointerId);
      document.body.style.userSelect = "none";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const trackW = trackEl.clientWidth;
      const thumbW = thumbEl.clientWidth;
      const maxLeft = Math.max(0, trackW - thumbW);
      const nextLeft = Math.max(0, Math.min(startLeft + dx, maxLeft));
      thumbEl.style.transform = `translateX(${nextLeft}px)`;
      const ratio = maxLeft === 0 ? 0 : nextLeft / maxLeft;
      const maxScroll = scrollEl.scrollWidth - scrollEl.clientWidth;
      scrollEl.scrollLeft = ratio * maxScroll;
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      try { thumbEl.releasePointerCapture?.((e as any).pointerId); } catch {}
      document.body.style.userSelect = "";
    };

    const onTrackClick = (ev: MouseEvent) => {
      if ((ev.target as Node) === thumbEl) return;
      const rect = trackEl.getBoundingClientRect();
      const clickX = ev.clientX - rect.left;
      const thumbW = thumbEl.clientWidth;
      const maxLeft = Math.max(0, trackEl.clientWidth - thumbW);
      const targetLeft = Math.max(0, Math.min(clickX - thumbW / 2, maxLeft));
      const ratio = maxLeft === 0 ? 0 : targetLeft / maxLeft;
      const maxScroll = Math.max(0, scrollEl.scrollWidth - scrollEl.clientWidth);
      scrollEl.scrollTo({ left: ratio * maxScroll, behavior: "smooth" });
    };

    thumbEl.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerup", onPointerUp);
    trackEl.addEventListener("click", onTrackClick);

    return () => {
      thumbEl.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);
      trackEl.removeEventListener("click", onTrackClick);
    };
  }, []);

  return (
    <section aria-label={title ?? "Logos carousel"}>
      {title && <h3 className={styles.title}>{title}</h3>}

      <div
        ref={scrollRef}
        className={styles.scrollArea}
        role="list"
        aria-label={title ?? "Logos"}
      >
        {items.map((it) => (
          <div key={it.id ?? it.name} className={styles.slide} role="listitem">
            <button
              className={styles.logoBtn}
              onClick={() => {
                if (!it.href) return;
                window.open(it.href, "_blank", "noopener,noreferrer");
              }}
              aria-label={it.name + (it.href ? " — open company page" : "")}
              title={it.name}
            >
              <img src={it.logo} alt={it.name} className={styles.logoImg} />
            </button>
          </div>
        ))}
      </div>

      <div className={styles.progressWrap}>
        <div ref={trackRef} className={styles.progressTrack} data-progress-track>
          <div ref={thumbRef} className={styles.progressThumb} data-progress-thumb />
        </div>
      </div>
    </section>
  );
}
