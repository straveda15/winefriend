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
    <svg className="wf-about-overview-barrel-art" viewBox="0 0 220 118" fill="none" aria-hidden="true">
      {/* Oak wine barrel with stave lines, hoops, and bung */}
      <ellipse cx="74" cy="60" rx="45" ry="34" stroke="currentColor" strokeWidth="1.25" />
      <path d="M37 37c19 11 19 35 0 46" stroke="currentColor" strokeWidth="1.15" />
      <path d="M51 29c14 14 14 48 0 62" stroke="currentColor" strokeWidth="1.05" />
      <path d="M62 27c7 15 7 51 0 66" stroke="currentColor" strokeWidth=".85" opacity="0.7" />
      <path d="M86 27c-7 15-7 51 0 66" stroke="currentColor" strokeWidth=".85" opacity="0.7" />
      <path d="M97 29c-14 14-14 48 0 62" stroke="currentColor" strokeWidth="1.05" />
      <path d="M111 37c-19 11-19 35 0 46" stroke="currentColor" strokeWidth="1.15" />
      <path d="M30 49h88M30 71h88" stroke="currentColor" strokeWidth="1.2" opacity="0.82" />
      <path d="M33 45h82M33 75h82" stroke="currentColor" strokeWidth=".8" opacity="0.55" />
      <circle cx="74" cy="60" r="4.2" stroke="currentColor" strokeWidth="1.15" />
      <circle cx="74" cy="60" r="1.5" fill="currentColor" opacity="0.6" />
      {/* Grape cluster & vine leaf */}
      <path d="M154 36c6-10 18-15 29-11-5 9-15 15-29 11Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M154 36c-10-4-19-1-25 6 7 4 16 4 25-6Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M154 24c-2 8-1 14 0 21" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M161 31c6-2 11-4 15-5" stroke="currentColor" strokeWidth=".85" opacity="0.65" />
      <circle cx="147" cy="53" r="5.6" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="159" cy="52" r="5.6" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="170" cy="56" r="5.3" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="142" cy="64" r="5.3" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="154" cy="63" r="5.6" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="166" cy="66" r="5.3" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="149" cy="74" r="5.2" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="160" cy="75" r="5" stroke="currentColor" strokeWidth="1.18" />
      <circle cx="154" cy="85" r="4.6" stroke="currentColor" strokeWidth="1.18" />
      <path d="M16 98c50 4 134 4 188-1" stroke="currentColor" strokeWidth=".95" strokeDasharray="3 4" opacity="0.55" />
    </svg>
  );
}

