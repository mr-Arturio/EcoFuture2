"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CONCEPTS, conceptByV, isConceptId, type ConceptId } from "./model";

function swapConcept(pathname: string, next: ConceptId) {
  const parts = pathname.split("/").filter(Boolean);
  const protoIndex = parts.indexOf("prototypes");
  if (protoIndex === -1) {
    return `/prototypes/${next}/`;
  }
  const current = parts[protoIndex + 1];
  if (current && isConceptId(current)) {
    parts[protoIndex + 1] = next;
  } else {
    parts.splice(protoIndex + 1, 0, next);
  }
  return `/${parts.join("/")}/`;
}

export function PrototypePicker() {
  const pathname = usePathname();
  const router = useRouter();
  const highlightRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [ready, setReady] = useState(false);

  const currentIndex = useMemo(() => {
    const parts = pathname.split("/").filter(Boolean);
    const protoIndex = parts.indexOf("prototypes");
    const id = parts[protoIndex + 1];
    const found = CONCEPTS.findIndex((concept) => concept.id === id);
    return found >= 0 ? found : 0;
  }, [pathname]);

  function moveHighlight(index: number) {
    const el = itemRefs.current[index];
    const highlight = highlightRef.current;
    if (!el || !highlight) return;
    highlight.style.width = `${el.offsetWidth}px`;
    highlight.style.transform = `translateX(${el.offsetLeft}px)`;
  }

  const goTo = useCallback(
    (index: number) => {
      const concept = CONCEPTS[index];
      if (!concept) return;
      const nextPath = swapConcept(pathname, concept.id);
      const url = new URL(nextPath, window.location.origin);
      url.searchParams.set("v", String(concept.v));
      router.replace(`${url.pathname}${url.search}`);
    },
    [pathname, router],
  );

  function replay() {
    window.dispatchEvent(new Event("proto-replay"));
  }

  useEffect(() => {
    const requested = Number.parseInt(
      new URLSearchParams(window.location.search).get("v") ?? "",
      10,
    );
    if (requested >= 1 && requested <= CONCEPTS.length) {
      const concept = conceptByV(requested);
      if (concept.id !== CONCEPTS[currentIndex]?.id) {
        goTo(concept.v - 1);
        return;
      }
    }
    moveHighlight(currentIndex);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setReady(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [currentIndex, goTo, pathname]);

  useEffect(() => {
    function onResize() {
      moveHighlight(currentIndex);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [currentIndex]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const num = Number.parseInt(event.key, 10);
      if (num >= 1 && num <= CONCEPTS.length) goTo(num - 1);
      else if (event.key === "ArrowRight") goTo((currentIndex + 1) % CONCEPTS.length);
      else if (event.key === "ArrowLeft") {
        goTo((currentIndex - 1 + CONCEPTS.length) % CONCEPTS.length);
      } else if (event.key === "r" || event.key === "R") replay();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [currentIndex, goTo]);

  return (
    <nav
      className="proto-picker"
      aria-label="Prototype variants"
      {...(ready ? { "data-ready": "" } : {})}
    >
      <span ref={highlightRef} className="proto-picker-highlight" aria-hidden="true" />
      {CONCEPTS.map((concept, index) => (
        <button
          key={concept.id}
          ref={(node) => {
            itemRefs.current[index] = node;
          }}
          className="proto-picker-item"
          data-active={index === currentIndex ? "" : undefined}
          aria-current={index === currentIndex ? "true" : undefined}
          onClick={() => goTo(index)}
        >
          {concept.name}
        </button>
      ))}
      <span className="proto-picker-divider" aria-hidden="true" />
      <button
        className="proto-picker-item proto-picker-replay"
        aria-label="Replay animation (R)"
        onClick={replay}
      >
        ↻
      </button>
    </nav>
  );
}

export function ReplayStage({ children }: { children: React.ReactNode }) {
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    function onReplay() {
      setNonce((value) => value + 1);
    }
    window.addEventListener("proto-replay", onReplay);
    return () => window.removeEventListener("proto-replay", onReplay);
  }, []);

  return <div key={nonce}>{children}</div>;
}
