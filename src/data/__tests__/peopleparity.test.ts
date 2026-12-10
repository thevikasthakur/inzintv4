import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { blogPostRecords } from '@/data/blog';
import { caseStudyRecords } from '@/data/case-studies';

/**
 * PeopleParity ERP link brief (3 December 2026): every link to the product
 * must point at https://www.peopleparity.com/ with the anchor text
 * "PeopleParity ERP" and must stay followed.
 */
const PRODUCT_LINK_HTML = '<a href="https://www.peopleparity.com/">PeopleParity ERP</a>';
const PRODUCT_LINK_MD = '[PeopleParity ERP](https://www.peopleparity.com/)';
const UNFOLLOWED = /rel="[^"]*\b(nofollow|sponsored|ugc)\b/i;

const root = process.cwd();
const read = (relative: string) => fs.readFileSync(path.join(root, relative), 'utf8');
const publicFileExists = (src: string) => fs.existsSync(path.join(root, 'public', src));

describe('blog posts', () => {
  it('have unique slugs and an HTML body on disk', () => {
    const slugs = blogPostRecords.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const post of blogPostRecords) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      expect(fs.existsSync(path.join(root, post.htmlPath))).toBe(true);
      expect(publicFileExists(post.featuredImage.src)).toBe(true);
      expect(post.featuredImage.alt.trim()).not.toBe('');
      expect(post.seoTitle.length).toBeLessThanOrEqual(60);
    }
  });

  it('every image in a post body is served from public/ and has alt text', () => {
    for (const post of blogPostRecords) {
      const html = read(post.htmlPath);
      const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
      for (const img of images) {
        const src = img.match(/\bsrc="([^"]+)"/)?.[1] ?? '';
        expect(src.startsWith('/'), `${post.slug}: ${src} is not a site URL`).toBe(true);
        expect(publicFileExists(src), `${post.slug}: missing ${src}`).toBe(true);
        expect(img).toMatch(/\balt="[^"]+"/);
      }
    }
  });
});

describe('Introducing PeopleParity ERP post', () => {
  const post = blogPostRecords.find((record) => record.slug === 'introducing-peopleparity-erp');

  it('exists', () => {
    expect(post).toBeDefined();
  });

  it('keeps the first link exactly as written and followed', () => {
    const html = read(post!.htmlPath);
    const firstLink = html.match(/<a\b[^>]*>[\s\S]*?<\/a>/)?.[0];
    expect(firstLink).toBe(PRODUCT_LINK_HTML);
    expect(html).not.toMatch(UNFOLLOWED);
  });

  it('has all 11 in-post screenshots', () => {
    const html = read(post!.htmlPath);
    expect(html.match(/<img\b/g)?.length).toBe(11);
  });
});

describe('PeopleParity ERP case study', () => {
  const study = caseStudyRecords.find((record) => record.id === 'peopleparity-erp');

  it('is on the case studies index at /case-studies/peopleparity-erp', () => {
    expect(study?.slug).toBe('/case-studies/peopleparity-erp');
    expect(fs.existsSync(path.join(root, 'src/app/case-studies/peopleparity-erp/page.tsx'))).toBe(true);
  });

  it('uses the product link as the first link in the article', () => {
    const markdown = read(study!.markdownPath);
    const firstLink = markdown.match(/(?<!!)\[[^\]]+\]\([^)]+\)/)?.[0];
    expect(firstLink).toBe(PRODUCT_LINK_MD);
  });

  it('only references images that exist', () => {
    const markdown = read(study!.markdownPath);
    for (const [, src] of markdown.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
      expect(publicFileExists(src), `missing ${src}`).toBe(true);
    }
    expect(publicFileExists(study!.cover.src)).toBe(true);
  });
});
