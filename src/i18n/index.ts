/**
 * Languages and routes.
 *
 * Serbian (Latin script) is the main language and lives at the root.
 * English mirrors every page under /en/.
 */
export const langs = ['sr', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'sr';

export const langMeta: Record<Lang, { label: string; name: string; htmlLang: string; ogLocale: string }> = {
  sr: { label: 'SR', name: 'Srpski', htmlLang: 'sr-Latn', ogLocale: 'sr_RS' },
  en: { label: 'EN', name: 'English', htmlLang: 'en', ogLocale: 'en_US' },
};

export const routes = {
  home: { sr: '/', en: '/en/' },
  work: { sr: '/radovi', en: '/en/work' },
  contact: { sr: '/kontakt', en: '/en/contact' },
  privacy: { sr: '/privatnost', en: '/en/privacy' },
  belgrade: { sr: '/izrada-sajtova-beograd', en: '/en/web-design-belgrade' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** The language of a URL: anything under /en is English, everything else Serbian. */
export const langFromUrl = (url: URL): Lang => (/^\/en(\/|$)/.test(url.pathname) ? 'en' : 'sr');

export const href = (lang: Lang, key: RouteKey) => routes[key][lang];
export const workHref = (lang: Lang, slug: string) => `${routes.work[lang]}/${slug}`;
/** A section of the home page, e.g. sectionHref('sr', 'work') → '/#work'. */
export const sectionHref = (lang: Lang, id: string) => `${routes.home[lang]}#${id}`;

const trim = (p: string) => p.replace(/\/index\.html$|\.html$/, '').replace(/\/+$/, '') || '/';

/** The same page in another language (falls back to that language's home page). */
export function switchPath(pathname: string, to: Lang): string {
  const path = trim(pathname);
  for (const key of Object.keys(routes) as RouteKey[]) {
    for (const lang of langs) {
      const base = trim(routes[key][lang]);
      if (path === base) return routes[key][to];
      if (key === 'work' && path.startsWith(`${base}/`)) return routes.work[to] + path.slice(base.length);
    }
  }
  return routes.home[to];
}
