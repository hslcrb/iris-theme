export const places = [
    { title: "Amalfi", country: "Italy", line: "A coast suspended between sea and sky.", photo: "photo-1662038599488-e9f34126a541", artist: "Michael Martinelli", source: "https://unsplash.com/photos/amalfi-coast-on-the-water-ZzC2lAVatZE", fallback: "/images/water.webp" },
    { title: "Hydra", country: "Greece", line: "A quiet passage through the Aegean.", photo: "photo-1726687848565-a402f48196ce", artist: "Denisa", source: "https://unsplash.com/photos/a-sailboat-in-the-water-near-a-rocky-shore-1d44vsIObh8", fallback: "/images/water.webp" },
    { title: "Cassis", country: "France", line: "Limestone cliffs above turquoise water.", photo: "photo-1755178113254-f869f2f13d2a", artist: "Antoine LE", source: "https://unsplash.com/photos/rocky-shoreline-with-blue-ocean-and-green-hills-yx_TsMFn-rQ", fallback: "/images/water.webp" },
    { title: "Porto", country: "Portugal", line: "Amber light along the Douro.", photo: "photo-1683041133704-1de1c55d050c", artist: "Sergei Gussev", source: "https://unsplash.com/photos/a-large-body-of-water-next-to-a-city-Ugf4r01cDPQ", fallback: "/images/architecture.webp" },
    { title: "Kotor", country: "Montenegro", line: "Mountains gathered around a silent bay.", photo: "photo-1767426685340-c8331cd469e7", artist: "Eline Vanstraelen", source: "https://unsplash.com/photos/calm-bay-surrounded-by-rugged-mountains-and-a-small-town-G5d4U1k8Obo", fallback: "/images/water.webp" },
] as const;

export type Place = (typeof places)[number];

export function photoBackground(place: Place, large = false) {
    return 'url("https://images.unsplash.com/' + place.photo + '?auto=format&fit=crop&w=' + (large ? 1200 : 480) + '&q=82"), url("' + place.fallback + '")';
}

export const cardTitles = ["Next Stop", "Across the Sea", "A Place in Time", "The Quiet Coast", "Along the Way", "Far from Home"] as const;
