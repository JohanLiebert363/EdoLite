import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { langMeta, langs, routes, switchPath, workHref, type RouteKey } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const pages: RouteKey[] = ['home', 'belgrade', 'contact', 'privacy'];
  const paths = langs.flatMap((lang) => [
    ...pages.map((key) => routes[key][lang]),
    ...projects.map((p) => workHref(lang, p.slug)),
  ]);
  const url = (p: string) => new URL(p, site).toString();
  const entries = paths
    .map((p) => {
      const alternates = langs
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${langMeta[l].htmlLang}" href="${url(switchPath(p, l))}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${url(p)}</loc>\n${alternates}\n    <changefreq>monthly</changefreq>\n  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
