/**
 * Blog post index data.
 *
 * Each record powers a card on /blog and the article at /blog/<slug>. The
 * article body is stored as ready-to-publish HTML in `blog-content/` and is
 * rendered on the server, so every link in it is in the page source.
 * Read time is derived from that HTML at build time (see `src/lib/blog.ts`).
 *
 * Posts are sorted newest-first by `publishedDate` when loaded.
 */

export interface BlogImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface BlogPostRecord {
  /** URL segment: the post lives at /blog/<slug>. */
  slug: string;
  /** The article's H1. */
  title: string;
  /** <title> tag text (60 characters or fewer). */
  seoTitle: string;
  /** Meta description. */
  description: string;
  /** Short summary shown on the blog index. */
  excerpt: string;
  category: string;
  tags: string[];
  /** ISO date the article was published. */
  publishedDate: string;
  author: string;
  featuredImage: BlogImage;
  /** HTML body, relative to the project root. */
  htmlPath: string;
}

export type BlogPost = BlogPostRecord & {
  wordCount: number;
  readTime: number;
};

export const blogPostRecords: BlogPostRecord[] = [
  {
    slug: 'introducing-peopleparity-erp',
    title: 'Introducing PeopleParity ERP: One Platform for HR, Sales, Projects and Accounting',
    seoTitle: 'PeopleParity ERP: One Platform for Your Whole Company',
    description:
      'PeopleParity ERP brings HR and payroll, CRM, hiring, projects, assets, inventory and accounting into one platform with one login and one subscription.',
    excerpt:
      'One platform for HR and payroll, CRM, hiring, projects, assets, inventory and accounting, with one login and one per-user subscription.',
    category: 'Product launch',
    tags: ['ERP', 'SaaS', 'HR software', 'Business software', 'Product launch'],
    publishedDate: '2026-12-09',
    author: 'Inzint',
    featuredImage: {
      src: '/assets/images/blog/introducing-peopleparity-erp/introducing-peopleparity-erp.jpg',
      alt: 'PeopleParity ERP dashboard on a laptop and phone',
      width: 1600,
      height: 900,
    },
    htmlPath: 'blog-content/introducing-peopleparity-erp.html',
  },
];
