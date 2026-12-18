import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, formatBlogDate, getBlogPost } from "@/lib/blog-posts";
import { FaqAccordion } from "@/components/interactive-sections";
import { blogMetaOverrides, blogPostQna } from "@/lib/gsc-blog-qna";
import { getPillarServicesForBlog, getRelatedPostsForBlog } from "@/lib/internal-links";
import { JsonLd, buildArticle, buildWebPage, buildBreadcrumbList, buildFAQPage, buildOrganization, buildWebSite } from "@/lib/seo/jsonld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const path = `/${post.slug}/`;
  const metaOverride = blogMetaOverrides[post.slug];
  const seoTitle = metaOverride?.seoTitle ?? post.seoTitle;
  const description = metaOverride?.excerpt ?? post.excerpt;

  return {
    title: { absolute: seoTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: "Go Execution",
      title: seoTitle,
      description,
      url: path,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.dateModified,
      images: post.image ? [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt || post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const metaOverride = blogMetaOverrides[post.slug];
  const description = metaOverride?.excerpt ?? post.excerpt;
  const qnaItems =
    blogPostQna[post.slug] ??
    (post.faq ? post.faq.map(([question, answer]) => ({ question, answer })) : []);

  const sanitizedContentHtml =
    qnaItems.length > 0
      ? post.contentHtml.replace(
          /<h2[^>]*>\s*Frequently Asked Questions[\s\S]*?(?=<h2\b|$)/i,
          ""
        )
      : post.contentHtml;

  const qnaText = qnaItems.map((item) => `${item.question} ${item.answer}`).join(" ");
  const wordCount = `${sanitizedContentHtml.replace(/<[^>]+>/g, " ")} ${qnaText}`
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readMinutes = Math.max(1, Math.round(wordCount / 220));

  const path = `/${post.slug}/`;
  const schema: { "@context": string; "@graph": Record<string, unknown>[] } = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganization(),
      buildWebSite(),
      buildArticle({
        path,
        headline: post.title,
        description,
        datePublished: post.date,
        dateModified: post.dateModified,
        image: post.image,
        authorName: post.author?.name || "Go Execution Editorial",
        authorRole: post.author?.role,
        authorUrl: post.author?.url || "https://goexecution.com/about/",
        reviewerName: post.reviewer?.name,
        reviewerRole: post.reviewer?.role,
      }),
      buildWebPage({ path, title: post.title }),
      buildBreadcrumbList([
        { name: "Home", url: "/" },
        { name: "Blog", url: "/blog/" },
        { name: post.title, url: path },
      ]),
    ],
  };

  if (qnaItems.length > 0) {
    schema["@graph"].push(
      buildFAQPage({ path: `/${post.slug}/` }, qnaItems)
    );
  }

  const pillarServices = getPillarServicesForBlog(post.slug, post.categorySlug);
  const related = getRelatedPostsForBlog(post.slug, post.categorySlug, blogPosts, 3);

  return (
    <>
      <JsonLd data={schema} />
      <main id="primary" className="site-main ge-blog-post-page">
        <article className="ge-blog-post">
          <header className="ge-blog-post__header">
            <div className="ge-container ge-container--narrow">
              <div className="ge-blog-post__meta-top">
                <Link className="ge-blog-post__category" href={`/category/${post.categorySlug}/`}>
                  {post.category}
                </Link>
                <span className="ge-blog-post__dot" aria-hidden="true">•</span>
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                {post.dateModified !== post.date && (
                  <>
                    <span className="ge-blog-post__dot" aria-hidden="true">•</span>
                    <span>Updated <time dateTime={post.dateModified}>{formatBlogDate(post.dateModified)}</time></span>
                  </>
                )}
                <span className="ge-blog-post__dot" aria-hidden="true">•</span>
                <span>{readMinutes} min read</span>
              </div>
              <h1 className="ge-blog-post__title">{post.title}</h1>
              <p className="ge-blog-post__lead">{post.excerpt}</p>
              {post.author && (
                <div className="ge-blog-post__author">
                  <div className="ge-blog-post__author-avatar" aria-hidden="true">
                    {post.author.avatarInitials}
                  </div>
                  <div>
                    <strong>
                      {post.author.name}
                      {post.reviewer ? ` · Reviewed by ${post.reviewer.name}` : ""}
                    </strong>
                    <span>
                      {post.author.role}
                      {post.reviewer?.role ? ` · ${post.reviewer.role}` : ""}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </header>

          {post.image && (
            <div className="ge-container ge-blog-post__hero-image">
              <Image
                src={post.image}
                alt={post.imageAlt || post.title}
                width={1200}
                height={630}
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          )}

          <div className="ge-container ge-container--narrow">
            <div
              className="ge-blog-post__content ge-prose"
              dangerouslySetInnerHTML={{ __html: sanitizedContentHtml }}
            />

            {qnaItems.length > 0 && (
              <section className="ge-blog-qna" aria-labelledby="blog-post-qna-title">
                <div className="ge-blog-qna__header">
                  <p className="ge-eyebrow">Quick Answers &amp; Q&amp;A</p>
                  <h2 id="blog-post-qna-title">Frequently Asked Questions</h2>
                </div>
                <FaqAccordion
                  items={qnaItems}
                  idPrefix={`blog-${post.slug}-faq`}
                  variant="editorial"
                  className="ge-qna-editorial--single"
                />
              </section>
            )}
          </div>
        </article>

        {pillarServices.length > 0 && (
          <section className="ge-section ge-blog-pillar-strip" aria-labelledby="blog-pillar-services-title">
            <div className="ge-container ge-container--narrow">
              <div className="ge-blog-pillar-strip__header">
                <p className="ge-eyebrow">Related Go Execution Capabilities</p>
                <h2 id="blog-pillar-services-title">Turn Strategy Into Shipped Execution</h2>
              </div>
              <div className="ge-blog-pillar-strip__grid">
                {pillarServices.map((srv) => (
                  <article key={srv.href} className="ge-blog-pillar-strip__card">
                    <span className="ge-eyebrow ge-eyebrow--gold">{srv.eyebrow}</span>
                    <h3>
                      <Link href={srv.href}>{srv.title}</Link>
                    </h3>
                    <p>{srv.summary}</p>
                    <Link className="ge-qna-inline-link ge-qna-inline-link--light" href={srv.href}>
                      {srv.ctaLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="ge-section ge-related-posts">
            <div className="ge-container ge-container--narrow">
              <h2>Related Articles</h2>
              <div className="ge-blog-grid">
                {related.map((rel) => (
                  <article key={rel.slug} className="ge-blog-card">
                    {rel.image ? (
                      <Link href={`/${rel.slug}/`} className="ge-blog-card__image">
                        <Image src={rel.image} alt={rel.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
                      </Link>
                    ) : (
                      <Link href={`/${rel.slug}/`} className="ge-blog-card__image">
                        <span>{String(1).padStart(2, "0")}</span>
                      </Link>
                    )}
                    <p className="ge-eyebrow">{rel.category}</p>
                    <h3><Link href={`/${rel.slug}/`}>{rel.title}</Link></h3>
                    <p>{rel.excerpt}</p>
                    <div>
                      <time dateTime={rel.date}>{formatBlogDate(rel.date)}</time>
                      <Link href={`/${rel.slug}/`}>Read more</Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
