import type { Lang } from '../i18n';

/**
 * Studio configuration — the single place to edit business details.
 *
 * Every value marked PLACEHOLDER must be replaced before launch.
 * Optional values set to `null` (or empty arrays) are simply not rendered.
 */
export const site = {
  name: 'EdoLite',
  ogImage: '/og.png',

  contact: {
    /** The studio's public email address (shown site-wide and used by the contact form). */
    email: 'edintahiri.2013@gmail.com',
    /** Optional, e.g. '+381 60 000 0000'. Also used for the WhatsApp and Viber buttons. */
    phone: '+381 61 611 5567' as string | null,
    /** Optional, e.g. 'Beograd, Srbija'. */
    location: 'Beograd, Srbija' as string | null,
    /** Show WhatsApp and Viber buttons next to the phone number. */
    whatsapp: true,
    viber: true,
    /**
     * Working hours in Belgrade time. The contact button shows "available now"
     * inside them and "we reply next working day" outside. Days: 1 = Monday … 7 = Sunday.
     */
    hours: { timeZone: 'Europe/Belgrade', days: [1, 2, 3, 4, 5, 6], from: 9, to: 20 },
  },

  /**
   * Shown in the privacy policy as the data controller.
   * PLACEHOLDER — add the registered business name and address (APR) once the studio is registered.
   */
  legal: {
    entity: null as string | null,
    address: null as string | null,
    /** Date the privacy policy was last changed (YYYY-MM-DD). */
    privacyUpdated: '2026-12-13',
  },

  /** Optional social profiles, e.g. { label: 'LinkedIn', href: 'https://…' }. */
  social: [] as { label: string; href: string }[],

  form: {
    /**
     * Web3Forms (https://web3forms.com): inquiries are POSTed as JSON and arrive
     * by email. The access key is public by design: it can only send to the
     * address it was registered with. Leave `endpoint` empty to fall back to
     * opening the visitor's email app with the message pre-filled.
     */
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '0a200302-9255-458c-93f4-b64ef6b2b4c5',
  },

  /**
   * The free speed check (#audit) calls Google PageSpeed Insights from the browser.
   * It works without a key, but keyless calls share a small daily quota. Create a free
   * key (Google Cloud → APIs → PageSpeed Insights API → Credentials), restrict it to
   * this site's domain, and paste it here.
   */
  pagespeed: {
    key: '',
  },
} as const;

/** Text that changes with the language. */
export const siteText = {
  sr: {
    descriptor: 'Nezavisni digitalni studio',
    title: 'EdoLite — Izrada sajtova Beograd · Dizajn i izrada sajtova',
    description:
      'EdoLite je studio za dizajn i izradu sajtova iz Beograda. Brzi sajtovi po meri za firme i preduzetnike, sa javnim cenama i besplatnim testom brzine.',
    responseTime: 'dva radna dana',
    projectTypes: ['Novi sajt', 'Redizajn', 'Landing stranica', 'Održavanje', 'Nešto drugo'],
    /** PLACEHOLDER — adjust ranges and currency to your pricing. */
    budgets: ['Do 500 €', '500 – 1.000 €', '1.000 – 2.000 €', 'Preko 2.000 €', 'Još ne znam'],
    timelines: ['Što pre', 'U narednih mesec dana', 'Za 2–3 meseca', 'Fleksibilno'],
    nav: [
      { label: 'Radovi', id: 'work' },
      { label: 'Usluge', id: 'services' },
      { label: 'Cene', id: 'pricing' },
      { label: 'Test brzine', id: 'audit' },
      { label: 'O nama', id: 'about' },
    ],
  },
  en: {
    descriptor: 'Independent digital studio',
    title: 'EdoLite — Web design & development studio in Belgrade',
    description:
      'EdoLite is a web design and development studio in Belgrade. Fast, custom websites for businesses, with public prices and a free speed test.',
    responseTime: 'two working days',
    projectTypes: ['New website', 'Redesign', 'Landing page', 'Maintenance', 'Something else'],
    budgets: ['Under €500', '€500 – 1,000', '€1,000 – 2,000', '€2,000 +', 'Not sure yet'],
    timelines: ['As soon as possible', 'Within a month', 'In 2–3 months', 'Flexible'],
    nav: [
      { label: 'Work', id: 'work' },
      { label: 'Services', id: 'services' },
      { label: 'Pricing', id: 'pricing' },
      { label: 'Speed test', id: 'audit' },
      { label: 'About', id: 'about' },
    ],
  },
} as const satisfies Record<Lang, unknown>;
