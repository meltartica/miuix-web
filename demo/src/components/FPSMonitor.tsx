import React, { useEffect, useRef, useState } from "react";
import { Text } from "miuix-web";

const WINDOW_MS = 5000;
const WINDOW_FRAME_CAP = 1200;
const MIN_SAMPLES = 30;
const REFRESH_INTERVAL_MS = 500;
const IDLE_THRESHOLD_MS = 500;
const REF_HISTORY_MS = 30000;
const REF_HISTORY_CAP = 120;

const HEALTH_GREEN: [number, number, number] = [0x36, 0xd1, 0x67];
const HEALTH_YELLOW: [number, number, number] = [0xff, 0xb2, 0x1d];
const HEALTH_RED: [number, number, number] = [0xff, 0x5b, 0x29];

function lerpColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): string {
  const c = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * c);
  const g = Math.round(a[1] + (b[1] - a[1]) * c);
  const bl = Math.round(a[2] + (b[2] - a[2]) * c);
  return `rgb(${r}, ${g}, ${bl})`;
}

function healthColor(value: number, ref: number): string {
  if (ref === 0 || value === 0) return "#8E8E93";
  const pct = Math.max(0, Math.min(1, value / ref));
  if (pct >= 0.75) return lerpColor(HEALTH_YELLOW, HEALTH_GREEN, (pct - 0.75) / 0.25);
  if (pct >= 0.5) return lerpColor(HEALTH_RED, HEALTH_YELLOW, (pct - 0.5) / 0.25);
  return lerpColor(HEALTH_RED, HEALTH_RED, 0);
}

interface FpsStats {
  avg: number;
  low1: number;
}

function computeFpsStats(samples: number[], sumMs: number): FpsStats {
  const size = samples.length;
  const avgMs = sumMs / size;
  const sorted = samples.slice().sort((a, b) => a - b);
  const low1Count = Math.max(1, Math.floor(size / 100));
  let low1SumMs = 0;
  for (let i = size - low1Count; i < size; i++) {
    low1SumMs += sorted[i];
  }
  const low1AvgMs = low1SumMs / low1Count;
  return {
    avg: Math.floor(1000 / avgMs),
    low1: Math.floor(1000 / low1AvgMs),
  };
}

export function FPSMonitor() {
  const [stats, setStats] = useState<FpsStats>({ avg: 0, low1: 0 });
  const [refFps, setRefFps] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const pillRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const clampOffset = (rawX: number, rawY: number) => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 390;
    const vh = typeof window !== "undefined" ? window.innerHeight : 844;
    const rect = pillRef.current?.getBoundingClientRect();
    const pw = rect?.width ?? 120;
    const ph = rect?.height ?? 28;
    const xRange = Math.max(0, (vw - pw) / 2);
    const yMax = Math.max(0, vh - ph);
    return {
      x: Math.max(-xRange, Math.min(xRange, rawX)),
      y: Math.max(0, Math.min(yMax, rawY)),
    };
  };

  useEffect(() => {
    const onResize = () => setOffset((prev) => clampOffset(prev.x, prev.y));
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const samples: number[] = [];
    const avgHistory: Array<{ timeMs: number; avg: number }> = [];
    let sumMs = 0;
    let nextRefreshMs = 0;
    let lastFrameMs: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameMs !== null) {
        const dt = now - lastFrameMs;
        if (dt > 0 && dt <= IDLE_THRESHOLD_MS) {
          samples.push(dt);
          sumMs += dt;
          while (sumMs > WINDOW_MS && samples.length > MIN_SAMPLES) {
            sumMs -= samples.shift()!;
          }
          while (samples.length > WINDOW_FRAME_CAP) {
            sumMs -= samples.shift()!;
          }
          if (now >= nextRefreshMs && samples.length >= MIN_SAMPLES) {
            const nextStats = computeFpsStats(samples, sumMs);
            avgHistory.push({ timeMs: now, avg: nextStats.avg });
            while (
              avgHistory.length > 1 &&
              now - avgHistory[0].timeMs > REF_HISTORY_MS
            ) {
              avgHistory.shift();
            }
            while (avgHistory.length > REF_HISTORY_CAP) {
              avgHistory.shift();
            }
            let maxAvg = 0;
            for (const entry of avgHistory) {
              if (entry.avg > maxAvg) maxAvg = entry.avg;
            }
            setStats(nextStats);
            setRefFps(maxAvg);
            nextRefreshMs = now + REFRESH_INTERVAL_MS;
          }
        }
      }
      lastFrameMs = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const avgColor = healthColor(stats.avg, refFps);
  const lowColor = healthColor(stats.low1, refFps);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <div
        ref={pillRef}
        onPointerDown={(e) => {
          dragRef.current = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            originX: offset.x,
            originY: offset.y,
          };
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = dragRef.current;
          if (!d || d.pointerId !== e.pointerId) return;
          setOffset(
            clampOffset(
              d.originX + (e.clientX - d.startX),
              d.originY + (e.clientY - d.startY),
            ),
          );
        }}
        onPointerUp={(e) => {
          if (dragRef.current?.pointerId === e.pointerId) {
            e.currentTarget.releasePointerCapture?.(e.pointerId);
            dragRef.current = null;
          }
        }}
        onPointerCancel={() => {
          dragRef.current = null;
        }}
        style={{
          transform: `translate3d(${Math.round(offset.x)}px, ${Math.round(offset.y)}px, 0)`,
          backgroundColor:
            "color-mix(in srgb, var(--miuix-surface-container-high) 50%, transparent)",
          borderRadius: 12,
        }}
        className="pointer-events-auto flex cursor-grab touch-none items-center gap-[6px] px-[10px] py-[4px] select-none active:cursor-grabbing"
      >
        {stats.avg === 0 ? (
          <Text
            text="--"
            variant="body2"
            color="var(--miuix-on-surface-secondary)"
          />
        ) : (
          <>
            <span className="inline-flex items-center">
              <Text
                text="AVG "
                variant="body2"
                color="var(--miuix-on-surface-secondary)"
              />
              <Text
                text={String(stats.avg)}
                variant="body2"
                color={avgColor}
                className="transition-colors duration-[250ms]"
              />
            </span>
            <Text
              text="·"
              variant="body2"
              color="var(--miuix-on-surface-secondary)"
            />
            <span className="inline-flex items-center">
              <Text
                text="LOW "
                variant="body2"
                color="var(--miuix-on-surface-secondary)"
              />
              <Text
                text={String(stats.low1)}
                variant="body2"
                color={lowColor}
                className="transition-colors duration-[250ms]"
              />
            </span>
          </>
        )}
      </div>
    </div>
  );
}
