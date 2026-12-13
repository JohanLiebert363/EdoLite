import type { Lang } from '../i18n';

interface Step {
  step: string;
  title: string;
  text: string;
  detail: string;
  /** What the client has in hand when the step ends. */
  outcome: string;
}

const data: Record<Lang, Step[]> = {
  sr: [
    {
      step: '01',
      title: 'Upoznavanje',
      text: 'Razumevanje posla, publike i ciljeva.',
      detail: 'Fokusiran razgovor i kratak upitnik. Dogovaramo obim, prioritete i šta znači uspeh pre nego što se pomeri ijedan piksel.',
      outcome: 'Dogovoren obim, prioriteti i merilo uspeha.',
    },
    {
      step: '02',
      title: 'Dizajn',
      text: 'Vizuelni pravac i korisničko iskustvo.',
      detail: 'Prvo struktura, pa stil. Pregledate prave dizajne stranica — za računar i telefon — a svaka odluka dolazi sa obrazloženjem.',
      outcome: 'Odobreni dizajn stranica za računar i telefon.',
    },
    {
      step: '03',
      title: 'Izrada',
      text: 'Odobreni dizajn postaje sajt koji radi.',
      detail: 'Čist, ručno pisan kod na probnom linku koji možete da otvorite dok sajt nastaje. Bez iznenađenja na kraju.',
      outcome: 'Probni link sa sajtom koji radi.',
    },
    {
      step: '04',
      title: 'Objava',
      text: 'Testiranje, optimizacija i puštanje u rad.',
      detail: 'Testiranje na uređajima, provera brzine i pristupačnosti, analitika i miran početak rada — uz uredno predavanje sajta.',
      outcome: 'Objavljen sajt i uredna primopredaja.',
    },
  ],
  en: [
    {
      step: '01',
      title: 'Discovery',
      text: 'Understanding the business, audience and goals.',
      detail: 'A focused conversation and a short questionnaire. We agree on scope, priorities and what success looks like before any pixels move.',
      outcome: 'Agreed scope, priorities and a definition of success.',
    },
    {
      step: '02',
      title: 'Design',
      text: 'Creating the visual direction and user experience.',
      detail: 'Structure first, then style. You review real page designs — desktop and mobile — and every decision comes with its reasoning.',
      outcome: 'Approved page designs for desktop and mobile.',
    },
    {
      step: '03',
      title: 'Development',
      text: 'Turning the approved design into a working website.',
      detail: 'Clean, hand-built code on a staging link you can click through as it takes shape. No surprises at the end.',
      outcome: 'A staging link with the working site.',
    },
    {
      step: '04',
      title: 'Launch',
      text: 'Testing, optimization and deployment.',
      detail: 'Cross-device testing, performance and accessibility checks, analytics and a calm go-live — followed by a proper handover.',
      outcome: 'The live site and a proper handover.',
    },
  ],
};

export const getProcess = (lang: Lang) => data[lang];
