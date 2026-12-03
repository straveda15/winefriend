import { Container } from "@/components/layout/Container";
import { Img } from "@/components/ui/Img";

const columnOneIntro =
  "\u201cWINE FRIEND\u201d is a registered Trade Mark of the renowned company KAMALTARA ENTERPRISES based in Nashik in the state of Maharashtra situated around 180 kilometers from Mumbai in India.";

const columnTwoParagraphs = [
  "Kamaltara Enterprises is owned and operated for the past two decades by Mr. Manoj Jagtap, \u201cThe Wine Friend\u201d who is born and raised in the Nashik Valley, a veteran of the Indian Wine Industry.",
  "We also supply Wine Glasses, Wine Openers, Wine Preservation Systems, Decanters, etc. The products offered by us are acknowledged for their intricate designs, excellent finish, and elegant appearance.",
  "In addition to this, we are also engaged in organising Vineyard trails,  Winery Visits and Wine Tours in the Nashik Valley, we are the most known name as a wine tour operator in the Nashik Valley. We are also a member of the \u201cAll India Wine Producers Association (AIWPA)\u201d, Travel Agents Association of Nashik (TAAN) and Enterprising Travel Agents Association (ETAA) we keep up to date with trends to ensure our guests enjoy the best possible experience on their winery tours of Nashik Valley or wineries accross India.",
];

const columnThreeParagraphs = [
  "Kamaltara Enterprises is engaged in the business of import of a wide range of Wine bottle Corks from \u201dAmorim Corks S. A. in Portugal, PVC Shrink sleeves & polylaminate capsules, Muselets/wirehoods for champagne bottles, Champagne Capsules from Italy, Wine Openers from China and also engaged in manufacturing of Wooden, Acrylic, Stainless Steel or Wrought Iron Wine stands / Wine Racks and other wine-related promotional materials.",
  "Leveraging on a competent workforce, we are able to manufacture the products according to the market trends and clients' specifications. Our quality controllers keep an eye on the production process and make sure that quality is maintained at all the stages of production. We ensure that finished products are free from all defects and are in accordance with international quality standards. Moreover, we accept payment via UPI, Cash, Demand Drafts, or Bank Transfers for the convenience of our clients.",
];

function BarrelAndGrapeIllustration() {
  return (
    <svg className="wf-about-overview-barrel-art" viewBox="0 0 210 112" fill="none" aria-hidden="true">
      <ellipse cx="72" cy="58" rx="44" ry="33" stroke="currentColor" strokeWidth="1.25" />
      <path d="M40 33c18 11 18 39 0 50" stroke="currentColor" strokeWidth="1.2" />
      <path d="M55 27c14 14 14 48 0 62" stroke="currentColor" strokeWidth="1.1" />
      <path d="M89 27c-14 14-14 48 0 62" stroke="currentColor" strokeWidth="1.1" />
      <path d="M104 33c-18 11-18 39 0 50" stroke="currentColor" strokeWidth="1.2" />
      <path d="M29 48h86M29 68h86" stroke="currentColor" strokeWidth="1.15" opacity="0.72" />
      <circle cx="72" cy="58" r="4" stroke="currentColor" strokeWidth="1.1" />
      <path d="M148 36c6-9 17-14 27-11-5 9-14 14-27 11Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M148 36c-10-4-19-1-25 6 7 4 16 4 25-6Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M148 25c-2 7-1 13 0 19" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="141" cy="52" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="153" cy="51" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="164" cy="55" r="5.2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="136" cy="63" r="5.2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="148" cy="62" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="160" cy="65" r="5.2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="143" cy="73" r="5.1" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="154" cy="74" r="5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="148" cy="84" r="4.6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M16 94c48 4 128 4 178-1" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
    </svg>
  );
}

function VineyardLineIllustration() {
  return (
    <svg className="wf-about-overview-vineyard-line" viewBox="0 0 920 96" fill="none" aria-hidden="true">
      <path d="M12 68c95-18 190-22 295-6 110 16 218 12 315-8 92-18 192-14 286 6" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M62 76 96 54M114 78 144 54M166 78 192 55M218 80 240 57M272 82 288 60" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d="M352 60c0-10 3-18 5-22 2 4 5 12 5 22Z" stroke="currentColor" strokeWidth="1.05" />
      <path d="M366 61c0-8 2-14 4-17 2 3 4 9 4 17Z" stroke="currentColor" strokeWidth="1" />
      <path d="M392 60V43l22-11 22 11v17" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M408 60V49h12v11" stroke="currentColor" strokeWidth="1" />
      <path d="M448 59c0-11 3-19 5-23 2 4 5 12 5 23Z" stroke="currentColor" strokeWidth="1.05" />
      <path d="M498 62c28-14 58-15 88-2" stroke="currentColor" strokeWidth="1" opacity="0.65" />
      <path d="M628 56 604 82M676 54 658 82M724 53 712 81M772 54 766 81M820 57 822 82M868 62 878 82" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d="M618 67c72-4 150-3 240 4M610 76c80-3 164-2 258 4" stroke="currentColor" strokeWidth=".95" strokeDasharray="3 4" opacity="0.55" />
    </svg>
  );
}

export function AboutOverview() {
  return (
    <section className="wf-section wf-about-overview" aria-labelledby="wf-about-overview-title">
      <Container className="wf-about-overview-content">
        <header className="wf-about-overview-header">
          <p className="wf-about-overview-eyebrow">WELCOME TO</p>
          <h2 id="wf-about-overview-title" className="wf-about-overview-title">WINE FRIEND</h2>
          <p className="wf-about-overview-subtitle wf-display-heading">About Our Company</p>
        </header>

        <div className="wf-about-overview-columns">
          <div className="wf-about-overview-col wf-about-overview-col--intro">
            <p>{columnOneIntro}</p>
            <figure className="wf-about-overview-media">
              <Img
                src="/images/experiences/vineyard-landscape.webp"
                alt="Vineyard rows in Nashik Valley"
                fill
                sizes="(max-width: 767px) 92vw, 28vw"
                className="object-cover"
              />
            </figure>
          </div>

          <div className="wf-about-overview-col">
            {columnTwoParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="wf-about-overview-col wf-about-overview-col--craft">
            {columnThreeParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="wf-about-overview-illustration">
              <BarrelAndGrapeIllustration />
            </div>
          </div>
        </div>

        <div className="wf-about-overview-bottom-art">
          <VineyardLineIllustration />
        </div>
      </Container>
    </section>
  );
}
