/**
 * Faits Ki-tämi : seule source autorisée pour les six propositions.
 *
 * Chaque valeur est reprise mot pour mot du site existant (branche new-landing-page, commit 3adf247),
 * avec le fichier d'origine en commentaire. Rien ici n'est inventé : un fait absent du site
 * n'existe pas pour les propositions, il devient un <Todo> visible.
 * Le texte nouveau des propositions passe par <Draft>, jamais par ce fichier.
 *
 * Écarts assumés par rapport au mot pour mot (à valider) :
 * - fautes corrigées : « De 4 et 10 ans » → « De 4 à 10 ans » ; « dur » → « dure » ; « n'exédent pas plus de » →
 *   « n'excèdent pas » ; « propose » → « proposent » ; « pédagogique expérientielle » → « pédagogie » ;
 *   « avoir développer » → « avoir développé » ; « pilot » → « pilote » ; « nécessaire » → « nécessaires » ;
 *   « Resoudre » → « Résoudre » ; « spécificiquement » → « spécifiquement ».
 * - « Biumiz » (ancien nom du jeu) → « Ki-tämi » dans la description de Charlotte.
 * - `faq` : réponses lejeu-geo / approche-geo condensées (sens inchangé, chiffres identiques).
 */
import type { ImageMetadata } from 'astro';

import logoKitami from '@assets/LogoKitamiLight.webp';
import logoPiki from '@assets/logo.webp';
import imgHero from '@assets/LandingPage.webp';
import imgJeuVideo from '@assets/KitamiJeuVideo.webp';
import imgJeuPlateau from '@assets/KitamiJeuPlateau.webp';
import imgLivret from '@assets/KitamiLivretParents.webp';
import imgAppli from '@assets/KitamiAppliComp.webp';
import imgDoudou from '@assets/Doudou_NewDA-HD_Droite.webp';
import imgRobot from '@assets/UniteDiag_NewDA-HD_Droite.webp';
import imgFleur from '@assets/FleurChoupie.webp';
import imgKitamiSketch from '@assets/Kitami_Smile.webp';
import imgTomLaughSketch from '@assets/Tom_Laugh.webp';
import imgTomAmazedSketch from '@assets/Tom_Amazing.webp';
import posterDemo from '@assets/videos/JeuVideoKitami-Demo.webp';
import posterPrix from '@assets/videos/PrixLaurenceSchmoll.webp';

import photoAmandine from '@assets/PhotoAmandine.webp';
import photoLaurence from '@assets/PhotoLaurence.webp';
import photoAlex from '@assets/PhotoAlex.webp';
import photoOlivier from '@assets/PhotoOlivier.webp';
import photoIris from '@assets/PhotoIris.webp';
import photoCharlotte from '@assets/PhotoCharlotte.webp';
import photoElodie from '@assets/PhotoElodie.webp';
import photoKubra from '@assets/PhotoKubra.webp';
import photoWren from '@assets/LogoWren.webp';
import photoMegane from '@assets/PhotoMegane.webp';
import photoQais from '@assets/PhotoQais.webp';
import photoEnzo from '@assets/PhotoEnzo.webp';

import logoConectus from '@assets/CONECTUS-BaselineFR_HD2018_Blanc.webp';
import logoCnrs from '@assets/LOGO_CNRS_HD.webp';
import logoUnistra from '@assets/Unistra2_HD_FondBlanc.webp';
import logoDeeptech from '@assets/LesDeeptech_Blanc.webp';
import logoBiovalley from '@assets/MembreBiovalley.webp';
import logoSemia from '@assets/Logo-Semia.webp';
import logoFrenchTech from '@assets/Logo_FT_Est_Blanc.webp';
import logoFrance2030 from '@assets/France2030_Blanc.webp';
import logoEms from '@assets/LogoEMS.webp';
import logoAccro from '@assets/LogoAccro.webp';
import logoTangoScan from '@assets/LogoTangoScan-2026.webp';

/* ------------------------------------------------------------------ Identité */

