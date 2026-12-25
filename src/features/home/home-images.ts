/**
 * Remote photography used by the homepage.
 *
 * Every id below was fetched and confirmed to resolve on images.unsplash.com.
 * They are stand-in editorial photos until Shalom Treks supplies its own
 * licensed photography (OPEN DECISION: final photo library and captions).
 */
const photoIds = {
  everestFlags: "1574007768454-75b5d20f6454",
  annapurnaFlags: "1751931628616-a359606b318c",
  cairnFlags: "1767676357790-2f74c4392da6",
  khumjungTrail: "1777445364843-e9be30324685",
  alpineLake: "1506905925346-21bda4d32df4",
} as const;

export type PhotoKey = keyof typeof photoIds;

export function photoUrl(key: PhotoKey, width = 1400): string {
  return `https://images.unsplash.com/photo-${photoIds[key]}?auto=format&fit=crop&w=${width}&q=75`;
}

const tripPhotoBySlug: Record<string, PhotoKey> = {
  "annapurna-circuit": "annapurnaFlags",
  "everest-base-camp": "everestFlags",
  "langtang-valley": "cairnFlags",
  "poon-hill-sunrise": "alpineLake",
};

const destinationPhotoBySlug: Record<string, PhotoKey> = {
  annapurna: "annapurnaFlags",
  everest: "everestFlags",
  langtang: "cairnFlags",
};

const fallbackRotation: PhotoKey[] = [
  "khumjungTrail",
  "alpineLake",
  "everestFlags",
  "cairnFlags",
];

function isTrustedRemote(url: string | null | undefined): url is string {
  return !!url && url.startsWith("https://images.unsplash.com/");
}

export function tripImage(
  slug: string,
  featuredImage?: string | null,
  width = 1000,
): string {
  if (isTrustedRemote(featuredImage)) return featuredImage;
  const key =
    tripPhotoBySlug[slug] ??
    fallbackRotation[slug.length % fallbackRotation.length];
  return photoUrl(key, width);
}

export function destinationImage(
  slug: string,
  heroImage?: string | null,
  width = 1000,
): string {
  if (isTrustedRemote(heroImage)) return heroImage;
  const key =
    destinationPhotoBySlug[slug] ??
    fallbackRotation[slug.length % fallbackRotation.length];
  return photoUrl(key, width);
}
