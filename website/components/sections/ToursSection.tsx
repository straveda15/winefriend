"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { tourWebsiteUrl } from "@/data/site";
import { Container } from "@/components/layout/Container";
import { FadeUp } from "@/components/animations/FadeUp";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { GrapevineDecoration } from "@/components/ui/GrapevineDecoration";
import { Img } from "@/components/ui/Img";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ToursSection({ preview = false }: { preview?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const image = section?.querySelector<HTMLElement>(".wf-tours-background-image");
    const content = section?.querySelector<HTMLElement>(".wf-tours-content");
    if (!section || !image || !content || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 78%",
        toggleActions: "play none none none",
        once: true,
      },
      defaults: { ease: "power3.out" },
    });
    timeline
      .fromTo(image, { scale: 1.08 }, { scale: 1, duration: 2.2, ease: "power2.out" }, 0)
      .fromTo(content, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.85 }, 0.15);

    return () => timeline.scrollTrigger?.kill();
  }, { scope: sectionRef });

  if (preview) {
    return (
    <section ref={sectionRef} id="wine-tours" className="wf-section wf-tours wf-tours-immersive" aria-labelledby="wf-tours-title">
      <div className="wf-tours-background" aria-hidden="true">
        <div className="wf-tours-background-image" />
        <div className="wf-tours-overlay" />
      </div>
      <div className="wf-tours-content">
        <p className="wf-tours-eyebrow">Wine Tours &amp; Experiences</p>
        <h2 id="wf-tours-title" className="wf-tours-title">
          Discover Nashik <span>Through Wine</span>
        </h2>
        <p className="wf-tours-description">
          Nashik Valley&apos;s wine country, explored through curated vineyard visits and personal wine experiences.
        </p>
        <div className="wf-tours-actions">
          <Button href="/wine-tours" className="wf-tours-button">Explore Wine Tours</Button>
        </div>
      </div>
    </section>
    );
  }

  return (
    <section id="wine-tours" className="wf-section wf-tours py-12 lg:py-18 bg-cream overflow-hidden">
      <GrapevineDecoration className="wf-vine wf-vine--bottom-right" />
      <Container className="wf-botanical-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <ImageReveal
            direction="right"
            className="wf-editorial-image relative aspect-[3/4] rounded-none overflow-hidden order-2 lg:order-1"
          >
            <div className="absolute inset-0 img-fallback-vineyard -z-10" />
            <Img
              src="/images/experiences/vineyard-landscape.webp"
              alt="Vineyard rows stretching toward a mountain landscape"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-3 border border-gold/20 rounded-xl pointer-events-none" />
          </ImageReveal>
          <div className="order-1 lg:order-2">
            <TextReveal>
              <p className="font-sans text-[13px] font-semibold uppercase tracking-[0.15em] text-burgundy mb-3">
                Wine Tours &amp; Experiences
              </p>
            </TextReveal>
            <TextReveal delay={0.1}>
              <h2 className="wf-display-heading font-serif text-3xl sm:text-4xl lg:text-6xl font-normal text-charcoal leading-[1.05] mb-6">
                Discover Nashik<br /><span className="italic text-burgundy">Through Wine</span>
              </h2>
            </TextReveal>
            <FadeUp delay={0.2}>
              <p className="text-charcoal-light font-sans text-base leading-8 mb-7 max-w-xl">
                Nashik Valley&apos;s wine country is explored through curated winery visits and personalised small-group outings for
                10–15 guests. A typical day includes morning tea, lunch, visits to four or five wineries such as Sula Vineyards,
                York Winery, and Vallee de Vin (Zampa), plus hotel pickup and drop-off. Special requests and visits to wineries
                in other Indian wine regions can also be arranged.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {tourWebsiteUrl && (
                  <a className="wf-action wf-action-primary" href={tourWebsiteUrl} target="_blank" rel="noreferrer">
                    Visit the Nashik Wine Tours website ↗
                  </a>
                )}
                <WhatsAppLink
                  className={tourWebsiteUrl ? "wf-action" : "wf-action wf-action-primary"}
                  message="Hello Wine Friend, I would like to plan a Nashik wine tour."
                >
                  Plan a tour on WhatsApp
                </WhatsAppLink>
                <Button href="/contact" variant="ghost">Send an enquiry</Button>
              </div>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
}
