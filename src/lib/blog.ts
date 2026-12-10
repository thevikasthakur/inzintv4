import fs from 'node:fs';
import path from 'node:path';
import { blogPostRecords, type BlogPost, type BlogPostRecord } from '@/data/blog';

const WORDS_PER_MINUTE = 225;

/** The post body as stored in `blog-content/`. */
export function getBlogPostHtml(record: BlogPostRecord): string {
  return fs.readFileSync(path.join(process.cwd(), record.htmlPath), 'utf8').trim();
}

function htmlWordCount(html: string): number {
  return html
    .replace(/<figure[\s\S]*?<\/figure>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

function withReadingData(record: BlogPostRecord): BlogPost {
  let wordCount = 0;
  try {
    wordCount = htmlWordCount(getBlogPostHtml(record));
  } catch {
    wordCount = 0;
  }

  return {
    ...record,
    wordCount,
    readTime: Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE)),
  };
}

/** All blog posts with derived reading data, newest first. */
export function getBlogPosts(): BlogPost[] {
  return blogPostRecords
    .map(withReadingData)
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  const record = blogPostRecords.find((post) => post.slug === slug);
  return record ? withReadingData(record) : undefined;
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** "2026-12-09" → "December 9, 2026", without timezone drift. */
export function formatPostDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${MONTHS[(month ?? 1) - 1] ?? ''} ${day}, ${year}`;
}
