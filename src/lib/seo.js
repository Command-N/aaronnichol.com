import { Marked } from 'marked';
import { publishedAt } from './order.js';

// Shared facts about the site and its author, used for search and AI metadata.
export const SITE_NAME = 'Aaron Nichol';
export const SITE_DESCRIPTION = 'Writing about agentic AI, enterprise technology, and building things.';
export const AUTHOR_NAME = 'Aaron Nichol';
export const AUTHOR_LINKEDIN = 'https://www.linkedin.com/in/aaronnichol';

// The address a post or link post lives at, with the trailing slash that
// Cloudflare Pages serves without a redirect: /2026/12/my-post/
export function entryPath(entry) {
  const date = entry.data.date;
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const slug = entry.id.replace(/\.md$/, '');
  return `/${date.getFullYear()}/${month}/${slug}/`;
}

const marked = new Marked();
const MAX_LENGTH = 160;

function plainText(markdown) {
  return marked
    .parseInline(markdown)
    .replace(/<[^>]*>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function shorten(text) {
  if (text.length <= MAX_LENGTH) return text;
  const cut = text.slice(0, MAX_LENGTH - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.—-]+$/, '')}…`;
}

// A one-line summary for search results and link previews. Uses the
// `description` frontmatter field when a post has one. Otherwise it takes the
// first paragraph of the author's own words, skipping images and code, and
// only falls back to quoted text when the post is nothing but a quote.
export function entryDescription(entry) {
  if (entry.data.description) return entry.data.description;

  const body = (entry.body ?? '').split('<!--more-->')[0];
  const tokens = marked.lexer(body);
  let quoted = '';

  for (const token of tokens) {
    if (token.type === 'paragraph') {
      const text = plainText(token.text);
      if (text) return shorten(text);
    } else if (token.type === 'blockquote' && !quoted) {
      const first = token.tokens?.find((t) => t.type === 'paragraph');
      if (first) quoted = plainText(first.text);
    }
  }

  return quoted ? shorten(quoted) : SITE_DESCRIPTION;
}

// Structured data (schema.org JSON-LD) that describes the person who writes the site.
export function authorJsonLd(site) {
  return {
    '@type': 'Person',
    name: AUTHOR_NAME,
    url: new URL('/about/', site).toString(),
    sameAs: [AUTHOR_LINKEDIN],
  };
}

// Structured data for one post or link post: what it is, who wrote it and when.
export function entryJsonLd(entry, site) {
  const url = new URL(entryPath(entry), site).toString();
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: entry.data.title,
    description: entryDescription(entry),
    url,
    mainEntityOfPage: url,
    datePublished: publishedAt(entry).toISOString(),
    author: authorJsonLd(site),
    publisher: authorJsonLd(site),
    inLanguage: 'en-AU',
  };
  if (entry.data.updated) data.dateModified = entry.data.updated.toISOString();
  if (entry.data.tags?.length) data.keywords = entry.data.tags.join(', ');
  // Link posts comment on someone else's piece: say which one.
  if (entry.data.url) data.isBasedOn = entry.data.url;
  return data;
}
