"use client";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/animations/FadeUp";
import { TextReveal } from "@/components/animations/TextReveal";
import { JournalBook } from "@/components/ui/JournalBook";
import type { JournalArticle } from "@winefriend/shared/types";
import { GrapevineDecoration } from "@/components/ui/GrapevineDecoration";

export function JournalSectionView({
  articles,
  preview = false,
  loading = false,
  error = false,
}: {
  articles: JournalArticle[];
  preview?: boolean;
  loading?: boolean;
  error?: boolean;
}) {
  return (
    <section id="wine-journal" className="wf-section wf-journal wf-journal-book-section py-12 lg:py-18 bg-cream">
      <GrapevineDecoration className="wf-vine wf-vine--top-left wf-vine--journal" />
      <Container className="wf-botanical-content">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <TextReveal>
            <div>
              <p className="text-[13px] font-sans font-semibold uppercase tracking-[0.15em] text-burgundy mb-2">
                Wine Journal
              </p>
              <h2 className="wf-display-heading font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal leading-[1.05] mb-3">
                Stories from the World of Wine
              </h2>
              <p className="text-charcoal-light font-sans text-sm leading-relaxed max-w-lg">
                Stories from Manoj Jagtap and the Wine Friend team, including
                Nashik winery visits, grape harvesting, and wine events.
              </p>
            </div>
          </TextReveal>
          <FadeUp delay={0.2} className="shrink-0">
            <Button href="/journal" variant="ghost">
              {preview ? "View All Journal Stories" : "Explore the Wine Journal"}
            </Button>
          </FadeUp>
        </div>
        {loading ? (
          <div className="wf-journal-book-loading" role="status" aria-label="Loading Wine Journal stories">
            <span>Opening the Wine Journal…</span>
          </div>
        ) : error ? (
          <p className="wf-journal-book-empty text-charcoal-light font-sans text-sm leading-relaxed" role="status">
            The Wine Journal is temporarily unavailable. Please try again soon.
          </p>
        ) : articles.length ? (
          <JournalBook articles={articles} />
        ) : (
          <p className="wf-journal-book-empty text-charcoal-light font-sans text-sm leading-relaxed">
            New stories are on their way. Visit the Wine Journal for updates.
          </p>
        )}
      </Container>
    </section>
  );
}
