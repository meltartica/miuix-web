import React, { useEffect, useLayoutEffect, useRef } from "react";

export interface HorizontalPagerProps {
  pageIndex: number;
  onPageChange: (index: number) => void;
  userScrollEnabled?: boolean;
  crossAxis?: boolean;
  overscrollEffect?: boolean;
  pages: React.ReactNode[];
  className?: string;
}

function canAncestorScrollHorizontally(target: EventTarget | null, dx: number): boolean {
  if (!(target instanceof Element)) return false;
  let el: Element | null = target;
  while (el) {
    if (el instanceof HTMLElement) {
      const style = window.getComputedStyle(el);
      const overflowX = style.overflowX;
      if (
        (overflowX === "auto" || overflowX === "scroll") &&
        el.scrollWidth > el.clientWidth + 1
      ) {
        if (dx > 0 && el.scrollLeft > 1) return true;
        if (dx < 0 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1) return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

export function HorizontalPager({
  pageIndex,
  onPageChange,
  userScrollEnabled = true,
  crossAxis = true,
  overscrollEffect = false,
  pages,
  className,
}: HorizontalPagerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef(false);

  const stateRef = useRef({
    pageIndex,
    pageCount: pages.length,
    crossAxis,
    userScrollEnabled,
    overscrollEffect,
    onPageChange,
  });
  stateRef.current = {
    pageIndex,
    pageCount: pages.length,
    crossAxis,
    userScrollEnabled,
    overscrollEffect,
    onPageChange,
  };

  const firstMountRef = useRef(true);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (firstMountRef.current) {
      firstMountRef.current = false;
      track.style.transition = "none";
      track.style.transform = `translate3d(-${pageIndex * 100}%, 0, 0)`;
      return;
    }
    track.style.transition = "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)";
    track.style.transform = `translate3d(-${pageIndex * 100}%, 0, 0)`;
  }, [pageIndex]);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    let activePointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let dragOriginX = 0;
    let currentOffset = 0;
    let lock: "none" | "horizontal" | "vertical" = "none";
    let downTarget: EventTarget | null = null;
    let samples: Array<{ x: number; t: number }> = [];

    const onPointerDown = (e: PointerEvent) => {
      if (!stateRef.current.userScrollEnabled) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (activePointerId !== null) return;
      if (
        e.target instanceof Element &&
        e.target.closest('button[role="switch"], [role="slider"], [role="spinbutton"], [data-miuix-tab-scroll], input, textarea, select')
      ) {
        return;
      }
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      dragOriginX = e.clientX;
      currentOffset = 0;
      lock = "none";
      downTarget = e.target;
      samples = [{ x: e.clientX, t: performance.now() }];
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== activePointerId) return;
      if (lock === "vertical") return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (lock === "none") {
        const cross = stateRef.current.crossAxis;
        if ((cross ? Math.max(Math.abs(dx), Math.abs(dy)) : Math.hypot(dx, dy)) < 10) return;
        if (
          Math.abs(dy) >= Math.abs(dx) * (cross ? 1 : 0.9) ||
          canAncestorScrollHorizontally(downTarget, dx)
        ) {
          lock = "vertical";
          return;
        }
        if (Math.abs(dx) > Math.abs(dy) * (cross ? 1 : 1.25)) {
          lock = "horizontal";
          dragOriginX = e.clientX;
          track.style.transition = "none";
          container.setAttribute("data-miuix-pager-dragging", "true");
          try {
            container.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        } else {
          return;
        }
      }

      if (lock === "horizontal") {
        const { pageIndex: idx, pageCount, overscrollEffect: allowOverscroll } = stateRef.current;
        const width = container.clientWidth || 1;
        let offset = e.clientX - dragOriginX;
        if (!allowOverscroll) {
          if (idx === 0 && offset > 0) offset = 0;
          if (idx === pageCount - 1 && offset < 0) offset = 0;
        }
        currentOffset = offset;

        const now = performance.now();
        samples.push({ x: e.clientX, t: now });
        samples = samples.filter((s) => now - s.t <= 100);

        const basePx = -idx * width;
        track.style.transform = `translate3d(${basePx + offset}px, 0, 0)`;
      }
    };

    const finishPointer = (e: PointerEvent) => {
      if (e.pointerId !== activePointerId) return;
      activePointerId = null;
      container.removeAttribute("data-miuix-pager-dragging");
      try {
        if (container.hasPointerCapture(e.pointerId)) {
          container.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }

      if (lock !== "horizontal") {
        lock = "none";
        return;
      }
      lock = "none";

      if (Math.abs(currentOffset) > 6) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 50);
      }

      const { pageIndex: idx, pageCount, onPageChange: changePage } = stateRef.current;
      const width = container.clientWidth || 1;

      let vx = 0;
      if (samples.length >= 2) {
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dt = (last.t - first.t) / 1000;
        if (dt > 0.004) {
          vx = (last.x - first.x) / dt;
        }
      }

      let nextIdx = idx;
      if ((currentOffset < -width * 0.5 || vx < -300) && idx < pageCount - 1) {
        nextIdx = idx + 1;
      } else if ((currentOffset > width * 0.5 || vx > 300) && idx > 0) {
        nextIdx = idx - 1;
      }

      track.style.transition = "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)";
      track.style.transform = `translate3d(-${nextIdx * 100}%, 0, 0)`;

      if (nextIdx !== idx) {
        changePage(nextIdx);
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      if (suppressClickRef.current) {
        e.preventDefault();
        e.stopPropagation();
        suppressClickRef.current = false;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (lock === "horizontal") {
        e.preventDefault();
      }
    };

    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("click", onClickCapture, true);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", finishPointer, { passive: true });
    window.addEventListener("pointercancel", finishPointer, { passive: true });

    return () => {
      container.removeAttribute("data-miuix-pager-dragging");
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", finishPointer);
      window.removeEventListener("pointercancel", finishPointer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ touchAction: userScrollEnabled ? "pan-y" : "auto" }}
      className={
        className ??
        `relative h-dvh w-full overflow-hidden ${userScrollEnabled ? "select-none" : ""}`
      }
    >
      <div ref={trackRef} className="demo-pager-track flex h-full w-full will-change-transform">
        {pages.map((page, index) => (
          <div key={index} className="h-full w-full shrink-0 overflow-hidden" data-active={index === pageIndex}>
            {page}
          </div>
        ))}
      </div>
    </div>
  );
}
