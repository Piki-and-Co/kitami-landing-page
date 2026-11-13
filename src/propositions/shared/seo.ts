/**
 * JSON-LD (schema.org) for the proposals. One @graph per page, entities linked by @id so search
 * engines and answer engines (GEO) read one coherent organisation / product / page, instead of the
 * current site's single SoftwareApplication at 0 € (KitamiLayout.astro), which describes a free app.
 *
 * Only facts from facts.ts go in here. Unknowns (video upload dates, price…) are left out, never guessed.
 */
import { brand, links, faq as faqFacts } from './facts';

const site = brand.siteUrl;
export const ids = {
	org: `${site}/#organization`,
	website: `${site}/#website`,
	game: `${site}/#kitami`,
};

export type JsonLd = Record<string, unknown>;

export function organization(logoUrl?: string): JsonLd {
	return {
		'@type': 'Organization',
		'@id': ids.org,
		name: brand.studio,
		url: `${site}${links.studio}`,
		...(logoUrl ? { logo: logoUrl } : {}),
		description: brand.studioPitch,
		sameAs: [brand.studioUrl, ...links.socials.map((s) => s.href)],
		// Partenaires de recherche cités sur le site (piki-and-co.astro, lejeu-geo.astro).
		knowsAbout: ['compétences psychosociales', 'didactique des langues', 'jeux sérieux', 'game design'],
	};
}

export function website(): JsonLd {
	return {
		'@type': 'WebSite',
		'@id': ids.website,
		url: `${site}/`,
		name: brand.product,
		inLanguage: 'fr-FR',
		publisher: { '@id': ids.org },
	};
}

/** Ki-tämi itself. `Game` rather than `Product`: nothing is on sale yet (pre-launch), and a Product without offers is flagged by Google. */
export function game(imageUrl?: string): JsonLd {
	return {
		'@type': 'Game',
		'@id': ids.game,
		name: brand.product,
		description: brand.tagline,
		url: `${site}/`,
		...(imageUrl ? { image: imageUrl } : {}),
		inLanguage: ['fr', 'en'],
		genre: ['jeu narratif', 'jeu éducatif', 'jeu multi-support'],
		audience: { '@type': 'PeopleAudience', suggestedMinAge: 4, suggestedMaxAge: 10 },
		about: [
			{ '@type': 'DefinedTerm', name: 'Compétences psychosociales (CPS)' },
			{ '@type': 'DefinedTerm', name: "Éveil à l'anglais" },
		],
		publisher: { '@id': ids.org },
		creator: { '@id': ids.org },
	};
}

export function webPage(url: string, name: string, description: string): JsonLd {
	return {
		'@type': 'WebPage',
		'@id': `${url}#webpage`,
		url,
		name,
		description,
		inLanguage: 'fr-FR',
		isPartOf: { '@id': ids.website },
		about: { '@id': ids.game },
	};
}

/** FAQPage from facts.faq (default) or from a subset. Visible on-page Q&A must match it exactly. */
export function faqPage(items: Array<{ q: string; a: string }> = faqFacts): JsonLd {
	return {
		'@type': 'FAQPage',
		mainEntity: items.map(({ q, a }) => ({
			'@type': 'Question',
			name: q,
			acceptedAnswer: { '@type': 'Answer', text: a },
		})),
	};
}

/**
 * VideoObject. Google requires uploadDate for video rich results; it is unknown (facts.unknowns.videoMeta),
 * so it is omitted: the entity still helps understanding, it just won't get the video badge until filled in.
 */
export function videoObject(v: { label: string; src: string }, thumbnailUrl: string, description: string): JsonLd {
	return {
		'@type': 'VideoObject',
		name: v.label,
		description,
		thumbnailUrl,
		contentUrl: new URL(v.src, site).href,
		publisher: { '@id': ids.org },
		about: { '@id': ids.game },
	};
}

export function breadcrumb(items: Array<{ name: string; url: string }>): JsonLd {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
	};
}

export function graph(...nodes: JsonLd[]): string {
	return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
}
