import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
	const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
	return rss({
		title: 'Le journal Ki-tämi',
		description: "Compétences psychosociales, éveil à l'anglais, écrans et jeu : les réponses de l'équipe Ki-tämi.",
		site: context.site!,
		items: posts.map((p) => ({
			title: p.data.title,
			description: p.data.summary,
			pubDate: p.data.pubDate,
			link: `/propositions/blog/${p.id}/`,
			categories: p.data.tags,
		})),
		customData: '<language>fr-FR</language>',
	});
}
