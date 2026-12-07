import {
  ArrowUpRight,
  ArrowRight,
  BedDouble,
  Check,
  Footprints,
  Grape,
  Landmark,
  MapPin,
  Sparkles,
  TrainFront,
  UtensilsCrossed,
  UsersRound,
  Warehouse,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { FadeUp } from "@/components/animations/FadeUp";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Container } from "@/components/layout/Container";
import { GrapevineDecoration } from "@/components/ui/GrapevineDecoration";
import { Img } from "@/components/ui/Img";
import { tourWebsiteUrl } from "@/data/site";

const experiences: {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Wine Tasting",
    description: "Discover Indian wines, explore different varieties and enjoy guided tasting experiences.",
    image: "/images/business/wine-service-business.webp",
    imageAlt: "Wine being poured into a crystal decanter",
    icon: Wine,
  },
  {
    title: "Vineyard Walks",
    description: "Stroll through scenic vineyards and learn how grapes are grown.",
    image: "/images/experiences/winetours1.jpg",
    imageAlt: "Visitors walking through a vineyard in Nashik",
    icon: Footprints,
  },
  {
    title: "Wine & Food Pairing",
    description: "Experience the perfect combination of wine, food and local flavours.",
    image: "/images/hero/udit-chandra-ctKH9oC1AhU-unsplash.jpg",
    imageAlt: "A bottle and glass of wine in a vineyard setting",
    icon: UtensilsCrossed,
  },
  {
    title: "Grape Harvesting",
    description: "Be a part of the grape harvest and discover the seasonal side of winemaking.",
    image: "/images/journal/grape-harvest.webp",
    imageAlt: "Ripe wine grapes growing on the vine",
    icon: Grape,
  },
  {
    title: "Winery & Cellar Tours",
    description: "Go behind the scenes to see wine production, cellars and the winemaking process.",
    image: "/images/about/wine-cellar.webp",
    imageAlt: "Warmly lit cellar with wine bottles on wooden racks",
    icon: Warehouse,
  },
  {
    title: "Special Experiences",
    description: "From curated vineyard visits to unique and seasonal experiences.",
    image: "/images/about/imgHome2-home.jpg",
    imageAlt: "A guest enjoying wine among the vineyards",
    icon: Sparkles,
  },
];

const highlights: { label: string; icon: LucideIcon }[] = [
  { label: "Vineyard Visits & Winery Tours", icon: Grape },
  { label: "Guided Wine Tastings", icon: Wine },
  { label: "Wine & Food Pairing", icon: UtensilsCrossed },
  { label: "Heritage & Cultural Tours", icon: Landmark },
  { label: "Travel Support & Customised Experiences", icon: MapPin },
];

const heritage: { label: string; icon: LucideIcon }[] = [
  { label: "Nashik Darshan", icon: MapPin },
  { label: "Trimbakeshwar Temple", icon: Landmark },
  { label: "Panchavati & Ramkund", icon: Sparkles },
  { label: "Heritage Tours", icon: Footprints },
];

const visitServices: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Accommodation", description: "Vineyard stays & hotels", icon: BedDouble },
  { title: "Transportation", description: "Local & outstation travel", icon: TrainFront },
  { title: "Private & Group Tours", description: "For individuals, families and corporate groups", icon: UsersRound },
  { title: "Customised Experiences", description: "Tailored to your interests and schedule", icon: Sparkles },
];

const gatewayHighlights = [
  "Curated wine & vineyard experiences",
  "Local knowledge of Nashik’s wine region",
  "Options for private, group & customised tours",
];

