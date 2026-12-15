import type { Lang } from '../i18n';

/**
 * The price calculator's model. One place to change prices.
 *
 * PLACEHOLDER: every number here is a starting point. Set them to your real
 * rates before launch; the calculator, the FAQ and the contact prefill all
 * read from this file.
 *
 * Estimate = (base + extra pages + extras) × (1 + 0.2 per extra language) × express
 * shown as a range of −10% … +15%, rounded to 50 €.
 */
export const pricing = {
  currency: 'EUR',
  /** Each extra language adds this share of the subtotal. */
  languageRate: 0.2,
  languageWeeks: 0.5,
  /** Express delivery: price multiplier and time multiplier. */
  express: { price: 1.25, time: 0.7 },
  rangeLow: 0.9,
  rangeHigh: 1.15,
  /** Thresholds that map an estimate onto the contact form's budget choices (siteText.budgets). */
  budgetThresholds: [500, 1000, 2000],

  /**
   * Launch pricing: while the studio builds its portfolio, prices are lower in
   * exchange for an honest review and permission to show the work. When you
   * raise prices, set `active: false` and update the numbers below.
   */
  launch: { active: true },

  types: [
    { id: 'landing', base: 190, pages: 1, maxPages: 3, pagePrice: 40, weeks: 1, wizardType: 2 },
    { id: 'company', base: 390, pages: 5, maxPages: 20, pagePrice: 35, weeks: 2, wizardType: 0 },
    { id: 'premium', base: 890, pages: 5, maxPages: 20, pagePrice: 60, weeks: 4, wizardType: 0 },
    { id: 'shop', base: 790, pages: 6, maxPages: 20, pagePrice: 35, weeks: 4, wizardType: 0 },
  ],

  extras: [
    { id: 'cms', price: 150, weeks: 0.5 },
    { id: 'copy', price: 0, perPage: 15, weeks: 0.5 },
    { id: 'seo', price: 100, weeks: 0.5 },
    { id: 'brand', price: 150, weeks: 1 },
    { id: 'booking', price: 80, weeks: 0.5 },
    { id: 'redesign', price: 60, weeks: 0.5 },
  ],

  care: [
    { id: 'none', monthly: 0 },
    { id: 'basic', monthly: 15 },
    { id: 'growth', monthly: 35 },
  ],
} as const;

type TypeId = (typeof pricing.types)[number]['id'];
type ExtraId = (typeof pricing.extras)[number]['id'];
type CareId = (typeof pricing.care)[number]['id'];

interface PricingText {
  types: Record<TypeId, { name: string; note: string }>;
  extras: Record<ExtraId, { name: string; note: string }>;
  care: Record<CareId, { name: string; note: string }>;
}

const text: Record<Lang, PricingText> = {
  sr: {
    types: {
      landing: { name: 'Landing stranica', note: 'Jedna stranica za jednu ponudu ili kampanju.' },
      company: { name: 'Sajt za firmu', note: 'Početna, usluge, o nama, kontakt i ostalo.' },
      premium: { name: 'Premium sajt', note: 'Animacije, 3D i pokret pri skrolu, vrhunska izrada.' },
      shop: { name: 'Online prodavnica', note: 'Katalog, korpa, plaćanje i porudžbine.' },
    },
    extras: {
      cms: { name: 'Sami menjate sadržaj', note: 'Jednostavan panel za tekst, slike i vesti.' },
      copy: { name: 'Pišemo tekstove', note: 'Tekstovi za svaku stranicu, napisani da prodaju.' },
      seo: { name: 'Lokalni SEO', note: 'Google profil, ključne reči i strukturisani podaci.' },
      brand: { name: 'Logo i vizuelni identitet', note: 'Znak, boje i tipografija.' },
      booking: { name: 'Zakazivanje i integracije', note: 'Termini, Viber/WhatsApp, newsletter, CRM.' },
      redesign: { name: 'Prelazak sa starog sajta', note: 'Preusmerenja, da ne izgubite pozicije na Google-u.' },
    },
    care: {
      none: { name: 'Bez održavanja', note: 'Sajt predajemo vama.' },
      basic: { name: 'Osnovno', note: 'Ažuriranja, rezervne kopije, nadzor rada.' },
      growth: { name: 'Rast', note: 'Plus sitne izmene i mesečni izveštaj.' },
    },
  },
  en: {
    types: {
      landing: { name: 'Landing page', note: 'One page for one offer or campaign.' },
      company: { name: 'Business website', note: 'Home, services, about, contact and more.' },
      premium: { name: 'Premium website', note: 'Animation, 3D and scroll motion, top-tier build.' },
      shop: { name: 'Online store', note: 'Catalogue, cart, payments and orders.' },
    },
    extras: {
      cms: { name: 'Edit content yourself', note: 'A simple panel for text, images and news.' },
      copy: { name: 'We write the copy', note: 'Words for every page, written to sell.' },
      seo: { name: 'Local SEO', note: 'Google profile, keywords and structured data.' },
      brand: { name: 'Logo and visual identity', note: 'Mark, colours and typography.' },
      booking: { name: 'Booking and integrations', note: 'Appointments, Viber/WhatsApp, newsletter, CRM.' },
      redesign: { name: 'Moving from an old site', note: 'Redirects, so you keep your Google rankings.' },
    },
    care: {
      none: { name: 'No care plan', note: 'We hand the site over to you.' },
      basic: { name: 'Basic', note: 'Updates, backups, uptime monitoring.' },
      growth: { name: 'Growth', note: 'Plus small changes and a monthly report.' },
    },
  },
};

export const getPricingText = (lang: Lang) => text[lang];

/** Lowest possible project price, for copy like "from 450 €". */
export const startingPrice = Math.min(...pricing.types.map((t) => t.base));
