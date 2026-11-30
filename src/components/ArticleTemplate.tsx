import Image from "next/image";
import Link from "next/link";
import type { Article, HowToStep } from "@/content/articles/types";
import { getArticleBySlug, getArticleCanonicalUrl } from "@/content/articles";
import { CTAButton } from "./CTAButton";
import { FAQAccordion } from "./FAQAccordion";
import { FAQSchema } from "./FAQSchema";
import { JsonLd } from "./JsonLd";
import { absoluteUrl, QUOTE_FORM_HREF, SITE_NAME } from "@/lib/site";

const PILLAR_PATH = "/packaging-guide/";

function renderParagraph(text: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      return (
        <Link key={i} href={match[2]} className="font-medium text-air hover:underline">
          {match[1]}
        </Link>
      );
    }
    return part;
  });
}

function displaySectionHeading(sectionId: string, heading: string): string {
  return sectionId === "cta" ? "Next Actions" : heading;
}

export function ArticleTemplate({ article }: { article: Article }) {
  const quoteHref = QUOTE_FORM_HREF;
  const mailersHref = "/custom-compostable-mailers/";
  const faqs = article.faqs.length > 0 ? article.faqs : [];
  const related = (article.relatedSlugs ?? [])
    .map((slug) => getArticleBySlug(slug))
    .filter(Boolean) as Article[];
  const articleUrl = getArticleCanonicalUrl(article);
  const articlesHub = "/articles/";
  const cta = article.cta ?? {
    title: "Next step",
    text: "If you want pricing for custom compostable mailers, request a quote. If you are still researching, start with the full Packaging Guide.",
    links: [
      { label: "Request a quote", href: quoteHref, variant: "primary" as const },
      { label: "Download the Guide", href: "/packaging-guide/download/", variant: "secondary" as const },
      { label: "Custom compostable mailers", href: mailersHref, variant: "ghost" as const },
    ],
  };

  const howToJsonLd = article.howToSteps && article.howToSteps.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: article.title,
        description: article.description,
        step: article.howToSteps.map((s: HowToStep, i: number) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      }
    : null;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.dateModified ?? article.publishedAt,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    mainEntityOfPage: articleUrl,
    image: article.heroImage ? new URL(article.heroImage, articleUrl).toString() : undefined,
    keywords: [article.primaryKeyword, ...(article.secondaryKeywords ?? []), ...(article.topics ?? [])]
      .filter(Boolean)
      .join(", "),
  };

  return (
    <article className="bg-stone pb-16 pt-8 sm:pb-24">
      <JsonLd data={articleJsonLd} />
      {howToJsonLd ? <JsonLd data={howToJsonLd} /> : null}
      {faqs.length > 0 ? <FAQSchema items={faqs} /> : null}
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-leaf">{article.category}</p>
        <h1 className="mt-2 font-heading text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
          {article.title}
        </h1>
        {article.projectAttribution ? (
          <p className="mt-3 text-sm font-medium text-charcoal/70">{article.projectAttribution}</p>
        ) : null}
        <p className="mt-4 text-sm text-charcoal/60">
          Published {article.publishedAt}
          {article.dateModified && article.dateModified !== article.publishedAt
            ? ` · Updated ${article.dateModified}`
            : null}
        </p>
        <p className="mt-6 text-lg text-charcoal/75">{article.description}</p>

        {article.heroImage && article.heroAlt ? (
          <div className="mt-8 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
            <Image
              src={article.heroImage}
              alt={article.heroAlt}
              width={article.heroWidth ?? 1600}
              height={article.heroHeight ?? 900}
              className="h-auto w-full"
              priority
            />
          </div>
        ) : null}

        {article.answerBox ? (
          <div className="mt-6 rounded-xl border-l-4 border-leaf bg-white px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-leaf">TL;DR</p>
            <p className="mt-2 text-sm text-charcoal/80">{article.answerBox}</p>
          </div>
        ) : null}

        {!article.isSpokeGuide && !article.hideGuidePromo ? (
          <p className="mt-4 rounded-xl border border-slate-200/60 bg-white px-4 py-3 text-sm text-charcoal/75">
            For practical help choosing and planning custom compostable packaging, read the{" "}
            <Link className="font-semibold text-air hover:underline" href={PILLAR_PATH}>
              Custom Compostable Packaging Guide
            </Link>
            .
          </p>
        ) : null}

        {article.isSpokeGuide ? (
          <p className="mt-4 rounded-xl border border-air/20 bg-air/5 px-4 py-3 text-sm text-charcoal/75">
            Part of the{" "}
            <Link className="font-semibold text-air hover:underline" href={article.pillarPath ?? PILLAR_PATH}>
              Custom Compostable Packaging Guide
            </Link>
            . Read the full guide for checklists, decision frameworks, and FAQs.
          </p>
        ) : null}

        {article.keyTakeaways && article.keyTakeaways.length > 0 ? (
          <div className="mt-8 rounded-2xl border border-compost/20 bg-white p-6">
            <p className="text-sm font-semibold text-compost">Key takeaways</p>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/75">
              {article.keyTakeaways.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <nav aria-label="Table of contents" className="mt-10 rounded-2xl border border-black/5 bg-white p-6">
          <p className="text-sm font-semibold text-compost">On this page</p>
          <ol className="mt-3 space-y-2 text-sm">
            {article.sections.map((s) => (
              <li key={s.id}>
                <a className="text-air hover:underline" href={`#${s.id}`}>
                  {displaySectionHeading(s.id, s.heading)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 max-w-none">
          {article.sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-12">
              <h2 className="font-heading text-2xl font-semibold text-compost">
                {displaySectionHeading(s.id, s.heading)}
              </h2>
              <div className="mt-4 space-y-4 text-charcoal/75">
                {s.paragraphs?.map((p, i) => (
                  <p key={i}>{renderParagraph(p)}</p>
                ))}
              </div>
              {s.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-charcoal/75">
                  {s.bullets.map((b) => (
                    <li key={b}>{renderParagraph(b)}</li>
                  ))}
                </ul>
              ) : null}
              {s.numberedList ? (
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-charcoal/75">
                  {s.numberedList.map((item, i) => (
                    <li key={i}>{renderParagraph(item)}</li>
                  ))}
                </ol>
              ) : null}
              {s.afterListParagraphs?.map((p, i) => (
                <p key={`after-${i}`} className="mt-4 text-charcoal/75">{renderParagraph(p)}</p>
              ))}
              {s.table ? (
                <>
                  <div className="mt-6 overflow-x-auto rounded-xl border border-black/8">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr>
                          {s.table.headers.map((h) => (
                            <th
                              key={h}
                              className="border-b border-black/8 bg-mist px-4 py-3 text-left font-semibold text-charcoal first:w-36"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((row, ri) => (
                          <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-stone/40"}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`border-b border-black/5 px-4 py-3 text-charcoal/80 last:border-b-0 ${ci === 0 ? "font-semibold text-charcoal" : ""}`}
                              >
                                {renderParagraph(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {s.table.footnote ? (
                    <p className="mt-2 text-right text-xs text-charcoal/50">{s.table.footnote}</p>
                  ) : null}
                </>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-black/5 bg-mist p-6">
          <p className="font-heading text-lg font-semibold text-charcoal">{cta.title}</p>
          <p className="mt-2 text-sm text-charcoal/70">{cta.text}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {cta.links.map((link) => (
              <CTAButton key={`${link.href}-${link.label}`} href={link.href} variant={link.variant}>
                {link.label}
              </CTAButton>
            ))}
          </div>
        </div>

        {related.length > 0 ? (
          <div className="mt-14">
            <h2 className="font-heading text-xl font-semibold text-charcoal">Related guides</h2>
            <ul className="mt-4 space-y-3">
              {related.map((relatedArticle) => (
                <li key={relatedArticle.slug}>
                  <Link className="font-medium text-air hover:underline" href={getArticleCanonicalUrl(relatedArticle)}>
                    {relatedArticle.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {faqs.length > 0 ? (
          <div className="mt-14">
            <h2 className="font-heading text-xl font-semibold text-charcoal">FAQ</h2>
            <div className="mt-4">
              <FAQAccordion items={faqs} />
            </div>
          </div>
        ) : null}

        <p className="mt-10 text-sm text-charcoal/60">
          More reading:{" "}
          <Link className="font-medium text-air hover:underline" href={articlesHub}>
            Articles hub
          </Link>
          {!article.hideGuidePromo ? (
            <>
              {" · "}
              <Link className="font-medium text-air hover:underline" href={PILLAR_PATH}>
                Packaging Guide
              </Link>
            </>
          ) : null}
        </p>
      </div>
    </article>
  );
}
