/**
 * Piki & Co's social accounts: the single list behind the footer icons (src/components/SocialLinks.astro,
 * on every page) and the organisation's "sameAs" in the structured data (src/lib/structured-data.ts).
 * URLs and icons as previously hard-coded in the KitamiLayout.astro footer.
 */
import type { ImageMetadata } from 'astro';
import linkedin from '@assets/Social-Linkedin_White.webp';
import tiktok from '@assets/Social-TikTok_White.webp';
import instagram from '@assets/Social-Insta_White.webp';
import facebook from '@assets/Social-Facebook_White.webp';
import youtube from '@assets/Social-Youtube_White.webp';

export interface Social {
	name: string;
	href: string;
	/** White icon, for dark backgrounds. */
	icon: ImageMetadata;
}

export const socials: Social[] = [
	{ name: 'LinkedIn', href: 'https://www.linkedin.com/company/piki-and-co', icon: linkedin },
	{ name: 'TikTok', href: 'https://www.tiktok.com/@piki.and.co', icon: tiktok },
	{ name: 'Instagram', href: 'https://www.instagram.com/piki.and.co/', icon: instagram },
	{ name: 'Facebook', href: 'https://www.facebook.com/61588273838732', icon: facebook },
	{ name: 'YouTube', href: 'https://www.youtube.com/@PikiAndCo', icon: youtube },
];
