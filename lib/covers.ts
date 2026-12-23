/* Stories with a painted cover (storybook watercolors by David Zatara).
   To add one: save a 480x320 .jpg named after the story's slug in
   lib/static-assets/static/covers/, then add the slug here. */
export const COVER_ART = ["noahs-ark", "david-and-goliath", "jonah", "the-birth-of-jesus", "the-prodigal-son", "the-resurrection"];

/** Address of a story's painted cover, or null when it has none. */
export function coverArt(slug: string): string | null {
  return COVER_ART.includes(slug) ? `/static/covers/${slug}.jpg` : null;
}

/** Morning header and evening footer paintings, used from site.css. */
export const SCENE_FILES = ["scene-morning.webp", "scene-morning-phone.webp", "scene-evening.webp", "scene-evening-phone.webp"];
