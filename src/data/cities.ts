import type { Lang } from '../i18n';

/**
 * Local landing pages ("izrada sajtova <grad>"). To add a city, add an entry
 * here and a route in src/i18n (routes) plus a page file under src/pages.
 */
export interface CityCopy {
  title: string;
  description: string;
  label: string;
  h1a: string;
  h1b: string;
  lede: string;
  areasTitle: string;
  areas: string[];
  proofTitle: string;
  proofText: string;
  proofLink: string;
  faq: { q: string; a: string }[];
}

export const cities: Record<'belgrade', { name: string; region: string; copy: Record<Lang, CityCopy> }> = {
  belgrade: {
    name: 'Beograd',
    region: 'Belgrade',
    copy: {
      sr: {
        title: 'Izrada sajtova Beograd',
        description:
          'Izrada sajtova u Beogradu po meri: sajtovi za firme, landing stranice i online prodavnice. Ponuda prema vašem budžetu, rok u ponudi, besplatan test brzine.',
        label: 'Beograd',
        h1a: 'Izrada sajtova',
        h1b: 'u Beogradu.',
        lede: 'Sajtovi po meri za beogradske firme, zanatlije i preduzetnike. Brzi na telefonu, laki za pronalaženje na Google-u i skrojeni prema vašem budžetu.',
        areasTitle: 'Radimo za firme iz celog Beograda',
        areas: ['Novi Beograd', 'Zemun', 'Vračar', 'Stari grad', 'Voždovac', 'Zvezdara', 'Palilula', 'Čukarica', 'Rakovica', 'Savski venac', 'Banovo brdo', 'Mirijevo'],
        proofTitle: 'Beogradski primer: Profarb',
        proofText:
          'Profarb je beogradska radionica koja farba kuhinjske frontove i restaurira nameštaj. Sajt objašnjava uslugu o kojoj ljudi retko razmišljaju, pokazuje pravu završnu obradu i olakšava traženje ponude.',
        proofLink: 'Pogledajte ceo projekat',
        faq: [
          {
            q: 'Da li se možemo sastati uživo?',
            a: 'Da, ako ste u Beogradu, prvi razgovor možemo obaviti uživo. Ostatak saradnje ide preko poziva, poruka i probnog linka, gde god vam je zgodnije.',
          },
          {
            q: 'Koliko košta izrada sajta u Beogradu?',
            a: 'Cena zavisi od vašeg budžeta i potreba. Nemamo unapred zadate pakete. Upišete budžet koji vam odgovara, a mi predlažemo sajt koji se u njega uklapa.',
          },
          {
            q: 'Da li ću biti vidljiv na Google-u za Beograd?',
            a: 'Svaki sajt dobija osnovni SEO. Uz dodatak Lokalni SEO podešavamo i Google profil firme i ključne reči za vaš deo grada, da vas nađu ljudi iz komšiluka.',
          },
          {
            q: 'Radite li sa malim firmama i zanatlijama?',
            a: 'Upravo njima je namenjen. Profarb, beogradska radionica, primer je takvog sajta: jasan, brz i napravljen da donese pozive.',
          },
        ],
      },
      en: {
        title: 'Web design in Belgrade',
        description:
          'Custom web design and development in Belgrade: business websites, landing pages and online stores. A quote shaped around your budget, a deadline in writing, a free speed test.',
        label: 'Belgrade',
        h1a: 'Web design',
        h1b: 'in Belgrade.',
        lede: 'Custom websites for Belgrade businesses, trades and founders. Fast on phones, easy to find on Google, and shaped around your budget.',
        areasTitle: 'Working with businesses across Belgrade',
        areas: ['New Belgrade', 'Zemun', 'Vračar', 'Stari Grad', 'Voždovac', 'Zvezdara', 'Palilula', 'Čukarica', 'Rakovica', 'Savski Venac', 'Banovo Brdo', 'Mirijevo'],
        proofTitle: 'A Belgrade example: Profarb',
        proofText:
          'Profarb is a Belgrade workshop that repaints kitchen fronts and restores furniture. The site explains a service people rarely consider, shows the real finish and makes asking for a quote easy.',
        proofLink: 'See the full project',
        faq: [
          {
            q: 'Can we meet in person?',
            a: 'Yes, if you are in Belgrade the first conversation can be in person. The rest of the work runs over calls, messages and a staging link, whatever suits you.',
          },
          {
            q: 'How much does a website cost in Belgrade?',
            a: 'It depends on your budget and needs. There are no preset packages. You enter the budget that suits you, and we propose a site that fits it.',
          },
          {
            q: 'Will I show up on Google for Belgrade?',
            a: 'Every site gets the SEO basics. With the Local SEO extra we also set up your Google Business Profile and keywords for your part of town, so people nearby find you.',
          },
          {
            q: 'Do you work with small businesses and trades?',
            a: 'That is exactly who it is for. Profarb, a Belgrade workshop, is an example: clear, fast and built to bring in calls.',
          },
        ],
      },
    },
  },
};
