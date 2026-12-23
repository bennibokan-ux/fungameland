import type { Lang } from './i18n';
import { tagText } from './i18n';

// Loads every game's info file: src/data/games/<slug>.json
export interface GameText {
  title: string; description: string; about: string; howToPlay: string[]; goal: string;
  controls: { key: string; action: string }[];
}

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
  i18n?: Partial<Record<'ru' | 'he', GameText>>; // translated texts (same fields as the English ones)
  popularity?: number;   // optional: higher = shown earlier on the home page (we do not track visitors, so set by hand)
}

const files = import.meta.glob('../data/games/*.json', { eager: true }) as Record<string, { default: Omit<Game, 'slug'> }>;

export const games: Game[] = Object.entries(files)
  .map(([path, mod]) => ({ slug: path.split('/').pop()!.replace('.json', ''), ...mod.default }))
  .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0) || b.date.localeCompare(a.date));

/** The game with its texts in the given language (English fields are the fallback). */
export function loc(g: Game, lang: Lang): Game {
  if (lang === 'en') return g;
  const t = g.i18n?.[lang];
  const tags = g.tags.map((x) => tagText[x]?.[lang] ?? x);
  return t ? { ...g, ...t, tags } : { ...g, tags };
}
