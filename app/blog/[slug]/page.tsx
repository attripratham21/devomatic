
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata, jsonLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  Clock3,
  Share2,
  BookOpen,
  Check,
} from "lucide-react";

import { SubPageShell, CTASection } from "@/components/SubPage";

import {
  collection,
  getDocs,
  query,
  where,
  limit,
} from "firebase/firestore";

import { getFirebaseDb } from "@/lib/firebase";

import ReadingProgress from "@/components/ReadingProgress";
import ShareArticle from "@/components/ShareArticle";

export const dynamic = "force-dynamic";

type Article = {
  id: string;
  title: string;
  category: string;
  date: string;
  intro: string;
  slug: string;
  status: string;
  sections: string[][];
  image: string;
  author: string;
  readTime: string;
};

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const db = getFirebaseDb();

    const articlesQuery = query(
      collection(db, "blogs"),
      where("slug", "==", slug),
      where("status", "==", "published"),
      limit(1)
    );

    const snapshot = await getDocs(articlesQuery);

    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    const data = doc.data();

    return {
      id: doc.id,
      title: data.title || "Untitled article",
      category: data.category || "BUSINESS & TECHNOLOGY",
      date: data.date || "",
      intro: data.intro || "",
      slug: data.slug || slug,
      status: data.status || "",
      sections: Array.isArray(data.sections)
        ? data.sections
        : [],
      image:
        data.image ||
        data.coverImage ||
        data.thumbnail ||
        "",
      author: data.author || "Devomatic Editorial Team",
      readTime: data.readTime || "",
    };
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}

