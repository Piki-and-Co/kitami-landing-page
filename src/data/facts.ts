/**
 * Faits Ki-tämi utilisés par la page d'accueil (src/components/landing/) et la grille des partenaires.
 *
 * Valeurs reprises mot pour mot du site existant (branche new-landing-page, commit 3adf247), fichier d'origine
 * en commentaire, ou fournies par le mainteneur (date en commentaire). Rien ici n'est inventé.
 *
 * Écarts assumés par rapport au mot pour mot (à valider) :
 *   « pédagogique expérientielle » → « pédagogie »
 *
 * Nettoyé le 2026-12-03 (fin des propositions) : seuls restent les champs lus par le site.
 */
import type { ImageMetadata } from 'astro';

import logoKitami from '@assets/LogoKitamiLight.webp';
import imgHero from '@assets/LandingPage.webp';
import imgJeuVideo from '@assets/KitamiJeuVideo.webp';
import imgJeuPlateau from '@assets/KitamiJeuPlateau.webp';
import imgLivret from '@assets/KitamiLivretParents.webp';
import imgAppli from '@assets/KitamiAppliComp.webp';
import imgDoudou from '@assets/Doudou_NewDA-HD_Droite.webp';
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
import logoYago from '@assets/LogoYago.png';
import logoTangoScan from '@assets/LogoTangoScan-2026.webp';

/* ------------------------------------------------------------------ Identité */

