import type { Lang } from '../i18n';
import { siteTypes } from './siteTypes';

/**
 * Frequently asked questions. Answers may contain simple inline HTML (links).
 * No prices: visitors state their own budget in the website picker.
 *
 * PLACEHOLDER: check the payment terms against how you
 * actually work before launch.
 */
interface Qa {
  q: string;
  a: string;
}

const company = siteTypes.find((t) => t.id === 'company')!;

const data: Record<Lang, Qa[]> = {
  sr: [
    {
      q: 'Koliko košta sajt?',
      a: `Nemamo unapred zadate pakete ni cenovnik. Najbolje je da <a href="#picker">sastavite svoj sajt</a> i upišete budžet koji vam odgovara: predlog prilagođavamo njemu.`,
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
      q: 'Da li mogu da menjam sadržaj bez vas?',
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
      a: `Sajt predajemo vama, a ako želite mirnu glavu, nudimo mesečno održavanje: ažuriranja, rezervne kopije i nadzor rada. Uslove dogovaramo prema vašim potrebama.`,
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
      a: `There are no preset packages or price lists. The best way is to <a href="#picker">build your website</a> and enter the budget that suits you: we shape the proposal around it.`,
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
      a: `We hand the site over to you. For peace of mind we offer monthly care: updates, backups and uptime monitoring, on terms agreed around your needs.`,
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
