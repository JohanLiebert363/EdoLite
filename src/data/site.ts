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
    /** Optional, e.g. '+381 60 000 0000'. */
    phone: null as string | null,
    /** Optional, e.g. 'Beograd, Srbija'. */
    location: null as string | null,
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
} as const;

/** Text that changes with the language. */
export const siteText = {
  sr: {
    descriptor: 'Nezavisni digitalni studio',
    title: 'EdoLite — Nezavisni studio za dizajn i izradu sajtova',
    description:
      'EdoLite je nezavisni studio za strategiju, dizajn i izradu sajtova. Promišljeni, brzi sajtovi za firme, brendove i pojedince.',
    responseTime: 'dva radna dana',
    projectTypes: ['Novi sajt', 'Redizajn', 'Landing stranica', 'Održavanje', 'Nešto drugo'],
    /** PLACEHOLDER — adjust ranges and currency to your pricing. */
    budgets: ['Do 3.000 €', '3.000 – 6.000 €', '6.000 – 12.000 €', 'Preko 12.000 €', 'Još ne znam'],
    timelines: ['Što pre', 'U narednih mesec dana', 'Za 2–3 meseca', 'Fleksibilno'],
    nav: [
      { label: 'Radovi', id: 'work' },
      { label: 'Usluge', id: 'services' },
      { label: 'Proces', id: 'process' },
      { label: 'O nama', id: 'about' },
    ],
  },
  en: {
    descriptor: 'Independent digital studio',
    title: 'EdoLite — Independent web design & development studio',
    description:
      'EdoLite is an independent studio for website strategy, design and development. Considered, high-performing websites for businesses, brands and individuals.',
    responseTime: 'two working days',
    projectTypes: ['New website', 'Redesign', 'Landing page', 'Maintenance', 'Something else'],
    budgets: ['Under €3k', '€3k – 6k', '€6k – 12k', '€12k +', 'Not sure yet'],
    timelines: ['As soon as possible', 'Within a month', 'In 2–3 months', 'Flexible'],
    nav: [
      { label: 'Work', id: 'work' },
      { label: 'Services', id: 'services' },
      { label: 'Process', id: 'process' },
      { label: 'About', id: 'about' },
    ],
  },
} as const satisfies Record<Lang, unknown>;