export const brand = {
	product: 'Ki-tämi',
	studio: 'Piki & Co',
	siteUrl: 'https://ki-tami.com',
	studioUrl: 'https://piki-and-co.com', // KitamiLayout.astro (JSON-LD author.url)
	logo: logoKitami, // fixe : ne pas recadrer, recolorer ni déformer
	studioLogo: logoPiki,
	ages: '4-10 ans', // index.astro, lejeu-geo.astro
	// index.astro, hero :
	tagline: "Le 1er jeu narratif multi-support qui renforce les compétences psychosociales de vos enfants, en les éveillant à l'anglais",
	// piki-and-co.astro, hero :
	studioMotto: "Jouer, s'éveiller, s'accomplir.",
	studioPitch: "En collaboration avec la recherche académique française, le studio Piki & Co imagine, conçoit et réalise des jeux éducatifs immersifs à la didactique invisible. Sa mission est de permettre à tout enfant de construire les clefs de son épanouissement et de sa réussite future de manière accessible et engageante.",
	// lejeu.astro, section-lead :
	gamePitch: "Avec Ki-tämi, il ne s'agit pas d'exercices, mais de vivre de grandes histoires ! Grâce à notre toute nouvelle pédagogie expérientielle et immersive, l'enfant apprend l'interaction, l'entraide, l'empathie, il développe sa confiance en lui… et tout ça, en anglais !",
	// approche.astro :
	approachPitch: "Issue d'une collaboration pérenne avec des laboratoires de recherche publique en sciences humaines, notre approche innovante s'appuie sur trois piliers.",
	// cps.astro / approche.astro / lejeu.astro, bandeau final :
	ctaTitle: "Prêt à entrer dans l'aventure qui fait grandir ?",
	ctaLabel: "Rejoignez l'aventure !",
} as const;

/* ------------------------------------------------------------------ Liens */

export const links = {
	newsletter: '/inscription/', // formulaire Brevo (RGPD + reCAPTCHA), index.astro
	// Campagne MyMoojo : PRÉ-LANCEMENT (réponse du mainteneur, 2026-11-13). index.astro, lejeu-geo.astro.
	crowdfunding: 'https://app.mymoojo.com/project/ki-tami',
	cps: '/cps/',
	approche: '/approche/',
	jeu: '/lejeu/',
	studio: '/piki-and-co/',
	blog: '/propositions/blog/',
	legal: { mentions: '/legal/mention', privacy: '/legal/privacy', cookies: '/legal/cookies' },
	// KitamiLayout.astro, pied de page :
	socials: [
		{ name: 'LinkedIn', href: 'https://www.linkedin.com/company/piki-and-co' },
		{ name: 'TikTok', href: 'https://www.tiktok.com/@piki.and.co' },
		{ name: 'Instagram', href: 'https://www.instagram.com/piki.and.co/' },
		{ name: 'Facebook', href: 'https://www.facebook.com/61588273838732' },
		{ name: 'YouTube', href: 'https://www.youtube.com/@PikiAndCo' },
	],
} as const;

/* ------------------------------------------------------------------ Preuves */

// index.astro, `stats` :
export const stats = [
	{ value: '10 ans', label: 'de recherche académique française' },
	{ value: '+ 70 enfants', label: 'nous ont aidé à développer Ki-tämi' },
	{ value: "Prix de l'innovation 2026", label: "décerné par le Pôle Universitaire d'Innovation Alsace" },
	{ value: 'DeepTech', label: "Label décerné en 2025 par la Banque Publique d'Investissement (BPI)" },
] as const;

