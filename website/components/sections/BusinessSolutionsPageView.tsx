"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import {
  Boxes,
  Building2,
  ChevronRight,
  ClipboardList,
  Gift,
  Globe,
  Handshake,
  Layers,
  MessageSquare,
  PackageCheck,
  Paintbrush,
  Sparkles,
  Store,
  Users,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { GrapevineDecoration } from "@/components/ui/GrapevineDecoration";
import { Img } from "@/components/ui/Img";
import type { Product } from "@winefriend/shared/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const serveSegments = [
  {
    title: "Wineries & Wine Producers",
    description:
      "Wine and champagne corks, capsules, glassware, decanters, preservation systems and promotional materials tailored to client specifications.",
    image: "/images/experiences/vineyard-landscape.webp",
    alt: "Vineyard rows in Nashik Valley",
    icon: Wine,
  },
  {
    title: "Hotels, Restaurants & Hospitality",
    description:
      "Wine service accessories, glassware, decanters, corkscrews and preservation systems for hotel, dining and hospitality settings.",
    image: "/images/business/wine-service-business.webp",
    alt: "Wine poured into a crystal decanter during hospitality service",
    icon: UtensilsCrossed,
  },
  {
    title: "Corporate Gifting & Events",
    description:
      "Wine accessories, presentation sets and promotional materials prepared for corporate gifting and special event enquiries.",
    image: "/images/categories/business-wine-gifting.webp",
    alt: "Curated wine gift box packaging",
    icon: Gift,
  },
  {
    title: "Retailers & Distributors",
    description:
      "A curated range of wine accessories, bottle holders and display racks suited for retail and distribution requirements.",
    image: "/images/about/wine-cellar.webp",
    alt: "Wooden wine display racks stocked with wine bottles",
    icon: Store,
  },
];

const solutionPillars = [
  {
    title: "Bulk Product Supply",
    description:
      "Reliable supply of imported wine corks, closures, accessories and related products in commercial quantities.",
    icon: Boxes,
  },
  {
    title: "Customised Products",
    description:
      "Products manufactured or imported and customised according to client specifications and current market trends.",
    icon: Paintbrush,
  },
  {
    title: "Promotional & Corporate Gifting",
    description:
      "Thoughtful wine-related gifts and promotional materials tailored for corporates, events and brand activations.",
    icon: Gift,
  },
  {
    title: "Product Sourcing",
    description:
      "Dedicated sourcing of specialised wine closures, openers, glassware and display pieces for your requirements.",
    icon: Globe,
  },
];

const approachSteps = [
  {
    step: "01",
    title: "Share Your Requirement",
    description: "Tell us about your product, quantity, customisation and application needs.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Explore Suitable Options",
    description: "We review your requirement and suggest suitable products and customisation possibilities.",
    icon: ClipboardList,
  },
  {
    step: "03",
    title: "Proposal & Confirmation",
    description: "We share product details, pricing, quantities and timelines for confirmation.",
    icon: Handshake,
  },
  {
    step: "04",
    title: "Order Fulfilment",
    description: "Upon confirmation, we coordinate production, quality checks, supply and delivery.",
    icon: PackageCheck,
  },
];

const whyChooseItems = [
  {
    title: "Industry Experience",
    description: "Owned and operated by Manoj Jagtap in Nashik, serving India’s wine ecosystem.",
    icon: Building2,
  },
  {
    title: "Diverse Product Range",
    description: "A wide selection of imported closures, accessories, glassware, racks and barrel furniture.",
    icon: Layers,
  },
  {
    title: "Customisation Expertise",
    description: "Manufactured and customised to client specifications with quality checks at every stage.",
    icon: Sparkles,
  },
  {
    title: "Personalised Support",
    description: "Direct consultation with convenient UPI, cash, demand draft and bank transfer options.",
    icon: Users,
  },
];

const glimpseGallery = [
  {
    src: "/images/serving/productimg.webp",
    alt: "Wine corks, capsules, openers and glassware showcased at an exhibition",
  },
  {
    src: "/images/categories/wine-accessories-display.webp",
    alt: "Wine bottles, decanter and display holders arranged for tasting",
  },
  {
    src: "/images/about/aboutimg4.jpg",
    alt: "Wine Friend exhibition stall display",
  },
  {
    src: "/images/serving/Rustic Barrel Wine Tasting Table.png",
    alt: "Custom rustic barrel wine tasting table and stools",
  },
  {
    src: "/images/about/homewinetours.jpg",
    alt: "Kamaltara Enterprises barrel furniture showcase",
  },
];

type RangeCard = {
  title: string;
  image: string;
  alt: string;
  href: string;
};

