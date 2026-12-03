import { ArrowDown } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";

export function AboutHero() {
  return (
    <section className="wf-about-hero wf-section">
      <Container className="wf-about-hero-content">
        <div className="wf-about-hero-copy-col">
          <p className="wf-about-hero-kicker">About Us</p>
          <h1 className="wf-about-hero-title wf-display-heading">
            <span className="wf-about-hero-title-desktop">More Than a Business.<br />A Passion for Everything Wine.</span>
            <span className="wf-about-hero-title-mobile">More Than a<br />Business. A Passion<br />for Everything Wine.</span>
          </h1>
          <p className="wf-about-hero-copy">
            Wine Friend, a brand of Kamaltara Enterprises, brings together wine accessories,
            thoughtful craftsmanship and wine experiences. Rooted in Nashik, India’s wine
            country, our journey is driven by a simple philosophy: making every wine
            experience more meaningful.
          </p>
          <div className="wf-about-hero-actions">
            <Button href="#our-journey" variant="primary" icon={false} className="wf-about-hero-primary">
              Our Journey <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
            <Button href="/products" variant="secondary" className="wf-about-hero-secondary wf-hero-outline">
              Explore Products
            </Button>
          </div>
        </div>
        <div className="wf-about-hero-visual">
          <Img
            src="/images/about/about-hero-studio.jpg"
            alt="Wine bottle, red wine glass, fresh purple grapes and grapevine leaves"
            fill
            priority
            sizes="(max-width: 767px) 92vw, 44vw"
            className="wf-about-hero-visual-img object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