// piki-and-co.astro, partenaires (alt d'origine).
// `surface` = fond sur lequel le fichier fourni se lit (mesuré avec ImageMagick le 2026-11-13 ; corrige un
// commentaire précédent qui les disait presque tous blancs) :
//   'dark'  logo clair sur fond transparent : France 2030, DeepTech, French Tech Est, Eurométropole, Biovalley, Unistra
//   'own'   fichier opaque avec son propre fond : Conectus et SEMIA (blanc), Tango & Scan (bleu), Accro (noir)
//   'light' logo foncé sur fond transparent : CNRS (disque bleu marine)
export const partners: Array<{ name: string; logo: ImageMetadata; kind: 'recherche' | 'financement' | 'écosystème'; surface: 'dark' | 'light' | 'own' }> = [
	{ name: 'Centre National de la Recherche Scientifique (CNRS)', logo: logoCnrs, kind: 'recherche', surface: 'light' },
	{ name: 'Université de Strasbourg', logo: logoUnistra, kind: 'recherche', surface: 'dark' },
	{ name: "SATT Conectus d'Alsace", logo: logoConectus, kind: 'recherche', surface: 'own' },
	{ name: 'SEMIA Quest for Change', logo: logoSemia, kind: 'écosystème', surface: 'own' },
	{ name: 'Biovalley France', logo: logoBiovalley, kind: 'écosystème', surface: 'dark' },
	{ name: 'La French Tech Est', logo: logoFrenchTech, kind: 'écosystème', surface: 'dark' },
	{ name: 'Financé par le programme France 2030', logo: logoFrance2030, kind: 'financement', surface: 'dark' },
	{ name: 'Label Les DeepTech française', logo: logoDeeptech, kind: 'financement', surface: 'dark' },
	{ name: 'Concours Tango & Scan, lauréats 2026', logo: logoTangoScan, kind: 'financement', surface: 'own' },
	{ name: 'Eurométropole de Strasbourg', logo: logoEms, kind: 'écosystème', surface: 'dark' },
	{ name: 'Association Accro', logo: logoAccro, kind: 'écosystème', surface: 'own' },
];

/* ------------------------------------------------------------------ Produit */

// index.astro, `supports` ; textes détaillés : lejeu.astro, lejeu-geo.astro.
export const supports = [
	{ key: 'video', title: 'Un chapitre du jeu vidéo', image: imgJeuVideo,
	  text: "Dans le jeu vidéo narratif, l'enfant est immergé progressivement dans la communication en anglais et vit des aventures spécifiquement conçues pour stimuler sa curiosité, son autonomie et son intelligence émotionnelle." },
	{ key: 'livret', title: 'Un carnet d\'expédition', image: imgLivret,
	  text: "Avec le livret, vous disposez de tous les outils dont vous avez besoin pour soutenir le développement socio-émotionnel de votre enfant et l'accompagner dans ses aventures en anglais." },
	{ key: 'appli', title: 'Une application compagnon', image: imgAppli,
	  text: "Parce que tout le monde ne parle pas couramment anglais, cette application met à votre disposition tous les audio dont vous avez besoin pour les activités, enregistrés en studio par des anglophones." },
	{ key: 'plateau', title: 'Un jeu de plateau', image: imgJeuPlateau,
	  text: "En reprenant les notions exposées dans le chapitre du jeu vidéo, le jeu de société prolonge l'expérience dans le réel et crée des moments de partage pour entraîner les compétences relationnelles." },
] as const;
export const supportsEN = [
	{ key: 'video', title: 'Douze chapitres du jeu vidéo', image: imgJeuVideo,
	  text: "Le jeu vidéo narratif reste le même, vous pouvez y jouer avec toute la classe, par petit groupe ou suggérer d'y jouer à la maison. Vous pouvez aussi laisser ce support de côté." },
	{ key: 'livret', title: 'Six carnets d\'expédition & six albums d\'histoires', image: imgLivret,
	  text: "Cette version destinée aux professionnels, vous guide dans le développement des CPS de vos élèves en passant par l'éveil à l'anglais. Les albums d'histoires reprennent la narration du jeu vidéo pour un réinvestissement hors écran." },
	{ key: 'appli', title: 'Une application compagnon', image: imgAppli,
	  text: "Parce que tout le monde ne parle pas couramment anglais, cette application met à votre disposition tous les audio dont vous avez besoin pour les activités pédagogique, enregistrés en studio par des anglophones." },
	{ key: 'plateau', title: 'Un jeu de plateau', image: imgJeuPlateau,
	  text: "En reprenant les notions exposées dans le chapitre du jeu vidéo, le jeu de société prolonge l'expérience dans le réel et crée des moments de partage pour soutenir la cohésion de la classe." },
] as const;


