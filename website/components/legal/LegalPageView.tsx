import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LegalMotion } from "@/components/legal/LegalMotion";
import { LegalToc } from "@/components/legal/LegalToc";
import type { LegalDocument } from "@/data/legal";
import "./legal.css";

const LINK_PATTERN = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+|https?:\/\/[\w-]+(?:\.[\w-]+)+|\b7507555595\b)/g;
const LABEL_PATTERN =
  /^(Business name|Brand name|Website|Email|Phone|Business address|Business Office address|Office Address|Registered Address)(\s*:\s*)(.*)$/;

/** Makes emails, URLs and the phone number clickable without altering the text. */
function linkify(text: string) {
  return text.split(LINK_PATTERN).map((part, index) => {
    // split() with one capture group puts the matches at the odd positions.
    if (index % 2 === 0) return part;
    if (part.startsWith("http")) {
      return <a key={index} href={part} target="_blank" rel="noopener noreferrer">{part}</a>;
    }
    return <a key={index} href={part.includes("@") ? `mailto:${part}` : `tel:+91${part}`}>{part}</a>;
  });
}

function Block({ lines }: { lines: string[] }) {
  const isDetails = lines.some((line) => LABEL_PATTERN.test(line));

  return (
    <p className={isDetails ? "wf-legal-details" : undefined}>
      {lines.map((line, index) => {
        const match = line.match(LABEL_PATTERN);
        return (
          <span key={index} className="wf-legal-line">
            {match ? (
              <>
                <strong>{match[1]}</strong>
                {match[2]}
                {linkify(match[3])}
              </>
            ) : (
              linkify(line)
            )}
          </span>
        );
      })}
    </p>
  );
}

interface LegalPageViewProps {
  document: LegalDocument;
  slug: string;
  related: { label: string; href: string };
}

export function LegalPageView({ document, slug, related }: LegalPageViewProps) {
  // Ids carry the page slug: Next keeps the previous page mounted (hidden), so they must not collide.
  const sections = document.sections.map((section) => ({ ...section, id: `${slug}-section-${section.number}` }));

  return (
    <LegalMotion>
      <section className="wf-section wf-legal">
        <header className="wf-legal-hero">
          <Container className="wf-legal-container">
            <p className="wf-collection-kicker wf-legal-enter">Legal</p>
            <h1 className="wf-page-title wf-legal-enter">{document.title}</h1>
            <p className="wf-legal-updated wf-legal-enter">Last updated: {document.lastUpdated}</p>
            <div className="wf-legal-intro wf-legal-enter">
              {document.intro.map((lines, index) => <Block key={index} lines={lines} />)}
            </div>
            <span className="wf-legal-hero-rule" aria-hidden="true" />
          </Container>
        </header>

        <Container className="wf-legal-container wf-legal-grid">
          <LegalToc items={sections.map(({ id, number, heading }) => ({ id, number, heading }))} />

          <article className="wf-legal-body">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="wf-legal-section" tabIndex={-1} aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}>
                  <span className="wf-legal-number">{section.number}.</span> {section.heading}
                </h2>
                <span className="wf-legal-rule" aria-hidden="true" />
                {section.blocks.map((lines, index) => <Block key={index} lines={lines} />)}
              </section>
            ))}

            <nav className="wf-legal-related" aria-label="Related policy">
              <Link href={related.href}>
                <span>
                  <small>Read next</small>
                  {related.label}
                </span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </nav>
          </article>
        </Container>
      </section>
    </LegalMotion>
  );
}
