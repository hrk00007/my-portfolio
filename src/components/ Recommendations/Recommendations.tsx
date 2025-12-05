import React, { useEffect, useRef } from "react";
import styles from "./Recommendations.module.css";
import RecommendationCard from "../RecommendationCard/RecommendationCard";

const demo = [
  { name: "Laxmi Dawane", text: "Laxmi I worked in the same team for a project for 6 months. He is a fast learner and a real team player.", avatar: "/images/avatars/pulak.png" },
  { name: "Atharva Sabde", text: "Atharva worked with me as an intern for 2 months. He picked up domain quickly and delivered features on schedule.", avatar: "/images/avatars/puneeth.png" },
  { name: "Krushna Thute", text: "Krushna worked on analytics and delivered production-ready dashboards.", avatar: "/images/avatars/krushna.png" },
  { name: "Hemant Shrivastava", text: "Hemant is a quick learner and a helpful teammate.", avatar: "/images/avatars/hemant.png" },
  { name: "Pulak Kundu", text: "Pulak worked with Harsh and praised his reliability and speed.", avatar: "/images/avatars/pulak.png" },
];

export default function Recommendations() {
  const scrollRef = useRef<HTMLDivElement | null>(null);       // the horizontal scroller
  const trackRef = useRef<HTMLDivElement | null>(null);        // progress track (visual)
  const thumbRef = useRef<HTMLDivElement | null>(null);        // progress thumb (draggable)

  // Recalculate thumb size/position from scroll state
  const updateThumb = () => {
    const scrollEl = scrollRef.current;
    const trackEl = trackRef.current;
    const thumbEl = thumbRef.current;
    if (!scrollEl || !trackEl || !thumbEl) {
      // for debugging only
      // console.warn("Recommendations: one of refs is null", { scrollEl, trackEl, thumbEl });
      return;
    }

    const visibleW = scrollEl.clientWidth;
    const totalW = scrollEl.scrollWidth;
    const trackW = trackEl.clientWidth;

    if (totalW <= visibleW) {
      // nothing to scroll
      thumbEl.style.width = `${trackW}px`;
      thumbEl.style.transform = `translateX(0px)`;
      return;
    }

    // thumb width is ratio of visible area to total content
    const thumbWpx = Math.max(24, (visibleW / totalW) * trackW); // min 24px
    thumbEl.style.width = `${thumbWpx}px`;

    // compute left px for current scrollLeft
    const maxScroll = totalW - visibleW;
    const maxThumbLeft = trackW - thumbWpx;
    const leftPx = (scrollEl.scrollLeft / maxScroll) * maxThumbLeft;
    thumbEl.style.transform = `translateX(${leftPx}px)`;
  };

  // attach scroll and resize observers
  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) {
      console.warn("Recommendations: scrollRef is not attached.");
      return;
    }

    const onScroll = () => updateThumb();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });

    // ResizeObserver will recalc when sizes change (images load, window resize)
    const ro = new ResizeObserver(() => updateThumb());
    ro.observe(scrollEl);
    if (trackRef.current) ro.observe(trackRef.current);
    ro.observe(document.documentElement);

    // initial compute
    setTimeout(updateThumb, 0);

    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  // thumb drag logic (pointer events)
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
      let nextLeft = Math.max(0, Math.min(startLeft + dx, maxLeft));
      // set thumb transform
      thumbEl.style.transform = `translateX(${nextLeft}px)`;
      // map to scrollLeft
      const scrollable = scrollEl.scrollWidth - scrollEl.clientWidth;
      const ratio = maxLeft === 0 ? 0 : nextLeft / maxLeft;
      scrollEl.scrollLeft = ratio * scrollable;
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      try { thumbEl.releasePointerCapture?.((e as any).pointerId); } catch {}
      document.body.style.userSelect = "";
    };

    thumbEl.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerup", onPointerUp);

    // click on track to jump
    const onTrackClick = (ev: MouseEvent) => {
      // don't treat clicks that started on the thumb itself
      if ((ev.target as Node) === thumbEl) return;
      const rect = trackEl.getBoundingClientRect();
      const clickX = ev.clientX - rect.left;
      const thumbW = thumbEl.clientWidth;
      const maxLeft = Math.max(0, trackEl.clientWidth - thumbW);
      const targetLeft = Math.max(0, Math.min(clickX - thumbW / 2, maxLeft));
      const ratio = maxLeft === 0 ? 0 : targetLeft / maxLeft;
      const scrollable = scrollEl.scrollWidth - scrollEl.clientWidth;
      scrollEl.scrollTo({ left: ratio * scrollable, behavior: "smooth" });
    };

    trackEl.addEventListener("click", onTrackClick);

    return () => {
      thumbEl.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);
      trackEl.removeEventListener("click", onTrackClick);
    };
  }, []);

  return (
    <section style={{ marginTop: 18 }}>
      <h3 style={{ fontSize: 20, marginBottom: 12, fontWeight: 800 }}>Recommendations</h3>

      <div
        ref={scrollRef}
        className={styles.scrollArea}
        role="list"
        aria-label="Recommendations"
      >
        {demo.map((r, i) => (
          <div key={i} className={styles.slide} role="listitem">
            <RecommendationCard {...r} />
          </div>
        ))}
      </div>

      <div className={styles.progressWrap}>
        <div className={styles.progressTrack} ref={trackRef}>
          <div className={styles.progressThumb} ref={thumbRef} />
        </div>
      </div>
    </section>
  );
}
