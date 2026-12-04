"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type TransitionEvent,
} from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JOURNAL_FALLBACK_IMAGE } from "@/components/ui/JournalImage";
import { formatDate, UPLOAD_PREFIX } from "@winefriend/shared/constants";
import type { JournalArticle } from "@winefriend/shared/types";

const FLIP_DURATION_MS = 380;
const AUTO_TURN_MS = 1500;
const JOURNAL_IMAGE_SIZES = "(max-width: 767px) 84vw, 34vw";
const STACK_IMAGE_SIZES = "12rem";
const decodedImages = new Map<string, Promise<boolean>>();

type FlipPhase = "idle" | "mounted" | "turning";
type SlotIndex = 0 | 1;

function wrapIndex(index: number, length: number) {
  return ((index % length) + length) % length;
}

function articleImages(article: JournalArticle): string[] {
  return [...new Set([article.image, ...(article.images ?? [])].filter((src): src is string => Boolean(src)))];
}

function decodeImage(src: string, sizes = JOURNAL_IMAGE_SIZES): Promise<boolean> {
  const key = `${src}|${sizes}`;
  const cached = decodedImages.get(key);
  if (cached) return cached;
  const promise = new Promise<boolean>((resolve) => {
    try {
      const { props } = getImageProps({
        src,
        alt: "",
        fill: true,
        sizes,
        loading: "eager",
        fetchPriority: "high",
        unoptimized: src.startsWith(UPLOAD_PREFIX),
      });
      const image = new window.Image();
      image.decoding = "async";
      const ready = () => {
        if (!image.naturalWidth) return resolve(false);
        if (!image.decode) return resolve(true);
        void image.decode().then(() => resolve(true)).catch(() => resolve(image.naturalWidth > 0));
      };
      if (props.sizes) image.sizes = props.sizes;
      if (props.srcSet) image.srcset = props.srcSet;
      if (props.fetchPriority) image.fetchPriority = props.fetchPriority;
      image.onload = ready;
      image.onerror = () => resolve(false);
      image.src = props.src;
      if (image.complete) ready();
    } catch {
      resolve(false);
    }
  });
  decodedImages.set(key, promise);
  return promise;
}

async function preloadArticle(article: JournalArticle) {
  const sources = articleImages(article);
  if (!sources.length || !(await decodeImage(sources[0]))) await decodeImage(JOURNAL_FALLBACK_IMAGE);
  if (sources.length > 1) await Promise.all(sources.slice(1).map((src) => decodeImage(src)));
}

function ScrapbookImg({
  src,
  alt,
  className = "",
  sizes = JOURNAL_IMAGE_SIZES,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = !src || failedSrc === src ? JOURNAL_FALLBACK_IMAGE : src;
  const { props } = getImageProps({
    src: resolvedSrc,
    alt,
    fill: true,
    sizes,
    loading: "eager",
    fetchPriority: "high",
    unoptimized: resolvedSrc.startsWith(UPLOAD_PREFIX),
  });

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={alt}
      decoding="sync"
      className={`wf-scrap-photo-image object-contain${className ? ` ${className}` : ""}`}
      onError={() => {
        if (resolvedSrc !== JOURNAL_FALLBACK_IMAGE) {
          setFailedSrc(src ?? null);
        }
      }}
    />
  );
}