function VineyardLineIllustration() {
  return (
    <svg className="wf-about-overview-vineyard-line" viewBox="0 0 1120 132" fill="none" aria-hidden="true">
      {/* Flanking editorial rules */}
      <line x1="20" y1="78" x2="150" y2="78" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <line x1="970" y1="78" x2="1100" y2="78" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />

      {/* Rolling hills */}
      <path d="M198 76c74-24 148-30 226-14" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" opacity="0.72" />
      <path d="M236 74c52-14 108-14 162-2" stroke="currentColor" strokeWidth=".85" strokeLinecap="round" opacity="0.45" />
      <path d="M680 64c82-22 162-16 242 12" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" opacity="0.72" />
      <path d="M712 72c58-12 118-8 176 5" stroke="currentColor" strokeWidth=".85" strokeLinecap="round" opacity="0.45" />

      {/* Left cypress trees */}
      <path d="M402 74c0-18 4-30 7-37 3 7 7 19 7 37Z" stroke="currentColor" strokeWidth="1.1" fill="#f4efe5" />
      <path d="M409 42v32" stroke="currentColor" strokeWidth=".8" opacity="0.55" />
      <path d="M424 74c0-14 3-24 5.5-29 2.5 5 5.5 15 5.5 29Z" stroke="currentColor" strokeWidth="1.05" fill="#f4efe5" />
      <path d="M429.5 49v25" stroke="currentColor" strokeWidth=".75" opacity="0.5" />

      {/* Winery estate villa */}
      {/* Left wing */}
      <path d="M452 75V58h72v17" stroke="currentColor" strokeWidth="1.15" fill="#faf7f0" />
      <path d="M447 58l10-9h67v9Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" fill="#f4efe5" />
      <path d="M463 75v-8a4 4 0 0 1 8 0v8M479 75v-8a4 4 0 0 1 8 0v8M495 75v-8a4 4 0 0 1 8 0v8M510 75v-8a4 4 0 0 1 8 0v8" stroke="currentColor" strokeWidth=".95" />
      {/* Right main two-story villa */}
      <path d="M524 75V49h78v26" stroke="currentColor" strokeWidth="1.2" fill="#faf7f0" />
      <path d="M518 49l16-12h58l16 12Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" fill="#f4efe5" />
      <path d="M542 37v-6h6v6" stroke="currentColor" strokeWidth="1" />
      <rect x="537" y="53" width="6" height="6" rx="1" stroke="currentColor" strokeWidth=".9" />
      <rect x="556" y="53" width="6" height="6" rx="1" stroke="currentColor" strokeWidth=".9" />
      <rect x="578" y="53" width="6" height="6" rx="1" stroke="currentColor" strokeWidth=".9" />
      <path d="M535 75v-10a5 5 0 0 1 10 0v10M554 75v-10a5 5 0 0 1 10 0v10M576 75v-10a5 5 0 0 1 10 0v10" stroke="currentColor" strokeWidth="1" />

      {/* Right cypress trees & shrubs */}
      <path d="M628 74c0-17 4-29 7-35 3 6 7 18 7 35Z" stroke="currentColor" strokeWidth="1.1" fill="#f4efe5" />
      <path d="M635 44v30" stroke="currentColor" strokeWidth=".8" opacity="0.55" />
      <path d="M649 74c0-13 3-22 5-27 2 5 5 14 5 27Z" stroke="currentColor" strokeWidth="1.05" fill="#f4efe5" />
      <path d="M604 75c5-6 14-6 20 0M662 75c6-5 15-5 21 0M438 75c4-4 10-4 14 0" stroke="currentColor" strokeWidth=".95" opacity="0.7" />

      {/* Horizon base */}
      <path d="M210 76c210-3 485-3 700 0" stroke="currentColor" strokeWidth="1.05" />

      {/* Perspective vineyard rows radiating outward */}
      <path d="M548 78L520 120M572 78L600 120" stroke="currentColor" strokeWidth="1.15" />
      <path d="M530 78L455 120M590 78L665 120" stroke="currentColor" strokeWidth="1.15" />
      <path d="M506 78L385 119M614 78L735 119" stroke="currentColor" strokeWidth="1.1" />
      <path d="M478 78L318 117M642 78L802 117" stroke="currentColor" strokeWidth="1.05" />
      <path d="M446 78L255 114M674 78L865 114" stroke="currentColor" strokeWidth="1" opacity="0.88" />
      <path d="M410 78L198 110M710 78L922 110" stroke="currentColor" strokeWidth=".95" opacity="0.78" />
      <path d="M368 78L178 102M752 78L942 102" stroke="currentColor" strokeWidth=".9" opacity="0.65" />

      {/* Etched vine foliage & trellis posts along rows */}
      <path d="M505 84l-3 5M487 95l-3 6M468 106l-4 7M615 84l3 5M633 95l3 6M652 106l4 7" stroke="currentColor" strokeWidth="1" opacity="0.75" />
      <path d="M474 84l-4 5M445 94l-4 6M412 104l-5 7M646 84l4 5M675 94l4 6M708 104l5 7" stroke="currentColor" strokeWidth=".95" opacity="0.7" />
      <path d="M438 83l-5 5M396 93l-6 6M352 103l-6 6M682 83l5 5M724 93l6 6M768 103l6 6" stroke="currentColor" strokeWidth=".9" opacity="0.65" />
      <path d="M398 83l-6 4M344 92l-6 5M286 101l-7 5M722 83l6 4M776 92l6 5M834 101l7 5" stroke="currentColor" strokeWidth=".85" opacity="0.58" />
      <path d="M214 114c125 6 245 8 346 8s221-2 346-8" stroke="currentColor" strokeWidth=".9" strokeDasharray="4 5" opacity="0.45" />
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
                priority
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