function buildProductRange(products: Product[]): RangeCard[] {
  const findProduct = (matcher: (product: Product) => boolean) => products.find(matcher);
  const firstImg = (product?: Product) => product?.images?.[0];

  const opener = findProduct((p) => p.slug === "corkscrew" || p.slug === "wine-stopper");
  const glassware = findProduct((p) => p.slug === "wine-decanter");
  const rack = findProduct((p) => p.slug === "wine-rack" || p.slug === "zig-zag-wine-bottle-holder");
  const barrel = findProduct((p) => p.slug === "barrel-furniture");

  return [
    {
      title: "Wine Corks & Closures",
      image: "/images/serving/productimg.webp",
      alt: "Imported wine bottle corks, shrink sleeves, capsules and closures",
      href: "/products",
    },
    {
      title: "Openers & Accessories",
      image: firstImg(opener) ?? "/images/serving/corkscrew.png",
      alt: opener?.name ?? "Wine corkscrew opener and accessories",
      href: opener ? `/products/${opener.slug}` : "/products",
    },
    {
      title: "Glassware",
      image: firstImg(glassware) ?? "/images/serving/Decane.png",
      alt: glassware?.name ?? "Crystal wine decanter and glassware",
      href: glassware ? `/products/${glassware.slug}` : "/products",
    },
    {
      title: "Wine Racks & Storage",
      image: firstImg(rack) ?? "/images/serving/bottlerack.png",
      alt: rack?.name ?? "Wooden, acrylic and metal wine racks",
      href: rack ? `/products/${rack.slug}` : "/products",
    },
    {
      title: "Barrel Furniture & Decor",
      image: firstImg(barrel) ?? "/images/serving/Rustic Barrel Wine Tasting Table.png",
      alt: barrel?.name ?? "Handcrafted wine barrel furniture and tasting tables",
      href: barrel ? `/products/${barrel.slug}` : "/products",
    },
    {
      title: "Gift Sets & Custom Products",
      image: "/images/categories/business-wine-gifting.webp",
      alt: "Wine gift sets and customised business packaging",
      href: "/contact",
    },
  ];
}