// lejeu-geo.astro (faits de format) :
export const gameFacts = {
	structure: "Ki-tämi est un jeu narratif spécialement conçu pour les enfants de 4 à 10 ans. Il est organisé en arc narratif de 12 chapitres. Chaque arc s'adresse spécifiquement à un âge donné : l'arc numéro 1 s'adresse aux enfants de 4 ans, l'arc numéro 2 aux enfants de 5 ans, et ainsi de suite. A chaque chapitre correspond un jeu de société.",
	solo: "Le jeu vidéo est initialement conçu pour être utilisé en autonomie par un seul enfant, mais il est tout à fait possible de l'utiliser en famille, en classe ou en atelier éducatif.",
	players: 'Chaque jeu de société est conçu pour 2 à 4 joueurs.',
	chaptersPerArc: 12,
	chaptersPerArcEN: 6,
	sessionVideo: 'Pour les enfants de 4 à 6 ans, une partie du jeu vidéo Ki-tämi dure entre 10 et 12 min. Nous préconisons de ne faire qu\'une seule partie par semaine.',
	sessionBoard: 'Pour les enfants de 4 à 6 ans, les parties des jeux de société sont rapides, elles n\'excèdent pas 20 minutes.',
	hybrid: "Le matériel physique soutient la manipulation, le dialogue direct et la dynamique familiale, tandis que le jeu vidéo et la plateforme numérique proposent des scénarios évolutifs et des supports audios. Le numérique vient enrichir l'expérience sans jamais remplacer l'interaction humaine.",
	difference: "Contrairement aux jeux éducatifs classiques axés sur les connaissances scolaires, Ki-tämi cible spécifiquement le développement émotionnel et relationnel. Sa pédagogie expérientielle et immersive est issue de la collaboration entre Piki & Co, le CNRS et l'Université de Strasbourg.",
	whereToBuy: 'Le jeu Ki-tämi fera bientôt l\'objet d\'une campagne de crowdfunding sur la plateforme MyMoojo !',
} as const;

// index.astro, `reasons` :
export const reasons = [
	"De 4 à 10 ans est une période cruciale de la construction de soi et du rapport aux autres.",
	"C'est à cet âge que l'apprentissage des langues est le plus facile et le plus efficace.",
	"Avec un usage raisonné et un contenu adapté, les écrans deviennent un outil éducatif puissant.",
] as const;

/* ------------------------------------------------------------------ Méthode */

export type Citation = { label: string; href: string };