async function getRelatedArticles(
  currentSlug: string,
  category: string
): Promise<Article[]> {
  try {
    const db = getFirebaseDb();

    const articlesQuery = query(
      collection(db, "blogs"),
      where("status", "==", "published"),
      where("category", "==", category),
      limit(5)
    );

    const snapshot = await getDocs(articlesQuery);

    return snapshot.docs
      .filter((doc) => doc.data().slug !== currentSlug)
      .slice(0, 3)
      .map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          title: data.title || "Untitled article",
          category: data.category || "Insights",
          date: data.date || "",
          intro: data.intro || "",
          slug: data.slug || "",
          status: data.status || "",
          sections: [],
          image:
            data.image ||
            data.coverImage ||
            data.thumbnail ||
            "",
          author: data.author || "Devomatic Editorial Team",
          readTime: data.readTime || "",
        };
      })
      .filter((article) => article.slug);
  } catch (error) {
    console.error("Related articles error:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: "Article Not Found | Devomatic",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://devomatic.in";

  const description =
    article.intro.slice(0, 155) ||
    `Read ${article.title} on the Devomatic Journal.`;

  return {
    ...pageMetadata(
      `/blog/${slug}`,
      `${article.title} | Devomatic Journal`,
      description
    ),
    alternates: {
      canonical: `${siteUrl}/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      url: `${siteUrl}/blog/${slug}`,
      siteName: "Devomatic",
      ...(article.image
        ? {
            images: [
              {
                url: article.image,
                alt: article.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: article.image ? "summary_large_image" : "summary",
      title: article.title,
      description,
      ...(article.image
        ? {
            images: [article.image],
          }
        : {}),
    },
  };
}

export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = await getArticle(slug);

  if (!article) notFound();

  const relatedArticles = await getRelatedArticles(
    slug,
    article.category
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://devomatic.in";

  const articleUrl = `${siteUrl}/blog/${slug}`;

  const parsedDate = new Date(article.date);

  const validDate =
    article.date && !Number.isNaN(parsedDate.getTime());

  const isoDate = validDate
    ? parsedDate.toISOString()
    : undefined;

  const formattedDate = validDate
    ? parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : article.date || "Devomatic Journal";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.intro,
    ...(article.image
      ? {
          image: [article.image],
        }
      : {}),
    ...(isoDate
      ? {
          datePublished: isoDate,
          dateModified: isoDate,
        }
      : {}),
    author: {
      "@type": "Organization",
      name: "Devomatic Editorial Team",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Devomatic",
      url: siteUrl,
    },
    mainEntityOfPage: articleUrl,
  };

  const headings = article.sections
    .map((section, index) => ({
      title: section[0],
      id: `article-section-${index + 1}`,
      number: String(index + 1).padStart(2, "0"),
    }))
    .filter((section) => section.title);

  return (
    <SubPageShell>
      <ReadingProgress />

      <div className="article-page">
        <div className="article-breadcrumb-wrap">
          <Breadcrumbs
            items={[
              {
                label: "Journal",
                href: "/blog",
              },
              {
                label: article.title,
              },
            ]}
          />
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(articleSchema),
          }}
        />

        {/* ARTICLE HERO */}

        <header className="article-hero">
          <div className="article-hero-inner">
            <Link href="/blog" className="article-back">
              <ArrowLeft size={15} />
              Back to Journal
            </Link>

            <div className="article-hero-category">
              <span />
              {article.category}
            </div>

            <h1>{article.title}</h1>

            <p className="article-hero-intro">
              {article.intro}
            </p>

            <div className="article-author-row">
              <div className="article-author-avatar">
                D
              </div>

              <div className="article-author-info">
                <strong>{article.author}</strong>
                <span>Devomatic Journal</span>
              </div>

              <div className="article-meta-divider" />

              <div className="article-meta-item">
                <CalendarDays size={15} />
                {formattedDate}
              </div>

              {article.readTime && (
                <>
                  <div className="article-meta-divider" />

                  <div className="article-meta-item">
                    <Clock3 size={15} />
                    {article.readTime}
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* FEATURE IMAGE */}

        {article.image && (
          <div className="article-cover">
            <img
              src={article.image}
              alt={article.title}
              loading="eager"
            />
          </div>
        )}

        {/* ARTICLE CONTENT */}

        <div className="article-layout">
          <aside className="article-sidebar">
            <div className="article-sidebar-sticky">
              <span className="article-sidebar-label">
                IN THIS ARTICLE
              </span>

              <nav className="article-toc">
                {headings.map((heading) => (
                  <a
                    href={`#${heading.id}`}
                    key={heading.id}
                  >
                    <span>{heading.number}</span>
                    {heading.title}
                  </a>
                ))}
              </nav>

              <div className="article-sidebar-share">
                <span>SHARE ARTICLE</span>
                <ShareArticle
                  title={article.title}
                  url={articleUrl}
                />
              </div>
            </div>
          </aside>

          <article className="article-reading-content">
            <div className="article-reading-top">
              <span>
                <BookOpen size={15} />
                THE DEVOMATIC JOURNAL
              </span>

              <span>READ / THINK / APPLY</span>
            </div>

            <p className="article-lede">
              {article.intro}
            </p>

            {article.sections.map((section, index) => {
              const [heading, ...content] = section;

              if (!heading) return null;

              return (
                <section
                  className="article-content-section"
                  id={`article-section-${index + 1}`}
                  key={`${heading}-${index}`}
                >
                  <div className="article-content-heading">
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2>{heading}</h2>
                  </div>

                  <div className="article-content-text">
                    {content.map((line, lineIndex) => {
                      const trimmed = line.trim();

                      if (!trimmed) return null;

                      const isNumbered =
                        /^\d+\.\s/.test(trimmed);

                      const isBullet =
                        /^[-•*]\s/.test(trimmed);

                      if (isNumbered || isBullet) {
                        return (
                          <div
                            className="article-list-item"
                            key={lineIndex}
                          >
                            <span>
                              {isNumbered
                                ? trimmed.match(/^\d+/)?.[0]
                                : "•"}
                            </span>

                            <p>
                              {trimmed.replace(
                                /^(\d+\.\s|[-•*]\s)/,
                                ""
                              )}
                            </p>
                          </div>
                        );
                      }

                      return (
                        <p key={lineIndex}>
                          {line}
                        </p>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {/* ARTICLE END */}

            <div className="article-end">
              <div className="article-end-icon">
                <Check size={22} />
              </div>

              <div>
                <span>END OF ARTICLE</span>

                <h3>
                  Better ideas start with better conversations.
                </h3>

                <p>
                  Need help applying these insights to your
                  business? Let's discuss your next step.
                </p>

                <Link href="/contact">
                  Talk to Devomatic
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        </div>

        {/* RELATED ARTICLES */}

        {relatedArticles.length > 0 && (
          <section className="article-related">
            <div className="article-related-header">
              <div>
                <span>CONTINUE EXPLORING</span>
                <h2>
                  More from the <em>journal.</em>
                </h2>
              </div>

              <Link href="/blog">
                View all articles
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="article-related-grid">
              {relatedArticles.map((related) => (
                <Link
                  href={`/blog/${related.slug}`}
                  className="article-related-card"
                  key={related.id}
                >
                  <div className="article-related-image">
                    {related.image ? (
                      <img
                        src={related.image}
                        alt={related.title}
                        loading="lazy"
                      />
                    ) : (
                      <div>
                        <BookOpen size={30} />
                        <span>DEVOMATIC JOURNAL</span>
                      </div>
                    )}

                    <ArrowUpRight size={18} />
                  </div>

                  <span>{related.category}</span>

                  <h3>{related.title}</h3>

                  <p>{related.intro}</p>

                  <small>{related.date}</small>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <CTASection title="Build the right next step." />
    </SubPageShell>
  );
}
