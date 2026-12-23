import { games } from './games';
import { catText, type Lang } from './i18n';

export interface Category { slug: string; name: string; emoji: string; blurb: string; }

// Add a category slug to a game's "categories" array and its page appears automatically.
export const categories: Category[] = [
  { slug: 'arcade',     name: 'Arcade',      emoji: '🕹️', blurb: 'Classic arcade games: simple rules, fast action and high scores to beat.' },
  { slug: 'action',     name: 'Action',      emoji: '💥', blurb: 'Fast, exciting action games that test your speed and nerves.' },
  { slug: 'adventure',  name: 'Adventure',   emoji: '🗺️', blurb: 'Explore worlds, find treasures and go on adventures.' },
  { slug: 'platformer', name: 'Platformers', emoji: '🏃', blurb: 'Jump, climb and run across platforms in classic platform games.' },
  { slug: 'puzzle',     name: 'Puzzle',      emoji: '🧩', blurb: 'Brain-teasing puzzle games: think, match and solve.' },
  { slug: 'racing',     name: 'Racing',      emoji: '🏎️', blurb: 'Race cars and bikes, beat the clock and take the lead.' },
  { slug: 'shooter',    name: 'Shooters',    emoji: '🎯', blurb: 'Aim and shoot in fun, kid-friendly arcade shooters.' },
  { slug: 'sports',     name: 'Sports',      emoji: '⚽', blurb: 'Football, basketball and more sports games you can play right now.' },
  { slug: 'space',      name: 'Space',       emoji: '🚀', blurb: 'Fly through space, dodge asteroids and collect stars.' },
  { slug: 'runner',     name: 'Runners',     emoji: '👟', blurb: 'Endless runners: dodge, jump and see how far you can go.' },
  { slug: 'skill',      name: 'Skill & Reflex', emoji: '⚡', blurb: 'Quick reflexes and sharp focus: how long can you last?' },
  { slug: 'strategy',   name: 'Strategy',    emoji: '♟️', blurb: 'Plan ahead, build and outsmart the game.' },
  { slug: 'animals',    name: 'Animals',     emoji: '🐾', blurb: 'Cute animal games for everyone.' },
  { slug: 'kids',       name: 'Kids',        emoji: '🧸', blurb: 'Easy, friendly games that are great for younger players.' },
];

export const gamesIn = (slug: string) => games.filter((g) => g.categories.includes(slug));
export const catBySlug = (slug: string) => categories.find((c) => c.slug === slug);

/** Category with its name and blurb in the given language. */
export const locCat = (c: Category, lang: Lang): Category =>
  lang === 'en' ? c : { ...c, ...(catText[c.slug]?.[lang] ?? {}) };
