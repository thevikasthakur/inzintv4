import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock3 } from 'lucide-react';
import { FooterSection } from '@/components/sections';
import { blogPostRecords } from '@/data/blog';
import { formatPostDate, getBlogPost, getBlogPostHtml } from '@/lib/blog';

// Only the posts in `src/data/blog.ts` exist; every one is prerendered.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPostRecords.map((post) => ({ slug: post.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;

  return {
    // `absolute` skips the "| Inzint" suffix so the SEO title stays within 60 characters.
    title: { absolute: post.seoTitle },
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      type: 'article',
      url,
      publishedTime: post.publishedDate,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: post.featuredImage.src,
          width: post.featuredImage.width,
          height: post.featuredImage.height,
          alt: post.featuredImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.description,
      images: [post.featuredImage.src],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const html = getBlogPostHtml(post);
  const url = `https://inzint.com/blog/${post.slug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedDate,
        dateModified: post.publishedDate,
        wordCount: post.wordCount,
        keywords: post.tags.join(', '),
        articleSection: post.category,
        mainEntityOfPage: url,
        image: `https://inzint.com${post.featuredImage.src}`,
        author: { '@type': 'Organization', name: 'Inzint', url: 'https://inzint.com' },
        publisher: { '@type': 'Organization', name: 'Inzint', url: 'https://inzint.com' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://inzint.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://inzint.com/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <article>
        <header className="px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:pt-20">
          <div className="mx-auto max-w-[760px]">
            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <Link href="/" className="transition-colors hover:text-gray-950">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="inline-flex items-center gap-2 transition-colors hover:text-gray-950">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Blog
              </Link>
            </nav>

            <div className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-primary-600">
              {post.category}
            </div>
            <h1 className="case-study-title text-balance text-[2.4rem] font-semibold leading-[1.1] tracking-[-0.03em] text-gray-950 sm:text-5xl lg:text-[3.5rem]">
              {post.title}
            </h1>
            <p className="mt-7 text-xl leading-8 text-gray-600 sm:text-2xl sm:leading-9">{post.excerpt}</p>

            <div className="mt-9 flex items-center gap-4 border-t border-gray-200 pt-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-950 text-sm font-bold text-white">
                IN
              </div>
              <div className="text-sm leading-6">
                <p className="font-medium text-gray-950">By {post.author}</p>
                <p className="flex flex-wrap items-center gap-x-2 text-gray-500">
                  <time dateTime={post.publishedDate}>{formatPostDate(post.publishedDate)}</time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime} min read
                  </span>
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <Image
            src={post.featuredImage.src}
            alt={post.featuredImage.alt}
            width={post.featuredImage.width}
            height={post.featuredImage.height}
            priority
            sizes="(min-width: 1100px) 1040px, 100vw"
            className="h-auto w-full rounded-2xl border border-gray-200"
          />
        </div>

        {/* Rendered on the server from blog-content/, so every link is in the page source. */}
        <div
          className="case-study-prose blog-prose mx-auto max-w-[760px] px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <footer className="mx-auto max-w-[760px] px-5 pb-16 sm:px-8">
          <ul aria-label="Tags" className="flex flex-wrap gap-2 border-t border-gray-200 pt-8">
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-gray-200 px-3.5 py-1.5 text-sm text-gray-600">
                {tag}
              </li>
            ))}
          </ul>
        </footer>
      </article>

      <FooterSection />
    </main>
  );
}
