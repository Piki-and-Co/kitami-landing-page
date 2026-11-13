import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { brand, videos } from './facts';

/** Optimised poster URL for facts.videos[i], for data-video-poster (loaded only when the dialog opens). */
export async function posterUrl(i: number) {
	return (await getImage({ src: videos[i].poster, format: 'webp', width: 1280 })).src;
}

/** Absolute URL of an optimised image (JSON-LD, Open Graph). */
export async function absoluteImageUrl(src: ImageMetadata, width = 1200, format: 'jpeg' | 'webp' | 'png' = 'jpeg') {
	const img = await getImage({ src, width, format });
	return new URL(img.src, brand.siteUrl).href;
}
