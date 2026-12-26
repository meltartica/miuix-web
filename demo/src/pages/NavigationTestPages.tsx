import { useEffect, useRef, useState } from "react";
import {
  ArrowPreference,
  BasicComponent,
  Card,
  InfiniteProgressIndicator,
  NavDisplay,
  OverlayDropdownPreference,
  Scaffold,
  SmallTitle,
  Text,
  type NavController,
} from "miuix-web";

function Panel({ title }: { title: string }) {
  const [selected, setSelected] = useState(0);
  return (
    <Scaffold
      className="min-h-0 h-full"
      scrollMode="container"
      style={{ height: "100%", minHeight: 0 }}
      containerColor="var(--miuix-surface)"
      showScrollBar={false}
      enableOverScroll={false}
      enableScrollEndHaptic={false}
    >
      <SmallTitle text={title} />
      <Card className="mx-3">
        <OverlayDropdownPreference
          title="Dropdown"
          items={["A", "B", "C"]}
          selectedIndex={selected}
          onSelectedIndexChange={setSelected}
        />
      </Card>
    </Scaffold>
  );
}

export function MultiScaffoldTestPage() {
  return (
    <div className="grid grid-cols-2 grid-rows-2 h-[calc(100dvh-64px)] pb-3">
      {["Top Left", "Top Right", "Bottom Left", "Bottom Right"].map((title) => (
        <Panel key={title} title={title} />
      ))}
    </div>
  );
}

export function LoadMorePage() {
  const [pages, setPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const count = 30 + pages * 20;
  const trigger = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = trigger.current;
    if (!target) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || target.closest('[aria-hidden="true"]')) return;
        observer.disconnect();
        setLoading(true);
        timer = window.setTimeout(() => {
          setPages((n) => n + 1);
          setLoading(false);
        }, 800);
      },
      { root: target.closest('[data-miuix-scroll-container="true"]') },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [count]);
  return (
    <div className="px-3 py-3">
      <Card insideMargin={16} className="mb-2">
        <Text
          variant="body2"
          text="Fling to the bottom fast: new items load while the bounce-back plays. Fling again — inertial scrolling must keep working."
        />
        <Text variant="body2" className="block mt-2" text={`Items: ${count} · Pages loaded: ${pages}`} />
      </Card>
      <Card>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} ref={i === count - 3 ? trigger : undefined} className="px-4 py-[14px]">
          <Text variant="body1" text={`Item ${i + 1}`} />
        </div>
      ))}
      {loading && (
        <div className="flex items-center justify-center gap-2 py-[14px]">
          <InfiniteProgressIndicator size={20} />
          <Text variant="body2" text="Loading more…" />
        </div>
      )}
      </Card>
    </div>
  );
}

export function NestedNavTestPage({
  inner,
  pushOuter,
}: {
  inner: NavController<number>;
  pushOuter: () => void;
}) {
  return (
    <>
      <SmallTitle text="Back semantics" />
      <Card className="mx-3 mb-3">
        <BasicComponent
          title="One back stream, nested"
          summary="System back pops the inner stack below first. At inner level 1 it falls through and pops this page. While another page covers this one, back never touches the inner stack."
        />
      </Card>
      <SmallTitle text="Inner stack" />
      <Card className="mx-3 h-[420px]">
        <NavDisplay
          className="h-full"
          fullScreen={false}
          controller={inner}
          enableEscapeBack={false}
          entryProvider={(depth) => (
            <div className="h-[420px] bg-[var(--miuix-surface-container)]">
              <SmallTitle text={`Level ${Array.from({ length: depth }, (_, i) => i + 1).join(" / ")}`} />
              <ArrowPreference
                title="Push inner level"
                summary="System back pops it before this page"
                onClick={() => inner.push(depth + 1)}
              />
              {depth > 1 && <ArrowPreference title="Pop inner level" onClick={() => inner.pop()} />}
              <ArrowPreference
                title="Push an outer page on top"
                summary="Back then pops the outer page, not this stack"
                onClick={pushOuter}
              />
            </div>
          )}
        />
      </Card>
    </>
  );
}

export function NavigationTestPage({ push, popAll, expand }: { expand: (source: HTMLElement) => void; push: () => void; popAll: () => void }) {
  const source = useRef<HTMLDivElement>(null);
  const long = "Long Long Long Long Long ";
  return (
    <>
      <SmallTitle text="Continuous depth" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="Push another Navigation page"
          summary="Single push (animatedTop N -> N+1)"
          onClick={push}
        />
        <ArrowPreference
          title="Push three pages at once"
          summary="Continuous multi-push (N -> N+3, one shared spring)"
          onClick={() => {
            push();
            push();
            push();
          }}
        />
        <ArrowPreference
          title="Pop all Navigation pages"
          summary="Continuous multi-pop back to the entry"
          onClick={popAll}
        />
      </Card>
      <SmallTitle text="Component expansion" />
      <div ref={source} className="mx-3 mb-3">
        <Card>
          <ArrowPreference title="Push another Navigation page" summary="Component expansion"
            onClick={() => source.current && expand(source.current)} />
        </Card>
      </div>
      <div className="grid max-w-[360px] grid-cols-3 gap-3 px-3 pb-3">
        {[undefined, "circle(50%)", "polygon(50% 0%,64.7% 29.8%,97.6% 34.5%,73.8% 57.7%,79.4% 90.5%,50% 75%,20.6% 90.5%,26.2% 57.7%,2.4% 34.5%,35.3% 29.8%)"].map((clipPath, i) => (
          <button key={i} className="aspect-square cursor-pointer rounded-2xl bg-[var(--miuix-surface-container)] active:scale-95"
            style={{ clipPath }} onClick={event => expand(event.currentTarget)}>
            <Text text="Title" />
          </button>
        ))}
      </div>
      <SmallTitle text="Gesture back" />
      <Card className="mx-3 mb-3">
        <BasicComponent
          title="Swipe to go back"
          summary={
            'Turn on "Enable Swipe Back" in Settings, then swipe a pushed page to pop it. Stack several pages with continuous push above and drag back through them; the gesture drives the same animatedTop spring.'
          }
        />
      </Card>
      <SmallTitle text="Layout test" />
      <Card className="mx-3 mb-3">
        {Array.from({ length: 7 }, (_, i) => (
          <ArrowPreference
            key={i}
            title={([0, 3, 5].includes(i) ? long : "") + "Title"}
            summary={([1, 4, 6].includes(i) ? long : "") + "Summary"}
            startAction={i < 4 ? <Text text="Start" /> : undefined}
            endActions={
              i < 2 ? (
                <div className="flex gap-2 text-end">
                  <Text text="End1" /><Text text="End2" />
                </div>
              ) : (
                <Text as="div" text={long + "End"} textAlign="end" />
              )
            }
            onClick={() => {}}
          />
        ))}
      </Card>
    </>
  );
}
