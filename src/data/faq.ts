import type { Lang } from '../i18n';
import { pricing, startingPrice } from './pricing';

/**
 * Frequently asked questions. Answers may contain simple inline HTML (links).
 * Prices come from pricing.ts so the two never disagree.
 *
 * PLACEHOLDER: check the payment terms and the hosting answer against how you
 * actually work before launch.
 */
interface Qa {
  q: string;
  a: string;
}

const eur = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'sr' ? 'sr-Latn-RS' : 'en-GB', { style: 'currency', currency: pricing.currency, maximumFractionDigits: 0 }).format(n);
const company = pricing.types.find((t) => t.id === 'company')!;
const care = pricing.care.find((c) => c.id === 'basic')!;

const data: Record<Lang, Qa[]> = {
  sr: [
    {
      q: 'Koliko košta sajt?',
      a: `Landing stranica kreće od ${eur(startingPrice, 'sr')}, a sajt za firmu od ${eur(company.base, 'sr')}. Tačan iznos za vaš projekat vidite odmah u <a href="#pricing">kalkulatoru</a>, bez čekanja na ponudu.`,
    },
    {
      q: 'Zašto su cene tako niske?',
      a: 'Studio je nov i gradi portfolio. Prve projekte radimo po uvodnim cenama, a zauzvrat tražimo iskrenu preporuku i dozvolu da rad pokažemo. Kvalitet i proces su isti kao kod skupljih projekata: dizajn po meri, ručno pisan kod i merenje brzine pre objave.',
    },
    {
      q: 'Koliko traje izrada?',
      a: `Landing stranica obično oko nedelju dana, sajt za firmu oko ${company.weeks} do ${company.weeks + 1} nedelje. Rok upisujemo u ponudu i držimo ga se. Ako žurite, postoji ekspresna izrada.`,
    },
    {
      q: 'Šta treba da pripremim?',
      a: 'Dovoljno je da znate šta radite i kome se obraćate. Tekstove možemo da napišemo mi, a fotografije da izaberemo ili organizujemo snimanje. Sve ostalo dogovaramo u prvom razgovoru.',
    },
    {
      q: 'Da li ću moći sam da menjam sadržaj?',
      a: 'Da, ako izaberete panel za uređivanje: tekstove, slike i vesti menjate sami, bez programiranja. Ako vam je jednostavnije, izmene radimo mi kroz održavanje.',
    },
    {
      q: 'Čiji je sajt kad ga završimo?',
      a: 'Vaš. Domen, hosting nalog i kod su na vaše ime, i dobijate sve pristupe pri primopredaji. Ne zavisite od nas.',
    },
    {
      q: 'Da li je sajt optimizovan za Google?',
      a: 'Svaki sajt dobija osnovni SEO: naslove i opise stranica, mapu sajta, strukturisane podatke i brzo učitavanje, što Google posebno vrednuje. Za lokalne pretrage postoji dodatak Lokalni SEO.',
    },
    {
      q: 'Kako izgleda plaćanje?',
      a: 'Obično u dve rate: polovina na početku, polovina pri objavi. Za veće projekte delimo plaćanje po fazama.',
    },
    {
      q: 'Šta posle objave?',
      a: `Sajt predajemo vama, a ako želite mirnu glavu, održavanje kreće od ${eur(care.monthly, 'sr')} mesečno: ažuriranja, rezervne kopije i nadzor rada.`,
    },
    {
      q: 'Radite li i van Srbije?',
      a: 'Da. Radimo na srpskom i engleskom, a sastanci se odvijaju preko video poziva, tako da lokacija nije prepreka.',
    },
    {
      q: 'Moj sajt već postoji. Da li ga radite iznova?',
      a: 'Možemo. Prvo <a href="#audit">proverite njegovu brzinu</a>, pa ćemo zajedno odlučiti da li je bolji redizajn ili nova izrada. Pri prelasku postavljamo preusmerenja da ne izgubite pozicije na Google-u.',
    },
  ],
  en: [
    {
      q: 'How much does a website cost?',
      a: `A landing page starts at ${eur(startingPrice, 'en')} and a business website at ${eur(company.base, 'en')}. See the figure for your project right away in the <a href="#pricing">calculator</a>, no waiting for a quote.`,
    },
    {
      q: 'Why are the prices so low?',
      a: 'The studio is new and building its portfolio. Our first projects are at launch prices, and in return we ask for an honest review and permission to show the work. Quality and process are the same as on bigger projects: custom design, hand-written code and speed measured before launch.',
    },
    {
      q: 'How long does it take?',
      a: `A landing page usually takes about a week, a business website about ${company.weeks} to ${company.weeks + 1} weeks. The deadline goes into the quote and we keep it. If you are in a hurry, there is express delivery.`,
    },
    {
      q: 'What do I need to prepare?',
      a: 'It is enough to know what you do and who you do it for. We can write the copy, and choose photos or arrange a shoot. Everything else is agreed in the first call.',
    },
    {
      q: 'Will I be able to edit the content myself?',
      a: 'Yes, if you choose the editing panel: you change text, images and news yourself, no coding. If you would rather not, we make changes for you under a care plan.',
    },
    {
      q: 'Who owns the site when it is done?',
      a: 'You do. The domain, hosting account and code are in your name, and you get every login at handover. You do not depend on us.',
    },
    {
      q: 'Is the site optimised for Google?',
      a: 'Every site gets the SEO basics: page titles and descriptions, a sitemap, structured data and fast loading, which Google rewards. For local searches there is the Local SEO extra.',
    },
    {
      q: 'How does payment work?',
      a: 'Usually in two parts: half at the start, half at launch. Larger projects are split by phase.',
    },
    {
      q: 'What happens after launch?',
      a: `We hand the site over to you. For peace of mind, care plans start at ${eur(care.monthly, 'en')} a month: updates, backups and uptime monitoring.`,
    },
    {
      q: 'Do you work outside Serbia?',
      a: 'Yes. We work in Serbian and English, and meetings happen over video, so location is no obstacle.',
    },
    {
      q: 'I already have a site. Do you rebuild it?',
      a: 'We can. First <a href="#audit">check its speed</a>, then we decide together whether a redesign or a new build makes more sense. When moving, we set up redirects so you keep your Google rankings.',
    },
  ],
};

export const getFaq = (lang: Lang) => data[lang];

/** Plain-text answers for FAQPage structured data. */
export const faqJsonLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: data[lang].map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
  })),
});