function GrapePostmarkStamp() {
  return (
    <svg className="wf-scrap-stamp-svg" viewBox="0 0 176 74" fill="none" aria-hidden="true">
      <circle cx="34" cy="37" r="24" stroke="currentColor" strokeWidth="1.25" strokeDasharray="3 2" opacity="0.72" />
      <circle cx="34" cy="37" r="19" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
      <path d="M34 21c2.5-3.2 6.5-4.4 9.5-3.2-2.2 3.1-5.8 4.2-9.5 3.2Z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M34 20v4" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <circle cx="29" cy="28" r="3" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="35" cy="28" r="3" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="40" cy="29" r="3" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="31" cy="34" r="3" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="37" cy="34" r="3" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="34" cy="40" r="3" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="34" cy="46" r="2.6" stroke="currentColor" strokeWidth="1.1" />
      <path d="M62 24c14-5 24 5 38 0s24 5 38 0 22 4 32 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
      <path d="M62 34c14-5 24 5 38 0s24 5 38 0 22 4 32 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
      <path d="M62 44c14-5 24 5 38 0s24 5 38 0 22 4 32 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

function GrapeClusterSketch() {
  return (
    <svg className="wf-scrap-sketch wf-scrap-sketch--grapes" viewBox="0 0 96 108" fill="none" aria-hidden="true">
      <path d="M48 18c4-7 13-12 22-10-4 7-11 12-22 10Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M48 18c-8-4-16-2-22 4 6 4 14 4 22-4Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M48 8c-2 8-1 14 0 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M36 22c-6 1-10-3-9-8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="40" cy="36" r="6.2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="52" cy="35" r="6.2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="62" cy="39" r="5.8" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="35" cy="48" r="6" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="47" cy="47" r="6.2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="59" cy="50" r="5.8" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="41" cy="59" r="5.8" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="53" cy="60" r="5.8" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="47" cy="71" r="5.4" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="47" cy="82" r="4.6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function VineyardSketch() {
  return (
    <svg className="wf-scrap-sketch wf-scrap-sketch--vineyard" viewBox="0 0 180 86" fill="none" aria-hidden="true">
      <path d="M10 38c34-10 66-12 102-3 20 5 40 3 58-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M98 31V18l16-8 16 8v15" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M110 32v-8h8v8" stroke="currentColor" strokeWidth="1.1" />
      <path d="M144 33c0-10 4-18 6-22 2 4 6 12 6 22Z" stroke="currentColor" strokeWidth="1.15" />
      <path d="M158 34c0-8 3-14 5-17 2 3 5 9 5 17Z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M22 44 6 76M48 42 26 78M74 42 54 78M100 44 88 78M124 46 122 78M146 46 154 78" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.72" />
      <path d="M16 58c16-4 34-4 54-1M24 68c22-4 44-4 66-1" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
    </svg>
  );
}

function StoryPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`wf-scrap-photo ${className}`}>
      <ScrapbookImg src={src} alt={alt} />
    </div>
  );
}

function SpreadPage({
  article,
  side,
  interactive = true,
}: {
  article: JournalArticle;
  side: "left" | "right";
  interactive?: boolean;
}) {
  const photos = articleImages(article);
  const mainPhoto = photos[0] ?? JOURNAL_FALLBACK_IMAGE;
  const collagePhotos = photos.length > 1 ? photos.slice(1, 4) : [mainPhoto];
  const isSinglePhoto = collagePhotos.length === 1;
  const secondaryPhoto = collagePhotos[1] ?? (photos.length > 1 ? mainPhoto : null);
  const tertiaryPhoto = collagePhotos[2] ?? null;

  return (
    <div className={`wf-scrap-page wf-scrap-page--${side}`}>
      <Link
        href={`/journal/${article.slug}`}
        className={`wf-scrap-story wf-scrap-story--${side}`}
        aria-label={`Read ${article.title}`}
        tabIndex={interactive ? undefined : -1}
      >
        {side === "left" ? (
          <>
            <div className="wf-scrap-fullbleed-media">
              <ScrapbookImg src={mainPhoto} alt={article.title} />
              <div className="wf-scrap-fullbleed-scrim" aria-hidden="true" />
            </div>
            <div className="wf-scrap-left-footer">
              <div className="wf-scrap-postmark" aria-hidden="true">
                <GrapePostmarkStamp />
              </div>
              <div className="wf-scrap-left-copy">
                <div className="wf-scrap-meta wf-scrap-meta--light">
                  <span>{article.category}</span>
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                </div>
                <h3 className="wf-scrap-title wf-scrap-title--light">{article.title}</h3>
              </div>
            </div>
          </>
        ) : (
          <>
            <GrapeClusterSketch />
            <VineyardSketch />
            <div className={`wf-scrap-collage${isSinglePhoto ? " is-single" : ""}`}>
              <div className="wf-scrap-tape" aria-hidden="true" />
              {isSinglePhoto && <div className="wf-scrap-paper-backing" aria-hidden="true" />}
              <StoryPhoto
                src={collagePhotos[0]}
                alt={article.title}
                className={isSinglePhoto ? "wf-scrap-photo--featured" : "wf-scrap-photo--primary"}
              />
              {secondaryPhoto && (
                <StoryPhoto src={secondaryPhoto} alt={article.title} className="wf-scrap-photo--secondary" />
              )}
              {tertiaryPhoto && (
                <StoryPhoto src={tertiaryPhoto} alt={article.title} className="wf-scrap-photo--tertiary" />
              )}
            </div>
            <div className="wf-scrap-right-caption">
              <div className="wf-scrap-meta">
                <span>{article.category}</span>
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </div>
              <h3 className="wf-scrap-title">{article.title}</h3>
              <p className="wf-scrap-excerpt">{article.excerpt}</p>
              <span className="wf-book-read-link">
                Read full story <ArrowRight aria-hidden="true" />
              </span>
            </div>
          </>
        )}
      </Link>
    </div>
  );
}

function Spread({
  article,
  className = "",
  interactive = true,
}: {
  article: JournalArticle;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div className={`wf-scrap-spread ${className}`}>
      <SpreadPage article={article} side="left" interactive={interactive} />
      <SpreadPage article={article} side="right" interactive={interactive} />
      <div className="wf-scrap-spine" aria-hidden="true" />
    </div>
  );
}

