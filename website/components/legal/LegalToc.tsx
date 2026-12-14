"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { ChevronDown } from "lucide-react";

interface TocItem {
  id: string;
  number: number;
  heading: string;
}

/** Sticky sidebar on desktop, collapsible panel below 1024px. */
export function LegalToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(items[0]?.id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = items[0]?.id;
      for (const { id } of items) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 160) current = id;
      }
      // The last sections may be too short to ever reach the marker.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1]?.id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the highlighted entry visible inside the sidebar without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !link) return;
    const offset = link.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (offset < 0 || offset > list.clientHeight - link.offsetHeight) {
      list.scrollTop += offset - list.clientHeight / 2;
    }
  }, [activeId]);

  const goToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // A native hash jump adds a history entry the App Router cannot restore, which breaks Back.
    event.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    // Collapse the mobile panel before anything measures the target's position.
    flushSync(() => setOpen(false));

    const section = document.getElementById(id);
    section?.focus({ preventScroll: true });
    // Lenis scrolls smoothly from this same click; without it (reduced motion), jump here.
    if (!document.documentElement.classList.contains("lenis")) section?.scrollIntoView();
  };

  return (
    <nav className="wf-legal-toc" aria-label="Table of contents">
      <p className="wf-legal-toc-title">Contents</p>
      <button type="button" className="wf-legal-toc-toggle" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        Contents
        <ChevronDown aria-hidden="true" />
      </button>
      <ol ref={listRef} className={open ? "is-open" : undefined} data-lenis-prevent>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              onClick={(event) => goToSection(event, item.id)}
            >
              <span>{item.number}.</span>
              {item.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
