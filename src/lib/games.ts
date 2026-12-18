// Loads every game's info file: src/data/games/<slug>.json
export interface Game {
  slug: string;
  title: string;
  description: string;   // short text for cards + meta description
  about: string;         // longer description
  howToPlay: string[];   // steps
  goal: string;
  controls: { key: string; action: string }[];
  tags: string[];
  categories: string[];  // slugs from src/lib/categories.ts, e.g. ["arcade", "space"]
  date: string;          // YYYY-MM-DD
  aspect?: string;       // e.g. "4 / 3" (iframe aspect ratio)
  youtubeId?: string;    // optional: YouTube video ID (11 chars) of Benny playing; shown on the game page
  popularity?: number;   // optional: higher = shown earlier on the home page (we do not track visitors, so set by hand)
}

const files = import.meta.glob('../data/games/*.json', { eager: true }) as Record<string, { default: Omit<Game, 'slug'> }>;

export const games: Game[] = Object.entries(files)
  .map(([path, mod]) => ({ slug: path.split('/').pop()!.replace('.json', ''), ...mod.default }))
  .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0) || b.date.localeCompare(a.date));
