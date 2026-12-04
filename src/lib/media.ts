import { getImage } from 'astro:assets';
import { videos } from '@/data/facts';

/** Optimised poster URL for facts.videos[i], for data-video-poster (loaded only when the dialog opens). */
export async function posterUrl(i: number) {
	return (await getImage({ src: videos[i].poster, format: 'webp', width: 1280 })).src;
}

