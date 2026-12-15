import type { Lang } from '../i18n';

/**
 * The kinds of site the studio builds, with a typical timeline.
 * No prices: visitors state their own budget in the website picker.
 */
export const siteTypes = [
  { id: 'landing', weeks: 1 },
  { id: 'company', weeks: 2 },
  { id: 'premium', weeks: 4 },
  { id: 'shop', weeks: 4 },
] as const;

type TypeId = (typeof siteTypes)[number]['id'];

const text: Record<Lang, Record<TypeId, { name: string; note: string }>> = {
  sr: {
    landing: { name: 'Landing stranica', note: 'Jedna stranica za jednu ponudu ili kampanju.' },
    company: { name: 'Sajt za firmu', note: 'Početna, usluge, o nama, kontakt i ostalo.' },
    premium: { name: 'Premium sajt', note: 'Animacije, 3D i pokret pri skrolu, vrhunska izrada.' },
    shop: { name: 'Online prodavnica', note: 'Katalog, korpa, plaćanje i porudžbine.' },
  },
  en: {
    landing: { name: 'Landing page', note: 'One page for one offer or campaign.' },
    company: { name: 'Business website', note: 'Home, services, about, contact and more.' },
    premium: { name: 'Premium website', note: 'Animation, 3D and scroll motion, top-tier build.' },
    shop: { name: 'Online store', note: 'Catalogue, cart, payments and orders.' },
  },
};

export const getSiteTypeText = (lang: Lang) => text[lang];