export function WineToursPageView() {
  const tourHref = tourWebsiteUrl ?? "#experiences";

  return (
    <div className="wf-wine-tours-page">
      <section className="wf-wt-hero" aria-labelledby="wf-wt-hero-title">
        <Img
          src="/images/about/imgHome2-home.jpg"
          alt="A guest raises a glass above the Nashik vineyards"
          fill
          preload
          sizes="100vw"
          className="wf-wt-hero-image object-cover"
        />
        <div className="wf-wt-hero-overlay" aria-hidden="true" />
        <div className="wf-wt-hero-visual">
          <Img
            src="/images/hero/udit-chandra-ctKH9oC1AhU-unsplash.jpg"
            alt="A bottle of red wine, a glass and grapes"
            fill
            sizes="(max-width: 767px) 0px, (max-width: 1023px) 28vw, 26vw"
            className="object-cover"
          />
        </div>
        <Container className="wf-wt-hero-container">
          <div className="wf-wt-hero-copy">
            <TextReveal>
              <p className="wf-wt-eyebrow">Wine Tours &amp; Experiences</p>
            </TextReveal>
            <TextReveal delay={0.08}>
              <h1 id="wf-wt-hero-title" className="wf-display-heading wf-wt-hero-title">
                Discover Nashik.<br /><span className="wf-wt-hero-title-line">Experience More.</span>
              </h1>
            </TextReveal>
            <FadeUp delay={0.16}>
              <p className="wf-wt-hero-description">
                Explore vineyards, visit renowned wineries, enjoy wine tastings and immerse yourself in the wine and cultural experiences of Nashik – India’s wine destination.
              </p>
              <a className="wf-wt-button wf-wt-button-gold" href={tourHref} target={tourWebsiteUrl ? "_blank" : undefined} rel={tourWebsiteUrl ? "noreferrer" : undefined}>
                Explore Nashik Wine Tours <ArrowUpRight aria-hidden="true" />
              </a>
            </FadeUp>
          </div>
        </Container>
      </section>

      <section className="wf-wt-highlights" aria-label="Wine tour highlights">
        <Container className="wf-wt-highlight-list">
          {highlights.map(({ label, icon: Icon }) => (
            <div className="wf-wt-highlight" key={label}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </Container>
      </section>

      <section className="wf-wt-section wf-wt-experiences" id="experiences" aria-labelledby="wf-wt-experiences-title">
        <Container>
          <FadeUp className="wf-wt-section-heading">
            <p className="wf-wt-kicker">A taste of Nashik</p>
            <h2 id="wf-wt-experiences-title" className="wf-display-heading">Explore Wine Experiences</h2>
            <p>A glimpse of the memorable wine and vineyard experiences you can enjoy in Nashik.</p>
          </FadeUp>
          <div className="wf-wt-experience-grid">
            {experiences.map(({ title, description, image, imageAlt, icon: Icon }, index) => (
              <FadeUp className="wf-wt-experience-item" key={title} delay={index * 0.06} y={24}>
                <article className="wf-wt-experience-card">
                  <ImageReveal direction="up" className="wf-wt-card-image">
                    <Img src={image} alt={imageAlt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover" />
                  </ImageReveal>
                  <div className="wf-wt-card-copy">
                    <span className="wf-wt-card-icon"><Icon aria-hidden="true" /></span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      <section className="wf-wt-section wf-wt-heritage" aria-labelledby="wf-wt-heritage-title">
        <Container className="wf-wt-split">
          <ImageReveal direction="right" className="wf-wt-heritage-image">
            <Img
              src="/images/experiences/nashik-heritage.jpg"
              alt="Historic temple architecture and lush green hills in Nashik"
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="wf-wt-heritage-copy">
            <FadeUp>
              <p className="wf-wt-kicker">Beyond the vineyards</p>
              <h2 id="wf-wt-heritage-title" className="wf-display-heading">Discover the Heritage of Nashik</h2>
              <p className="wf-wt-section-lede">Beyond vineyards, Nashik offers a rich cultural and spiritual heritage.</p>
            </FadeUp>
            <div className="wf-wt-heritage-list">
              {heritage.map(({ label, icon: Icon }) => (
                <FadeUp className="wf-wt-heritage-item" key={label}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </FadeUp>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="wf-wt-plan" aria-labelledby="wf-wt-plan-title">
        <Container className="wf-wt-plan-layout">
          <div className="wf-wt-plan-intro">
            <p className="wf-wt-kicker wf-wt-kicker-light">Travel with ease</p>
            <h2 id="wf-wt-plan-title" className="wf-display-heading">Plan Your Visit to Nashik</h2>
            <p>Everything you need for a comfortable and well-planned wine experience.</p>
          </div>
          <div className="wf-wt-service-list">
            {visitServices.map(({ title, description, icon: Icon }) => (
              <div className="wf-wt-service" key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="wf-wt-section wf-wt-gateway" aria-labelledby="wf-wt-gateway-title">
        <Container className="wf-wt-split wf-wt-gateway-layout">
          <ImageReveal direction="left" className="wf-wt-gateway-image">
            <Img
              src="/images/about/imgHome2-home.jpg"
              alt="A visitor enjoying a glass of wine in Nashik’s wine country"
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="wf-wt-gateway-copy">
            <FadeUp>
              <p className="wf-wt-kicker">Made for curious travellers</p>
              <h2 id="wf-wt-gateway-title" className="wf-display-heading">Your Gateway to Nashik’s Wine Experiences</h2>
              <p className="wf-wt-section-lede">
                Nashik Wine Tours is our dedicated wine tourism platform, offering curated winery visits, tasting experiences and local explorations in and around Nashik.
              </p>
            </FadeUp>
            <ul className="wf-wt-check-list">
              {gatewayHighlights.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}
            </ul>
            <a className="wf-wt-button wf-wt-button-burgundy" href={tourHref} target={tourWebsiteUrl ? "_blank" : undefined} rel={tourWebsiteUrl ? "noreferrer" : undefined}>
              Explore Nashik Wine Tours <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>

      <section className="wf-wt-final-cta wf-cta" aria-labelledby="wf-wt-final-title">
        <Img
          src="/images/about/wine-cellar.webp"
          alt="Warmly lit wine cellar lined with wooden bottle racks"
          fill
          sizes="100vw"
          className="wf-wt-final-image object-cover"
        />
        <div className="cta-burgundy-overlay absolute inset-0" aria-hidden="true" />
        <GrapevineDecoration className="wf-vine wf-vine--bottom-right wf-vine--cta" variant="champagne" />
        <Container className="wf-botanical-content wf-wt-final-copy">
          <FadeUp className="wf-wt-final-content">
            <p className="wf-wt-kicker wf-wt-kicker-light">Your next great day out</p>
            <h2 id="wf-wt-final-title" className="cta-heading font-serif text-3xl sm:text-4xl lg:text-6xl font-normal text-white leading-[1.05] max-w-3xl mx-auto mb-6">Ready to Experience Nashik?</h2>
            <p className="cta-desc font-sans text-base leading-7 max-w-2xl mx-auto mb-9">Explore the vineyards, discover new wines and create memorable experiences in India’s wine country.</p>
            <a className="wf-wt-button wf-cta-button wf-wt-final-button" href={tourHref} target={tourWebsiteUrl ? "_blank" : undefined} rel={tourWebsiteUrl ? "noreferrer" : undefined}>
              {tourWebsiteUrl ? "Visit NashikWineTours.com" : "Explore Wine Experiences"} <ArrowRight aria-hidden="true" />
            </a>
          </FadeUp>
        </Container>
      </section>
    </div>
  );
}
