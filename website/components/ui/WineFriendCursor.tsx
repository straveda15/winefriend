"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  "[role='button']:not([aria-disabled='true'])",
  "[role='link']",
  "[role='tab']",
  "[role='menuitem']",
  "input:not(:disabled)",
  "textarea:not(:disabled)",
  "select:not(:disabled)",
  "label[for]",
  "summary",
  "[tabindex]:not([tabindex='-1'])",
  ".wf-about-work-card",
  ".wf-about-connection-photo",
  ".wf-gallery-item",
  ".wf-discover-item",
  ".wf-jcard",
  ".wf-scrap-story",
  ".wf-product-card",
  "[data-cursor='interactive']",
].join(",");

const ACTIVE_CLASS = "wf-custom-cursor-active";

function GrapeCursorIcon() {
  return (
    <svg className="wf-cursor-grape-icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {/* Stem */}
      <path d="M13.5 4.2c-.3 1.7-.2 3 .2 4.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {/* Leaf */}
      <path
        d="M14 7.6c1.9-2.8 5.2-3.8 8.3-2.5-1.5 3-4.6 4.1-8.3 2.5Z"
        fill="currentColor"
      />
      {/* Grape berries 3-2-1 */}
      <circle cx="9.2" cy="11.8" r="2.2" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="14" cy="11.5" r="2.2" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="18.8" cy="11.8" r="2.2" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="11.6" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="16.4" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="14" cy="20.2" r="2.2" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

/** Custom burgundy ring / grape-glow cursor for desktop pointer devices. */
export function WineFriendCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wideScreen = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let enabled = false;
    let visible = false;
    let frameId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const isInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest(INTERACTIVE_SELECTOR));
    };

    const setCursorState = (className: string, active: boolean) => {
      cursorEl.classList.toggle(className, active);
    };

    const hideCursor = () => {
      if (!visible) return;
      visible = false;
      setCursorState("is-visible", false);
      setCursorState("is-hover", false);
      setCursorState("is-pressed", false);
    };

    const step = () => {
      frameId = 0;
      if (!enabled || !visible) return;

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        currentX = targetX;
        currentY = targetY;
      } else {
        currentX += dx * 0.36;
        currentY += dy * 0.36;
        frameId = window.requestAnimationFrame(step);
      }

      cursorEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    };

    const scheduleFrame = () => {
      if (!frameId && enabled && visible) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    const updateHoverFromPoint = (x: number, y: number, eventTarget: EventTarget | null) => {
      const hovered = isInteractive(eventTarget) || isInteractive(document.elementFromPoint(x, y));
      setCursorState("is-hover", hovered);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!enabled) return;
      if (event.pointerType !== "mouse") {
        hideCursor();
        document.documentElement.classList.remove(ACTIVE_CLASS);
        return;
      }

      document.documentElement.classList.add(ACTIVE_CLASS);
      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        cursorEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        setCursorState("is-visible", true);
      }

      updateHoverFromPoint(targetX, targetY, event.target);
      scheduleFrame();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!enabled || event.pointerType !== "mouse" || event.button !== 0) return;

      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        cursorEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        setCursorState("is-visible", true);
      }

      updateHoverFromPoint(targetX, targetY, event.target);
      setCursorState("is-pressed", true);
      setCursorState("is-pulsing", false);
      // Force reflow on the pulse ring so rapid clicks retrigger the ripple cleanly.
      void cursorEl.offsetWidth;
      setCursorState("is-pulsing", true);

      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = window.setTimeout(() => {
        setCursorState("is-pulsing", false);
        pulseTimerRef.current = null;
      }, 460);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!enabled || event.pointerType !== "mouse") return;
      setCursorState("is-pressed", false);
      updateHoverFromPoint(event.clientX, event.clientY, event.target);
    };

    const handleMouseLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) hideCursor();
    };

    const attach = () => {
      document.documentElement.classList.add(ACTIVE_CLASS);
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerdown", handlePointerDown, { passive: true });
      window.addEventListener("pointerup", handlePointerUp, { passive: true });
      window.addEventListener("pointercancel", handlePointerUp, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
      window.addEventListener("blur", hideCursor);
    };

    const detach = () => {
      hideCursor();
      document.documentElement.classList.remove(ACTIVE_CLASS);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", hideCursor);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
        pulseTimerRef.current = null;
      }
    };

    const syncEnabled = () => {
      const shouldEnable = finePointer.matches && wideScreen.matches && !reducedMotion.matches;
      if (shouldEnable === enabled) return;
      enabled = shouldEnable;
      if (enabled) attach();
      else detach();
    };

    finePointer.addEventListener("change", syncEnabled);
    wideScreen.addEventListener("change", syncEnabled);
    reducedMotion.addEventListener("change", syncEnabled);
    syncEnabled();

    return () => {
      enabled = false;
      finePointer.removeEventListener("change", syncEnabled);
      wideScreen.removeEventListener("change", syncEnabled);
      reducedMotion.removeEventListener("change", syncEnabled);
      detach();
    };
  }, []);

  return (
    <div ref={cursorRef} className="wf-cursor" aria-hidden="true">
      <div className="wf-cursor-ripple wf-cursor-ripple--outer" />
      <div className="wf-cursor-ripple wf-cursor-ripple--inner" />
      <div className="wf-cursor-circle">
        <GrapeCursorIcon />
      </div>
    </div>
  );
}