export function JournalBook({ articles }: { articles: JournalArticle[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const turningRef = useRef(false);
  const flipPhaseRef = useRef<FlipPhase>("idle");
  const activeSlotRef = useRef<SlotIndex>(0);
  const safetyTimeout = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const swipeJustHappened = useRef(false);

  const [activeSlot, setActiveSlot] = useState<SlotIndex>(0);
  const [slotIndices, setSlotIndices] = useState<[number, number]>([0, 0]);
  const [targetSpread, setTargetSpread] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const [flipPhase, setFlipPhase] = useState<FlipPhase>("idle");
  const [isVisible, setIsVisible] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const count = articles.length;
  const spreadCount = Math.max(1, count);
  const current = count ? wrapIndex(slotIndices[activeSlot], spreadCount) : 0;
  const turning = flipPhase !== "idle";
  const backSlot: SlotIndex = activeSlot === 0 ? 1 : 0;

  const currentArticle = count ? articles[current] : null;
  const targetArticle = count ? articles[wrapIndex(targetSpread, spreadCount)] : null;
  const slot0Article = count ? articles[wrapIndex(slotIndices[0], spreadCount)] : null;
  const slot1Article = count ? articles[wrapIndex(slotIndices[1], spreadCount)] : null;

  const stackBaseIndex = turning ? targetSpread : current;
  const stackPages = useMemo(() => {
    if (count < 2) return [];
    const stackSize = Math.min(6, Math.max(4, count));
    return Array.from({ length: stackSize }, (_, index) => articles[wrapIndex(stackBaseIndex + index + 1, count)]);
  }, [articles, count, stackBaseIndex]);

  useEffect(() => {
    if (!count) return;
    const nextArticle = articles[wrapIndex(current + 1, spreadCount)];
    const previousArticle = articles[wrapIndex(current - 1, spreadCount)];
    void Promise.all([
      ...articles.map((article) => decodeImage(articleImages(article)[0] ?? JOURNAL_FALLBACK_IMAGE, STACK_IMAGE_SIZES)),
      preloadArticle(articles[current]),
      preloadArticle(nextArticle),
      preloadArticle(previousArticle),
    ]);
  }, [articles, count, current, spreadCount]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    const syncVisibility = () => setIsDocumentVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    motionQuery.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      motionQuery.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const clearFlipHandles = useCallback(() => {
    if (safetyTimeout.current !== null) {
      window.clearTimeout(safetyTimeout.current);
      safetyTimeout.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const completeFlip = useCallback(() => {
    if (flipPhaseRef.current !== "turning") return;
    clearFlipHandles();
    const nextActive: SlotIndex = activeSlotRef.current === 0 ? 1 : 0;
    activeSlotRef.current = nextActive;
    flipPhaseRef.current = "idle";
    turningRef.current = false;
    setActiveSlot(nextActive);
    setFlipPhase("idle");
  }, [clearFlipHandles]);

  const turn = useCallback(
    async (way: "next" | "previous", requestedIndex?: number) => {
      if (count < 2 || turningRef.current) return;
      turningRef.current = true;
      const fromSlot = activeSlotRef.current;
      const nextIdx =
        requestedIndex === undefined
          ? wrapIndex(current + (way === "next" ? 1 : -1), spreadCount)
          : wrapIndex(requestedIndex, spreadCount);

      try {
        await preloadArticle(articles[nextIdx]);
      } catch {
        // Fallback images are handled safely per image element.
      }

      if (reducedMotion) {
        clearFlipHandles();
        const nextActive: SlotIndex = fromSlot === 0 ? 1 : 0;
        activeSlotRef.current = nextActive;
        flipPhaseRef.current = "idle";
        turningRef.current = false;
        setSlotIndices((prev) => (fromSlot === 0 ? [prev[0], nextIdx] : [nextIdx, prev[1]]));
        setActiveSlot(nextActive);
        setTargetSpread(nextIdx);
        setDirection(way);
        setFlipPhase("idle");
        return;
      }

      clearFlipHandles();
      flipPhaseRef.current = "mounted";
      setSlotIndices((prev) => (fromSlot === 0 ? [prev[0], nextIdx] : [nextIdx, prev[1]]));
      setDirection(way);
      setTargetSpread(nextIdx);
      setFlipPhase("mounted");

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          flipPhaseRef.current = "turning";
          setFlipPhase("turning");
          safetyTimeout.current = window.setTimeout(() => {
            completeFlip();
          }, FLIP_DURATION_MS + 160);
        });
      });
    },
    [articles, clearFlipHandles, completeFlip, count, current, reducedMotion, spreadCount],
  );

  useEffect(() => {
    return () => {
      clearFlipHandles();
      turningRef.current = false;
    };
  }, [clearFlipHandles]);

  useEffect(() => {
    if (spreadCount < 2 || reducedMotion || !isVisible || !isDocumentVisible || isHovering || isFocused || turning) return;
    const timeout = window.setTimeout(() => {
      void turn("next");
    }, AUTO_TURN_MS);
    return () => window.clearTimeout(timeout);
  }, [isDocumentVisible, isFocused, isHovering, isVisible, reducedMotion, spreadCount, current, turning, turn]);

  function onLeafTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== leafRef.current || event.propertyName !== "transform") return;
    completeFlip();
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") pointerStart.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    swipeJustHappened.current = true;
    window.setTimeout(() => {
      swipeJustHappened.current = false;
    }, 350);
    void turn(dx < 0 ? "next" : "previous");
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      void turn("next");
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      void turn("previous");
    }
  }

  if (!currentArticle || !targetArticle || !slot0Article || !slot1Article) return null;

  const displayedIndex = turning ? targetSpread : current;
  const displayedNumber = displayedIndex + 1;
  const slotArticles: [JournalArticle, JournalArticle] = [slot0Article, slot1Article];

  return (
    <div className="wf-journal-book-shell">
      <div
        ref={stageRef}
        className="wf-scrapbook-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="Wine Journal stories"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
        }}
        onKeyDown={onKeyDown}
        onClickCapture={(event) => {
          if (!swipeJustHappened.current) return;
          event.preventDefault();
          event.stopPropagation();
          swipeJustHappened.current = false;
        }}
      >
        <div className="wf-scrapbook-book">
          <div className="wf-scrapbook-stack" aria-hidden="true">
            {stackPages.map((article, index) => {
              const step = index + 1;
              return (
                <div
                  key={index}
                  className="wf-scrap-stack-leaf"
                  style={
                    {
                      "--leaf-index": index,
                      "--leaf-step": step,
                      "--leaf-scale": String((1 - step * 0.048).toFixed(3)),
                      zIndex: stackPages.length - index,
                    } as CSSProperties
                  }
                >
                  <ScrapbookImg src={article.image ?? article.images?.[0]} alt="" sizes={STACK_IMAGE_SIZES} />
                </div>
              );
            })}
          </div>

          {([0, 1] as const).map((slot) => {
            const isFront = slot === activeSlot;
            const slotClass = isFront
              ? `wf-scrapbook-current${flipPhase === "turning" ? ` is-turning is-${direction}` : ""}`
              : "wf-scrapbook-under";
            return (
              <div key={slot} className={slotClass} aria-hidden={!isFront || undefined}>
                <Spread article={slotArticles[slot]} interactive={isFront && !turning} />
              </div>
            );
          })}

          {flipPhase !== "idle" && (
            <div
              ref={leafRef}
              onTransitionEnd={onLeafTransitionEnd}
              className={`wf-scrap-turn-leaf is-${direction}${flipPhase === "turning" ? " is-turning" : ""}`}
              aria-hidden="true"
            >
              <div className="wf-scrap-turn-face">
                <SpreadPage
                  article={slotArticles[activeSlot]}
                  side={direction === "next" ? "right" : "left"}
                  interactive={false}
                />
              </div>
              <div className="wf-scrap-turn-back">
                <SpreadPage
                  article={slotArticles[backSlot]}
                  side={direction === "next" ? "left" : "right"}
                  interactive={false}
                />
              </div>
            </div>
          )}
        </div>

        <div className="wf-scrapbook-controls">
          <button
            type="button"
            className="wf-scrap-arrow"
            onClick={() => void turn("previous")}
            disabled={count < 2 || turning}
            aria-label="Previous journal story"
          >
            <ArrowLeft aria-hidden="true" />
          </button>

          <div className="wf-scrap-pagination">
            <span className="wf-scrap-counter" aria-live="polite">
              {String(displayedNumber).padStart(2, "0")} / {String(spreadCount).padStart(2, "0")}
            </span>
            <div className="wf-scrap-dots" aria-label={`Story ${displayedNumber} of ${spreadCount}`}>
              {Array.from({ length: spreadCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={index === displayedIndex ? "is-current" : ""}
                  aria-label={`Go to story ${index + 1}`}
                  aria-current={index === displayedIndex ? "page" : undefined}
                  disabled={turning}
                  onClick={() => {
                    if (index === current || turningRef.current) return;
                    void turn(index > current ? "next" : "previous", index);
                  }}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className="wf-scrap-arrow"
            onClick={() => void turn("next")}
            disabled={count < 2 || turning}
            aria-label="Next journal story"
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        Showing journal story {displayedNumber} of {spreadCount}
      </span>
    </div>
  );
}
