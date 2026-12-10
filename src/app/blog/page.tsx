import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock3 } from 'lucide-react';
import { FooterSection } from '@/components/sections';
import { formatPostDate, getBlogPosts } from '@/lib/blog';

const slug = '/blog';
const title = 'Blog';
const description =
  'News and articles from Inzint: product launches, engineering write-ups and practical guides for teams building software.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: slug },
  openGraph: {
    title: `${title} | Inzint`,
    description,
    type: 'website',
    url: slug,
  },
};

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Inzint blog',
    description,
    url: `https://inzint.com${slug}`,
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `https://inzint.com/blog/${post.slug}`,
      datePublished: post.publishedDate,
    })),
  };

  return (
    <main className="min-h-screen bg-white pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="border-b border-gray-200 px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="container mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary-600">Inzint blog</p>
          <h1 className="case-study-title mt-4 text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
            News and articles
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">{description}</p>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:py-20">
        <div className="container mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.slug} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="overflow-hidden rounded-2xl border border-gray-200">
                  <Image
                    src={post.featuredImage.src}
                    alt={post.featuredImage.alt}
                    width={post.featuredImage.width}
                    height={post.featuredImage.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
                  <span className="font-semibold text-primary-600">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.publishedDate}>{formatPostDate(post.publishedDate)}</time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime} min read
                  </span>
                </div>
                <h2 className="case-study-title mt-3 text-2xl font-semibold leading-snug text-gray-950 transition-colors group-hover:text-primary-600">
                  {post.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-gray-600">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-950">
                  Read the post
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
