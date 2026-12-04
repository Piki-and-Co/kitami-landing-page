/**
 * FAQ shared by the home page (questions flagged `landing`) and /faq/ (every question, by theme).
 * One question = one file in src/content/faq/<theme>/: see docs/faq.md.
 */
import type { CollectionEntry } from 'astro:content';

/**
 * Themes of /faq/, in page order. `slug` is the folder under src/content/faq/ and the section anchor
 * (/faq/#cps). Titles: PROPOSED wording (2026-12-03), to be validated by the maintainer.
 */
export const faqThemes = [
  { slug: 'le-jeu', title: 'Le jeu' },
  { slug: 'campagne', title: 'Campagne, bêta-test et achat' },
  { slug: 'ecrans', title: 'Écrans et jeux vidéo' },
  { slug: 'cps', title: 'Les compétences psychosociales' },
  { slug: 'recherche', title: 'Méthode, recherche et Observatoire' },
  { slug: 'piki-and-co', title: 'Piki & Co' },
] as const;

export type FaqEntry = CollectionEntry<'faq'>;

/**
 * Answer as structured data: TODO markers and comments are left out, a nested collapsible
 * becomes a bold line (Google accepts a limited set of tags), site-relative links become absolute.
 */
export const toAnswerHtml = (html = '', site: URL | string) =>
  html
    .replace(/\s*<mark class="todo">[\s\S]*?<\/mark>/g, '')
    .replace(/<!--[\s\S]*?-->\s*/g, '')
    .replace(/<summary>([\s\S]*?)<\/summary>/g, '<p><strong>$1</strong></p>')
    .replace(/<\/?details[^>]*>/g, '')
    .replace(/href="(\/[^"]*)"/g, (_, path) => `href="${new URL(path, site).href}"`)
    .trim();

/** One FAQPage node for a set of questions (a page should carry a single FAQPage). */
export const faqPageSchema = (entries: FaqEntry[], pageId: string, site: URL | string) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': pageId,
  inLanguage: 'fr-FR',
  mainEntity: entries.map((entry) => ({
    '@type': 'Question',
    name: entry.data.question,
    ...(entry.data.variant ? { alternateName: entry.data.variant } : {}),
    acceptedAnswer: { '@type': 'Answer', text: toAnswerHtml(entry.rendered?.html, site) },
  })),
});
