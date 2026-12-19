/**
 * The media the home page shows, named once: the sections render these files, and the sitemap
 * lists the same ones as the home page's images and video, so the two cannot drift apart.
 * Every file is real app UI recorded with scripted sample data (see MEDIA.md). The ambient
 * lifestyle and role loops are deliberately left out: they show fictional people, which must
 * never be offered to image search as the product or its customers.
 *
 * Plain data, no imports.
 */

/** The 90-second narrated tour in the hero (`TourPlayer`), narrated in English. */
export const TOUR_VIDEO = {
  src: '/media/demos/tour.mp4',
  poster: '/media/demos/tour.webp',
} as const;

/** The demo clips on the two cards of `ModesSection`. */
export const MODE_VIDEOS = {
  mock: { src: '/media/demos/mock.mp4', poster: '/media/demos/mock.webp' },
  live: { src: '/media/demos/live.mp4', poster: '/media/demos/live.webp' },
} as const;

/** The live app over a call, in `LivePanel`. */
export const LIVE_CALL_IMAGE = '/media/demos/live-call.webp';

/** The home page's images, for the image sitemap. */
export const HOME_IMAGES: readonly string[] = [
  TOUR_VIDEO.poster,
  MODE_VIDEOS.mock.poster,
  MODE_VIDEOS.live.poster,
  LIVE_CALL_IMAGE,
];
