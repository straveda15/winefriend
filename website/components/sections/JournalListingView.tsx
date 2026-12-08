"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock3,
  MapPin,
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FadeUp } from "@/components/animations/FadeUp";
import { JournalCardMedia } from "@/components/ui/JournalCardMedia";
import { JournalListingCard } from "@/components/ui/JournalListingCard";
import { readingMinutes } from "@/lib/reading-time";
import { BLOG_CATEGORIES, formatDate } from "@winefriend/shared/constants";
import type { JournalArticle } from "@winefriend/shared/types";

const ALL = "All Articles";
const LATEST_COUNT = 3;

const categoryIcons: Record<string, LucideIcon> = {
  "People & company": Users,
  "Tours & harvest": MapPin,
  "Wine events": CalendarDays,
  Updates: Newspaper,
};

type SortOrder = "newest" | "oldest";

function byDate(order: SortOrder) {
  return (a: JournalArticle, b: JournalArticle) =>
    order === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
}

function ArticleMeta({ article }: { article: JournalArticle }) {
  return (
    <p className="wf-jx-meta">
      <span>
        <CalendarDays aria-hidden="true" />
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </span>
      <span>
        <Clock3 aria-hidden="true" />
        {readingMinutes(article.content)} min read
      </span>
    </p>
  );
}

export function JournalListingView({ articles }: { articles: JournalArticle[] }) {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const categories = BLOG_CATEGORIES.filter((category) => articles.some((article) => article.category === category));
  const filtered = activeCategory === ALL ? articles : articles.filter((article) => article.category === activeCategory);

  const featuredPool = filtered.filter((article) => article.featured);
  const featuredList = featuredPool.length > 0 ? featuredPool : filtered.slice(0, 1);
  const featured = featuredList[featuredIndex % Math.max(featuredList.length, 1)];

  const remaining = filtered.filter((article) => !featuredList.includes(article));
  const latest = [...remaining].sort(byDate("newest")).slice(0, LATEST_COUNT);
  const rest = remaining.filter((article) => !latest.includes(article)).sort(byDate(sortOrder));

  const selectCategory = (category: string) => {
    setActiveCategory(category);
    setFeaturedIndex(0);
  };
  const stepFeatured = (step: number) =>
    setFeaturedIndex((index) => (index + step + featuredList.length) % featuredList.length);

  return (
    <section className="wf-section wf-journal wf-jx py-12 lg:py-18 bg-cream">
      <Container>
        {articles.length === 0 && <p className="text-charcoal-light">New stories are on their way.</p>}
        {articles.length > 0 && (
          <div className="wf-jx-layout">
            <aside className="wf-jx-sidebar" aria-label="Explore by category">
              <h2 className="wf-jx-sidebar-title">Explore by Category</h2>
              <nav className="wf-jx-categories" aria-label="Filter journal stories">
                {[ALL, ...categories].map((category) => {
                  const Icon = categoryIcons[category] ?? BookOpen;
                  const count = category === ALL ? articles.length : articles.filter((a) => a.category === category).length;
                  return (
                    <button
                      key={category}
                      type="button"
                      className="wf-jx-category"
                      aria-pressed={activeCategory === category}
                      onClick={() => selectCategory(category)}
                    >
                      <Icon aria-hidden="true" />
                      <span>{category}</span>
                      <small>{count}</small>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <div className="wf-jx-main">
              {featured && (
                <FadeUp>
                  <article className="wf-jx-featured" aria-label="Featured story">
                    <div className="wf-jx-featured-media">
                      <JournalCardMedia article={featured} featured />
                    </div>
                    <div className="wf-jx-featured-body">
                      <span className="wf-jx-chip">{featuredPool.length > 0 ? "Featured Story" : featured.category}</span>
                      {featuredPool.length > 0 && <p className="wf-jx-featured-category">{featured.category}</p>}
                      <h2 className="wf-jx-featured-title">{featured.title}</h2>
                      {featured.excerpt && <p className="wf-jx-featured-excerpt">{featured.excerpt}</p>}
                      <ArticleMeta article={featured} />
                      <Link href={`/journal/${featured.slug}`} className="wf-jx-readlink">
                        Read Full Article <ArrowRight aria-hidden="true" />
                      </Link>
                      {featuredList.length > 1 && (
                        <div className="wf-jx-featured-nav">
                          <button type="button" onClick={() => stepFeatured(-1)} aria-label="Previous featured story">
                            <ArrowLeft aria-hidden="true" />
                          </button>
                          <div className="wf-jx-dots" aria-hidden="true">
                            {featuredList.map((article, index) => (
                              <span key={article.id} className={index === featuredIndex % featuredList.length ? "is-active" : undefined} />
                            ))}
                          </div>
                          <button type="button" onClick={() => stepFeatured(1)} aria-label="Next featured story">
                            <ArrowRight aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                </FadeUp>
              )}

              {latest.length > 0 && (
                <div className="wf-jx-block">
                  <div className="wf-jx-block-head">
                    <h2 className="wf-jx-block-title">Latest Stories</h2>
                  </div>
                  <div className="wf-jx-picks">
                    {latest.map((article, index) => (
                      <FadeUp key={article.id} delay={Math.min(index * 0.06, 0.18)}>
                        <article className="wf-jx-pick">
                          <div className="wf-jx-pick-media">
                            <JournalCardMedia article={article} featured={false} />
                            <span className="wf-jx-chip wf-jx-chip--overlay">{article.category}</span>
                          </div>
                          <Link href={`/journal/${article.slug}`} className="wf-jx-pick-body">
                            <h3>{article.title}</h3>
                            <ArticleMeta article={article} />
                          </Link>
                        </article>
                      </FadeUp>
                    ))}
                  </div>
                </div>
              )}

              {rest.length > 0 && (
                <div className="wf-jx-block">
                  <div className="wf-jx-block-head">
                    <h2 className="wf-jx-block-title">From the Journal</h2>
                    <label className="wf-jx-sort">
                      <span>Sort by</span>
                      <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)}>
                        <option value="newest">Newest first</option>
                        <option value="oldest">Oldest first</option>
                      </select>
                    </label>
                  </div>
                  <div className="wf-jgrid wf-jx-grid">
                    {rest.map((article, index) => (
                      <FadeUp key={article.id} delay={Math.min(index * 0.06, 0.24)}>
                        <JournalListingCard article={article} />
                      </FadeUp>
                    ))}
                  </div>
                </div>
              )}

              {filtered.length === 0 && <p className="text-charcoal-light">No stories in this category yet.</p>}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