export const brand = {
	logo: logoKitami, // fixe : ne pas recadrer, recolorer ni déformer
	// index.astro, hero :
	tagline: "Le 1er jeu narratif multi-support qui renforce les compétences psychosociales de vos enfants, en les éveillant à l'anglais",
	// piki-and-co.astro, hero :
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
	// Site à une page (2026-12-03) : liens « en savoir plus » vers les thèmes de /faq/.
	faq: '/faq/',
	cps: '/faq/#cps',
	approche: '/faq/#recherche',
	studio: '/piki-and-co/',
	blog: '/blog/',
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
// `surface` = couleur de la tuile (src/components/Partners.astro), revue le 2026-12-03 :
//   'light' tuile blanche : logos foncés (CNRS, Biovalley, Yago) et fichiers à fond blanc (Unistra, Conectus, SEMIA)
//   'dark'  tuile sombre : logos clairs sur fond transparent (France 2030, DeepTech, French Tech Est, Eurométropole)
//   'own'   fichier à fond coloré, en pastille sur tuile sombre : Tango & Scan (bleu), Accro (noir)
// Ordre affiché : la première ligne en tuiles blanches, la seconde en tuiles sombres (mainteneur, 2026-12-03).
export const partners: Array<{ name: string; logo: ImageMetadata; kind: 'recherche' | 'financement' | 'écosystème' | 'concours'; surface: 'dark' | 'light' | 'own' }> = [
	{ name: 'Centre National de la Recherche Scientifique (CNRS)', logo: logoCnrs, kind: 'recherche', surface: 'light' },
	{ name: 'Université de Strasbourg', logo: logoUnistra, kind: 'recherche', surface: 'light' },
	{ name: "SATT Conectus d'Alsace", logo: logoConectus, kind: 'recherche', surface: 'light' },
	{ name: 'SEMIA Quest for Change', logo: logoSemia, kind: 'écosystème', surface: 'light' },
	// Tuile claire, comme sur la page studio (logo gris-vert, peu lisible sur fond sombre).
	{ name: 'Biovalley France', logo: logoBiovalley, kind: 'écosystème', surface: 'light' },
	// Concours qui récompense des entrepreneurs, Piki & Co 2e place (mainteneur, 2026-12-03) ; yago-talents-entrepreneurs.com
	{ name: "Concours Yago Talents d'entrepreneurs, 2e place", logo: logoYago, kind: 'concours', surface: 'light' },
	{ name: 'Financé par le programme France 2030', logo: logoFrance2030, kind: 'financement', surface: 'dark' },
	{ name: 'Label Les DeepTech française', logo: logoDeeptech, kind: 'financement', surface: 'dark' },
	{ name: 'La French Tech Est', logo: logoFrenchTech, kind: 'écosystème', surface: 'dark' },
	{ name: 'Eurométropole de Strasbourg', logo: logoEms, kind: 'écosystème', surface: 'dark' },
	{ name: 'Association Accro', logo: logoAccro, kind: 'écosystème', surface: 'own' },
	{ name: 'Concours Tango & Scan, lauréats 2026', logo: logoTangoScan, kind: 'concours', surface: 'own' },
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
	{ key: 'plateau', title: 'Douze jeux de plateau', image: imgJeuPlateau,
	  text: "En reprenant les notions exposées dans le chapitre du jeu vidéo, le jeu de société prolonge l'expérience dans le réel et crée des moments de partage pour soutenir la cohésion de la classe." },
] as const;

// lejeu-geo.astro (faits de format) :
export const gameFacts = {
	chaptersPerArc: 12,
	chaptersPerArcEN: 6,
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

// cps.astro, bandeau d'impact + sources :
export const cpsImpact = {
	text: "Lorsqu'elles sont bien développées, ces compétences réduisent les violences, préviennent l'anxiété, améliorent le climat scolaire et favorisent la réussite.",
	sources: [
		{ label: 'Santé publique France, 2022 (mis à jour 2026)', href: 'https://www.santepubliquefrance.fr/sante-mentale/depression-et-anxiete/rapportsynthese/les-competences-psychosociales-etat-des-connaissances-scientifiques-et-theoriques' },
		{ label: 'Heckman, J. & Kautz, T., 2012', href: 'https://tkautz.github.io/documents/Heckman_Kautz_2012_Hard%20Evidence.pdf' },
	] as Citation[],
	nationalCause: "Leur renforcement auprès des enfants fait l'objet d'actions prioritaires dans le cadre de la Grande Cause Nationale 2025-2026, la Santé Mentale.",
} as const;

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
} as const;

/* ------------------------------------------------------------------ Témoignages */

// Fournis par le mainteneur le 2026-12-04, reproduits mot pour mot (ponctuation et oralité comprises).
export const testimonials = [
	{ name: 'Camille', role: 'maman',
	  quote: "Ce que j'aime dans Ki-tämi c'est que c'est un jeu qui va permettre de développer les compétences psychosociales de mon enfant et c'est ce que je recherche en premier lieu dans un jeu pour ma petite fille. Pour moi, ça a un vrai sens qu'un jeu puisse développer des compétences qui vont servir à ma fille lorsqu'elle va grandir. Parce que je veux que ma fille elle soit heureuse dans la vie ; et je pense que l'acquisition des compétences psychosociales est indispensable pour être heureux dans la vie." },
	{ name: 'Mégane', role: 'tante',
	  quote: 'J\'ai pu faire tester le jeu à ma nièce de 5 ans, elle est allée jusqu\'au bout, elle a beaucoup aimé. Elle me répète "J\'aime beaucoup ce jeu, il est super trop génial !" Elle lui met un bon 5 étoiles et a trouvé ça même trop court.' },
] as const;

/* ------------------------------------------------------------------ Équipe */

// piki-and-co.astro, `team` (« Biumiz » corrigé en « Ki-tämi » pour Charlotte : ancien nom du jeu).
export const team = [
	{ name: 'Amandine Piguel', role: 'Présidente (CEO) & Fondatrice', text: "Définit et pilote la stratégie de développement de l'entreprise.", photo: photoAmandine },
	{ name: 'Laurence Schmoll', role: 'Chercheuse (CSO)     & Fondatrice', text: "Spécialiste en didactique des langues et conception de jeux sérieux, elle définit la stratégie d'innovation en sciences humaines.", photo: photoLaurence },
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

// Ce que le site ne dit pas et qu'il ne faut pas inventer : à demander au mainteneur si une section en a besoin.
export const unknowns = {
	raised: 'Montant levé, date du tour, investisseurs (le mainteneur confirme une levée, sans chiffres).',
	investorContact: 'Adresse ou lien de contact investisseurs.',
	schoolContact: 'Adresse ou lien de contact écoles / collectivités.',
	campaign: 'Date de lancement, objectif et contreparties de la campagne MyMoojo (pré-lancement).',
	price: 'Prix public du jeu.',
	thirdVideo: 'Troisième vidéo (carte « à venir » du prototype).',
	videoMeta: 'Durée, date de mise en ligne et transcription des vidéos.',
	pressQuotes: 'Retombées presse (aucune sur le site).',
} as const;
