import { Container } from "@/components/layout/Container";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Img } from "@/components/ui/Img";

interface EditorialPageHeroProps {
  kicker: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  variant?: "default" | "about";
  heroClassName?: string;
}

export function EditorialPageHero({
  kicker,
  title,
  description,
  image,
  imageAlt,
  variant = "default",
  heroClassName = "",
}: EditorialPageHeroProps) {
  if (variant === "about") {
    return (
      <section className={`wf-about-hero wf-section ${heroClassName}`}>
        <Container className="wf-about-hero-content">
          <div className="wf-about-hero-copy-col">
            <TextReveal><p className="wf-about-hero-kicker">{kicker}</p></TextReveal>
            <TextReveal delay={.1}><h1 className="wf-about-hero-title wf-display-heading">{title}</h1></TextReveal>
            {description && (
              <TextReveal delay={.2}><p className="wf-about-hero-copy">{description}</p></TextReveal>
            )}
          </div>
        </Container>
        <div className="wf-about-hero-visual wf-products-hero-visual">
          <Img
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="(max-width: 767px) 92vw, 48vw"
            className="wf-about-hero-visual-img object-cover"
          />
        </div>
      </section>
    );
  }

  return (
    <section className="wf-page-hero wf-section bg-ivory">
      <Container className="wf-page-hero-grid grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="wf-page-hero-copy">
          <TextReveal><p className="wf-collection-kicker">{kicker}</p></TextReveal>
          <TextReveal delay={.1}><h1 className="wf-page-title">{title}</h1></TextReveal>
          {description && (
            <TextReveal delay={.2}><p className="wf-page-lede">{description}</p></TextReveal>
          )}
        </div>
        <ImageReveal direction="left" className="wf-page-hero-image relative overflow-hidden bg-cream">
          <Img src={image} alt={imageAlt} fill preload sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover object-center" />
        </ImageReveal>
      </Container>
    </section>
  );
}
