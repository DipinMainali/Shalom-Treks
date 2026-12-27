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
  // Verified HTTP 200 Himalayan trekking, expedition & Kathmandu photography
  nepalPrayerFlags: "1544735716-392fe2489ffa",
  mountainRidgeHike: "1519904981063-b0cf448d479e",
  snowPeaksDramatic: "1464822759023-fed622ff2c3b",
  hikersTrail: "1551632811-561732d1e306",
  snowRidge: "1486870591958-9b9d0d1dda99",
  alpineValleyTrekker: "1501555088652-021faa106b9b",
  annapurnaPeaks: "1533130061792-64b345e4a833",
  himalayaSnowPeak: "1585409677983-0f6c41ca9c3b",
  expeditionCampTent: "1504280390367-361c6d9f38f4",
  kathmanduStupa: "1605640840605-14ac1855827b",
  summitHiker: "1526772662000-3f88f10405ff",
  blueSkyPeak: "1454496522488-7a8e488e8606",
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

const tripGalleryBySlug: Record<string, PhotoKey[]> = {
  "everest-base-camp": [
    "everestFlags",
    "himalayaSnowPeak",
    "nepalPrayerFlags",
    "hikersTrail",
  ],
  "annapurna-circuit": [
    "annapurnaFlags",
    "annapurnaPeaks",
    "alpineValleyTrekker",
    "expeditionCampTent",
  ],
  "langtang-valley": [
    "cairnFlags",
    "mountainRidgeHike",
    "snowPeaksDramatic",
    "summitHiker",
  ],
  "poon-hill-sunrise": [
    "alpineLake",
    "blueSkyPeak",
    "snowRidge",
    "hikersTrail",
  ],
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

export function tripGalleryImages(
  slug: string,
  featuredImage?: string | null,
): string[] {
  const keys = tripGalleryBySlug[slug] ?? [
    "khumjungTrail",
    "snowPeaksDramatic",
    "hikersTrail",
    "expeditionCampTent",
  ];
  const resolved = keys.map((key, idx) =>
    idx === 0 && isTrustedRemote(featuredImage)
      ? featuredImage
      : photoUrl(key, idx === 0 ? 1400 : 1000),
  );
  return resolved;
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
