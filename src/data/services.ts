import type { Lang } from '../i18n';

interface Service {
  id: string;
  title: string;
  summary: string;
  items: string[];
}
interface Standard {
  label: string;
  text: string;
}

const data: Record<Lang, { services: Service[]; standards: Standard[] }> = {
  sr: {
    services: [
      {
        id: 'design',
        title: 'Dizajn sajtova',
        summary:
          'Interfejsi osmišljeni prema tome kako vaši kupci zaista donose odluke — jasna hijerarhija, pažljiva tipografija i vizuelni jezik koji je nepogrešivo vaš.',
        items: ['UI/UX dizajn', 'Uklapanje vizuelnog identiteta', 'Responzivni rasporedi'],
      },
      {
        id: 'development',
        title: 'Izrada sajtova',
        summary:
          'Ručno pisan kod po standardima: sajtovi koji se brzo učitavaju, koje pretraživači dobro čitaju i koje je lako održavati i dugo posle objave.',
        items: ['Moderan frontend', 'Optimizacija brzine', 'Responzivna implementacija'],
      },
      {
        id: 'business',
        title: 'Sajtovi za firme',
        summary:
          'Fokusirani sajtovi za firme i uslužne delatnosti koje treba da objasne čime se bave, brzo steknu poverenje i interesovanje pretvore u upite.',
        items: ['Sajtovi za kompanije', 'Sajtovi za uslužne delatnosti', 'Landing stranice'],
      },
      {
        id: 'maintenance',
        title: 'Održavanje sajtova',
        summary:
          'Stalna briga o sajtovima koji su već objavljeni — izmene sadržaja, odmerena poboljšanja i direktan kontakt kada nešto zatreba.',
        items: ['Ažuriranja', 'Poboljšanja', 'Tehnička podrška'],
      },
    ],
    standards: [
      { label: 'Responzivno', text: 'Dizajnirano i testirano od telefona širine 320px do širokih ekrana.' },
      { label: 'Pristupačno', text: 'Rađeno prema WCAG 2.2 AA — tastatura, čitači ekrana i kontrast.' },
      { label: 'Brzo', text: 'Ciljevi brzine postavljeni na početku i izmereni pre objave.' },
      { label: 'Spremno za pretragu', text: 'Semantički kod, metapodaci i strukturisani podaci od prvog dana.' },
    ],
  },
  en: {
    services: [
      {
        id: 'design',
        title: 'Website design',
        summary:
          'Interfaces designed around how your customers actually decide — clear hierarchy, considered typography and a visual language that feels unmistakably yours.',
        items: ['UI/UX design', 'Visual identity integration', 'Responsive layouts'],
      },
      {
        id: 'development',
        title: 'Website development',
        summary:
          'Hand-built, standards-based front ends that load fast, read well to search engines and stay easy to maintain long after launch.',
        items: ['Modern frontend development', 'Performance optimization', 'Responsive implementation'],
      },
      {
        id: 'business',
        title: 'Business websites',
        summary:
          'Focused websites for companies and service businesses that need to explain what they do, earn trust quickly and turn interest into inquiries.',
        items: ['Company websites', 'Service business websites', 'Landing pages'],
      },
      {
        id: 'maintenance',
        title: 'Website maintenance',
        summary:
          'Ongoing care for live websites — content updates, measured improvements and a direct line when something needs attention.',
        items: ['Updates', 'Improvements', 'Technical support'],
      },
    ],
    standards: [
      { label: 'Responsive', text: 'Designed and tested from 320px phones to wide desktop screens.' },
      { label: 'Accessible', text: 'Built against WCAG 2.2 AA — keyboard, screen reader and contrast.' },
      { label: 'Fast', text: 'Performance budgets set at the start, measured before launch.' },
      { label: 'Search-ready', text: 'Semantic markup, metadata and structured data from day one.' },
    ],
  },
};

export const getServices = (lang: Lang) => data[lang].services;
export const getStandards = (lang: Lang) => data[lang].standards;
