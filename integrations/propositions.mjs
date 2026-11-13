// Routes the six redesign proposals (src/propositions/pN/index.astro) to /propositions/N/.
//
// ONLY_PROPOSITION=3 injects only proposal 3, so one proposal can be built while another
// is half-written. Without it, every proposal whose index.astro exists is routed.
import { existsSync } from 'node:fs';

export default function propositions() {
	return {
		name: 'kitami-propositions',
		hooks: {
			'astro:config:setup': ({ injectRoute, config }) => {
				const only = process.env.ONLY_PROPOSITION;
				for (let n = 1; n <= 6; n++) {
					if (only && String(n) !== only) continue;
					const entrypoint = `./src/propositions/p${n}/index.astro`;
					if (!existsSync(new URL(entrypoint, config.root))) continue;
					injectRoute({ pattern: `/propositions/${n}`, entrypoint });
				}
			},
		},
	};
}