// approche.astro, trois piliers (avec leurs sources d'origine) :
export const pillars: Array<{ n: number; title: string; text: string; sketch: ImageMetadata; sources: Citation[] }> = [
	{ n: 1, title: "S'ouvrir par les langues", sketch: imgKitamiSketch,
	  text: "Les enfants bilingues sont avantagés dans leur développement cognitif, émotionnel et social… à condition d'avoir développé les savoir-faire d'interaction et de communication. Notre toute nouvelle pédagogie est expérientielle, culturelle et immersive. L'enfant apprend à interagir et à communiquer en anglais via des simulations du réel.",
	  sources: [
		{ label: 'Nicoladis, E. et al., 2016', href: 'https://www.enfant-encyclopedie.com/deuxieme-langue/selon-experts/deuxieme-languebilinguisme-chez-les-jeunes-enfants-et-impacts-sur-le' },
		{ label: 'Fan, S. P. et al., 2015', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4791950/' },
	  ] },
	{ n: 2, title: 'Apprendre par le jeu', sketch: imgTomLaughSketch,
	  text: "Le jeu engage les sens et les émotions, ce qui favorise l'acquisition de nouvelles compétences. Il est donc le meilleur vecteur d'apprentissage. Nos expériences ludiques sont calibrées par tranche d'âge. Aucune directive, uniquement du jeu.",
	  sources: [
		{ label: 'Gee, J.P., 2007', href: 'https://dl.acm.org/doi/abs/10.1145/950566.950595' },
		{ label: 'Berry, V., 2012', href: 'https://journals.openedition.org/questionsdecommunication/9170' },
	  ] },
	{ n: 3, title: 'Le numérique au service du lien', sketch: imgTomAmazedSketch,
	  text: "Le jeu vidéo pour l'immersion et la découverte des nouvelles notions, le jeu de société pour la pratique dans le réel et le partage en famille. Le numérique comme vecteur d'interactions sociales, pas de remplacement.",
	  sources: [] },
];

// cps.astro, trois familles :
export const cpsFamilies = [
	{ title: 'Compétences cognitives', text: 'Conscience de soi, maîtrise de soi, pensée critique, prise de décision constructive, etc.' },
	{ title: 'Compétences émotionnelles', text: 'Reconnaître, comprendre et savoir réguler ses émotions au quotidien.' },
	{ title: 'Compétences sociales', text: 'Empathie, communication efficace, création de lien, résolution de conflits.' },
] as const;

// cps-geo.astro, six compétences générales (référentiel Santé publique France) :
export const cpsSix = [
	'Avoir conscience de soi',
	'Savoir se maîtriser pour s\'accomplir',
	'Avoir conscience de ses émotions et de son stress',
	'Réguler ses émotions et son stress',
	'Développer des relations constructives',
	'Résoudre des difficultés relationnelles',
] as const;

// cps.astro, bandeau d'impact + sources :
export const cpsImpact = {
	text: "Lorsqu'elles sont bien développées, ces compétences réduisent les violences, préviennent l'anxiété, améliorent le climat scolaire et favorisent la réussite.",
	sources: [
		{ label: 'Santé publique France, 2022 (mis à jour 2026)', href: 'https://www.santepubliquefrance.fr/sante-mentale/depression-et-anxiete/rapportsynthese/les-competences-psychosociales-etat-des-connaissances-scientifiques-et-theoriques' },
		{ label: 'Heckman, J. & Kautz, T., 2012', href: 'https://tkautz.github.io/documents/Heckman_Kautz_2012_Hard%20Evidence.pdf' },
	] as Citation[],
	nationalCause: "Leur renforcement auprès des enfants fait l'objet d'actions prioritaires dans le cadre de la Grande Cause Nationale 2025-2026, la Santé Mentale.",
} as const;

// approche.astro, FAQ écrans (rapport remis à l'Élysée, avril 2024) :
export const screenGuidance = {
	points: [
		"Pas d'écrans avant 3 ans,",
		"À partir de 3 ans, limiter le temps d'écran à 1h maximum par jour,",
		"Choisir des contenus adaptés à votre enfant vis-à-vis de sa maturité cognitive et émotionnelle.",
	],
	insight: "Ce qui rend les écrans toxiques pour vos enfants est l'appauvrissement des interactions sociales qui en découlent. Si vous utilisez le contenu vidéo comme prétexte pour discuter et passer du temps ensemble, alors tout ira bien !",
	source: { label: 'Rapport remis à l\'Élysée, avril 2024 — « Enfants et écrans, À la recherche du temps perdu »', href: 'https://www.elysee.fr/admin/upload/default/0001/16/fbec6abe9d9cc1bff3043d87b9f7951e62779b09.pdf' } as Citation,
} as const;

/* ------------------------------------------------------------------ FAQ (réponses existantes) */

// Questions/réponses déjà publiées (cps.astro, approche.astro, lejeu.astro, *-geo.astro).
// Une FAQ de proposition ne peut contenir que celles-ci ; une question nouvelle = <Draft> + réponse sourcée.
export const faq: Array<{ q: string; a: string; source: string }> = [
	{ q: "Qu'est-ce que les compétences psychosociales (CPS) ?",
	  a: "Les CPS sont des ressources psychologiques permettant de faire face aux aléas de la vie. Elles sont centrales dans le programme de Santé Publique France et font l'objet d'actions prioritaires dans le cadre de la Grande Cause Nationale 2025-2026 sur la Santé Mentale.",
	  source: 'src/pages/cps.astro' },
	{ q: "À partir de quel âge et pour combien de joueurs le jeu Ki-tämi est-il adapté ?",
	  a: "Ki-tämi est conçu pour les enfants de 4 à 10 ans, en arcs narratifs de 12 chapitres : un arc par âge. Le jeu vidéo se joue en autonomie, en famille, en classe ou en atelier ; chaque jeu de société se joue de 2 à 4 joueurs.",
	  source: 'src/pages/lejeu-geo.astro' },
	{ q: "Combien de temps dure une partie de jeu Ki-tämi ?",
	  a: "Pour les 4-6 ans, une partie du jeu vidéo dure entre 10 et 12 minutes, une fois par semaine. Les parties de jeu de société n'excèdent pas 20 minutes.",
	  source: 'src/pages/lejeu-geo.astro' },
	{ q: "En quoi Ki-tämi diffère-t-il d'un jeu éducatif classique ?",
	  a: "Ki-tämi cible le développement émotionnel et relationnel plutôt que les connaissances scolaires. Sa pédagogie expérientielle et immersive est issue de la collaboration entre Piki & Co, le CNRS et l'Université de Strasbourg.",
	  source: 'src/pages/lejeu-geo.astro' },
	{ q: "Les écrans, les jeux vidéo et les enfants : quelles recommandations ?",
	  a: "Pas d'écrans avant 3 ans. À partir de 3 ans, limiter à 1h maximum par jour. Choisir des contenus adaptés à la maturité cognitive et émotionnelle de l'enfant. Le jeu vidéo offre une expérience sensorielle et émotionnelle complète qui en fait un média puissant d'apprentissage, à condition d'une utilisation saine.",
	  source: 'src/pages/approche.astro' },
	{ q: "Comment Ki-tämi protège-t-il les données des enfants ?",
	  a: "Piki & Co applique des normes strictes de conformité au RGPD. Aucune donnée personnelle permettant d'identifier directement un enfant n'est collectée. Les informations recueillies via la plateforme sont intégralement anonymisées, sécurisées et exclusivement utilisées dans le cadre d'études statistiques pour l'amélioration des outils pédagogiques.",
	  source: 'src/pages/approche-geo.astro' },
	{ q: "Comment les écoles et professionnels peuvent-ils collaborer avec Piki & Co ?",
	  a: "Les écoles, collectivités et professionnels de l'enfance peuvent déployer des kits pédagogiques Ki-tämi, participer aux programmes d'observation ou organiser des formations dédiées. Piki & Co propose un accompagnement sur mesure pour intégrer les CPS au cœur des projets éducatifs territoriaux.",
	  source: 'src/pages/approche-geo.astro' },
	{ q: "Où peut-on acheter le jeu Ki-tämi ?",
	  a: "Le jeu Ki-tämi fera bientôt l'objet d'une campagne de crowdfunding sur la plateforme MyMoojo.",
	  source: 'src/pages/lejeu-geo.astro' },
];

/* ------------------------------------------------------------------ Médias */

// index.astro, `videoList` (MP4 auto-hébergés dans public/videos/) :
export const videos = [
	{ label: 'Ki-tämi en action', src: '/videos/kitami-demo-1.mp4', poster: posterDemo, width: 608, height: 1080, orientation: 'portrait' as const },
	{ label: "Prix de l'Innovation 2026", src: '/videos/PrixLaurenceSchmoll.mp4', poster: posterPrix, width: 1280, height: 720, orientation: 'paysage' as const },
];
// Durée, date de mise en ligne et transcription des vidéos : inconnues (TODO mainteneur, nécessaires au VideoObject).

export const art = {
	hero: imgHero,          // Ki-tämi, Doudou et Tom sous un ciel étoilé, 1600×1040
	doudou: imgDoudou,      // détouré
	robot: imgRobot,        // « Unité Diag », détouré
	fleur: imgFleur,        // fond orange circulaire
	sketches: { kitami: imgKitamiSketch, tomLaugh: imgTomLaughSketch, tomAmazed: imgTomAmazedSketch }, // traits blancs, fond transparent
} as const;

/* ------------------------------------------------------------------ Équipe */

// piki-and-co.astro, `team` (« Biumiz » corrigé en « Ki-tämi » pour Charlotte : ancien nom du jeu).
export const team = [
	{ name: 'Amandine Piguel', role: 'Présidente (CEO) & Fondatrice', text: "Définit et pilote la stratégie de développement de l'entreprise.", photo: photoAmandine },
	{ name: 'Laurence Schmoll', role: 'Chercheuse & Fondatrice', text: "Spécialiste en didactique des langues et conception de jeux sérieux, elle définit la stratégie d'innovation en sciences humaines.", photo: photoLaurence },
	{ name: 'Alexandre Richard', role: 'Directeur technique (CTO)', text: 'Ingénieur en développement logiciel expérimenté, il définit et pilote la stratégie technique et technologique.', photo: photoAlex },
	{ name: 'Olivier Luet', role: 'Directeur marketing (CMO) B2B', text: 'Responsable du développement commercial secteur B2B & éducatif', photo: photoOlivier },
	{ name: 'Iris Caulliez aka Gramophone', role: 'Lead Game & Narrative Designer', text: "Responsable de la conception du jeu, définit les contraintes ludiques et conçoit les expériences interactives et les histoires qui le composent.", photo: photoIris },
	{ name: 'Elodie Magnier', role: 'Orthopédagogue & Neuropédagogue', text: "Responsable de l'adéquation du jeu aux besoins des enfants, autrice de la progression en didactique des CPS.", photo: photoElodie },
	{ name: 'Kubra Dag', role: 'Ingénieure pédagogique', text: "Conçoit l'accompagnement pédagogique de l'adulte et les jeux de société", photo: photoKubra },
	{ name: 'Charlotte Gahmia', role: 'Graphiste/Illustratrice', text: "Créatrice de l'univers visuel de Ki-tämi et des personnages", photo: photoCharlotte },
	{ name: 'Wren Davies', role: 'Graphiste/Illustratrice', text: 'Au côté de Charlotte, dessine les décors et les objets du jeu', photo: photoWren },
	{ name: 'Mégane Cuvelier', role: 'Graphiste/Illustratrice', text: 'Au côté de Charlotte, dessine les personnages du jeu', photo: photoMegane },
	{ name: 'Qais Beguellel', role: 'VFX Artist/Animateur', text: "Produit les effets spéciaux visuels et les animations nécessaires à l'expérience ludique imaginée par Iris.", photo: photoQais },
	{ name: 'Enzo Berti', role: 'Game Developer / Intégrateur', text: "Agence tous les éléments à l'écran et implémente leur interactivité pour donner vie à l'expérience ludique imaginée par Iris.", photo: photoEnzo },
];

/* ------------------------------------------------------------------ Inconnues (ne jamais combler) */

// Ce que le site ne dit pas et qu'une proposition ne doit pas inventer : à afficher en <Todo>.
export const unknowns = {
	raised: 'Montant levé, date du tour, investisseurs (le mainteneur confirme une levée, sans chiffres).',
	investorContact: 'Adresse ou lien de contact investisseurs.',
	schoolContact: 'Adresse ou lien de contact écoles / collectivités.',
	campaign: 'Date de lancement, objectif et contreparties de la campagne MyMoojo (pré-lancement).',
	price: 'Prix public du jeu.',
	testimonials: 'Témoignages de parents ou enseignants (aucun sur le site).',
	thirdVideo: 'Troisième vidéo (carte « à venir » du prototype).',
	videoMeta: 'Durée, date de mise en ligne et transcription des vidéos.',
	pressQuotes: 'Retombées presse (aucune sur le site).',
} as const;