export function BusinessSolutionsPageView({ products }: { products: Product[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const productRange = buildProductRange(products);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".wf-biz-reveal", rootRef.current).forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          },
        );
      });

      const glimpseCards = gsap.utils.toArray<HTMLElement>(".wf-biz-glimpse-frame", rootRef.current);
      if (glimpseCards.length) {
        gsap.fromTo(
          glimpseCards,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".wf-biz-glimpse-strip",
              start: "top 86%",
              once: true,
            },
          },
        );
      }
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="wf-biz-page">
      {/* 1. Split Hero */}
      <section className="wf-section wf-biz-hero" aria-labelledby="wf-biz-hero-title">
        <GrapevineDecoration className="wf-vine wf-vine--top-right wf-vine--about" variant="champagne" />
        <Container className="wf-botanical-content wf-biz-container">
          <div className="wf-biz-hero-grid">
            <div className="wf-biz-hero-copy">
              <p className="wf-biz-hero-eyebrow">BUSINESS SOLUTIONS</p>
              <h1 id="wf-biz-hero-title" className="wf-biz-hero-title wf-display-heading">
                Wine Solutions for Businesses That Value Quality.
              </h1>
              <p className="wf-biz-hero-description">
                From bulk supply to customised products, Kamaltara Enterprises partners with
                wineries, hospitality brands, retailers and organisations to deliver reliable,
                wine-focused solutions.
              </p>
              <div className="wf-biz-hero-actions">
                <Button href="/contact" variant="primary" className="wf-biz-hero-primary">
                  Discuss Your Requirement
                </Button>
                <Button href="/products" variant="secondary" icon={false} className="wf-biz-hero-secondary wf-hero-outline">
                  Explore Our Products
                </Button>
              </div>
            </div>

            <div className="wf-biz-hero-media">
              <Img
                src="/images/categories/business-wine-gifting.webp"
                alt="Wine gifts and accessories arranged for business supply"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="wf-biz-hero-media-frame" aria-hidden="true" />
            </div>
          </div>

        </Container>
      </section>

      {/* 2. Who We Serve */}
      <section className="wf-section wf-biz-section wf-biz-serve wf-biz-reveal" aria-labelledby="wf-biz-serve-title">
        <Container className="wf-biz-container">
          <header className="wf-biz-header">
            <h2 id="wf-biz-serve-title" className="wf-biz-section-title">
              Who We Serve
            </h2>
            <p className="wf-biz-section-subtitle">
              Solutions tailored for businesses across the wine and hospitality ecosystem.
            </p>
          </header>

          <div className="wf-biz-serve-grid">
            {serveSegments.map(({ title, description, image, alt, icon: Icon }) => (
              <article key={title} className="wf-biz-serve-card">
                <div className="wf-biz-serve-media">
                  <Img
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <span className="wf-biz-serve-badge" aria-hidden="true">
                    <Icon />
                  </span>
                </div>
                <div className="wf-biz-serve-body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Our Business Solutions */}
      <section className="wf-section wf-biz-section wf-biz-solutions wf-biz-reveal" aria-labelledby="wf-biz-solutions-title">
        <Container className="wf-biz-container">
          <header className="wf-biz-header">
            <h2 id="wf-biz-solutions-title" className="wf-biz-section-title">
              Our Business Solutions
            </h2>
            <p className="wf-biz-section-subtitle">
              A comprehensive range of solutions to support your business needs.
            </p>
          </header>

          <div className="wf-biz-solutions-grid">
            {solutionPillars.map(({ title, description, icon: Icon }) => (
              <div key={title} className="wf-biz-solution-item">
                <span className="wf-biz-solution-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Product Range for Businesses */}
      <section className="wf-section wf-biz-section wf-biz-range wf-biz-reveal" aria-labelledby="wf-biz-range-title">
        <Container className="wf-biz-container">
          <div className="wf-biz-range-shell">
            <div className="wf-biz-range-lead">
              <h2 id="wf-biz-range-title">Product Range for Businesses</h2>
              <p>
                A wide selection of wine-related products and accessories to meet diverse
                business needs.
              </p>
              <Link href="/products" className="wf-biz-range-link">
                Browse all products
              </Link>
            </div>

            <div className="wf-biz-range-grid">
              {productRange.map(({ title, image, alt, href }) => (
                <Link key={title} href={href} className="wf-biz-range-item">
                  <div className="wf-biz-range-thumb">
                    <Img
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 14vw"
                      className="object-cover"
                    />
                  </div>
                  <span>{title}</span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Our Approach */}
      <section className="wf-section wf-biz-section wf-biz-approach wf-biz-reveal" aria-labelledby="wf-biz-approach-title">
        <Container className="wf-biz-container">
          <header className="wf-biz-header">
            <h2 id="wf-biz-approach-title" className="wf-biz-section-title">
              Our Approach
            </h2>
            <p className="wf-biz-section-subtitle">
              A simple, collaborative process from requirement to fulfilment.
            </p>
          </header>

          <div className="wf-biz-approach-track">
            {approachSteps.map(({ step, title, description, icon: Icon }, index) => (
              <div key={step} className="wf-biz-approach-step">
                <div className="wf-biz-approach-head">
                  <span className="wf-biz-approach-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  {index < approachSteps.length - 1 && (
                    <ChevronRight className="wf-biz-approach-chevron" aria-hidden="true" />
                  )}
                </div>
                <h3>
                  <span>{step}.</span> {title}
                </h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Why Choose WineFriend? */}
      <section className="wf-biz-why wf-biz-reveal" aria-labelledby="wf-biz-why-title">
        <Container className="wf-biz-container wf-biz-why-grid">
          <div className="wf-biz-why-heading">
            <h2 id="wf-biz-why-title">
              Why Choose
              <br />
              Wine Friend?
            </h2>
          </div>

          <div className="wf-biz-why-items">
            {whyChooseItems.map(({ title, description, icon: Icon }) => (
              <div key={title} className="wf-biz-why-item">
                <span className="wf-biz-why-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. A Glimpse of Our Work */}
      <section className="wf-section wf-biz-section wf-biz-glimpse wf-biz-reveal" aria-labelledby="wf-biz-glimpse-title">
        <Container className="wf-biz-container">
          <header className="wf-biz-header">
            <h2 id="wf-biz-glimpse-title" className="wf-biz-section-title">
              A Glimpse of Our Work
            </h2>
            <p className="wf-biz-section-subtitle">
              Product displays, exhibition showcases and business supplies from Wine Friend.
            </p>
          </header>

          <div className="wf-biz-glimpse-strip">
            {glimpseGallery.map(({ src, alt }) => (
              <figure key={src} className="wf-biz-glimpse-frame">
                <Img
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 639px) 70vw, (max-width: 1023px) 32vw, 18vw"
                  className="object-cover"
                />
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Final Vineyard CTA */}
      <section className="wf-biz-cta wf-biz-reveal" aria-labelledby="wf-biz-cta-title">
        <div className="wf-biz-cta-bg" aria-hidden="true">
          <Img
            src="/images/experiences/vineyard-landscape.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="wf-biz-cta-scrim" />
        </div>
        <Container className="wf-biz-cta-content">
          <h2 id="wf-biz-cta-title">Have a Business Requirement?</h2>
          <p>Let&apos;s discuss your product, customisation or bulk supply needs.</p>
          <Button href="/contact" variant="primary" className="wf-biz-cta-button">
            Get in Touch
          </Button>
        </Container>
      </section>
    </div>
  );
}
