/**
 * Selected work.
 *
 * Every entry describes a real repository. Facts come from the projects' own code
 * and documentation. Stonewell is a self-initiated concept for a fictional brand
 * and is labelled as one wherever it appears.
 */

import type { Lang } from '../i18n';

export type ProjectSlug = 'profarb' | 'shar-works' | 'stonewell' | 'ecorp';
export type ProjectStatus = 'live' | 'concept' | 'early';

export interface Project {
  slug: ProjectSlug;
  index: string;
  name: string;
  industry: string;
  type: string;
  year: string;
  status: ProjectStatus;
  statusLabel: string;
  language: string;
  summary: string;
  services: string[];
  liveUrl?: string;
  sourceUrl: string;
  /** Cover artwork aspect ratio (width / height). */
  ratio: [number, number];
  /** Panel tone behind artwork on the case study page. */
  panel: string;
  palette: { name: string; hex: string; ink: 'light' | 'dark' }[];
  type_system: { role: string; family: string; sample: string; style: string }[];
  overview: string;
  audience: string;
  approach: string[];
  features: { title: string; text: string }[];
  stack: string[];
  /** Shown in the "About this project" box. */
  note?: string;
}

const GH = 'https://github.com/JohanLiebert363';

export const projects: Project[] = [
  {
    slug: 'profarb',
    index: '01',
    name: 'Profarb',
    industry: 'Home services',
    type: 'Business website & CMS',
    year: '2025–2026',
    status: 'live',
    statusLabel: 'Live site',
    language: 'Serbian',
    summary:
      'A website for a Belgrade workshop that repaints kitchen fronts and restores furniture. The business manages its own photo gallery through a private admin panel.',
    services: ['Web design', 'Development', 'CMS & admin', 'SEO'],
    liveUrl: 'https://profarb.vercel.app',
    sourceUrl: `${GH}/profarb`,
    ratio: [16, 10],
    panel: '#E6DCCB',
    palette: [
      { name: 'Linen', hex: '#F6ECE2', ink: 'dark' },
      { name: 'Sand', hex: '#E6DCCB', ink: 'dark' },
      { name: 'Lacquer green', hex: '#2F5D46', ink: 'light' },
      { name: 'Workshop ink', hex: '#1D1A17', ink: 'light' },
    ],
    type_system: [
      { role: 'Display — Lora', family: 'Preview in a system serif', sample: 'Kuhinjski frontovi kao novi.', style: "font-family:Lora,Georgia,'Times New Roman',serif;font-weight:500;letter-spacing:-0.01em" },
      { role: 'Text — Hanken Grotesk', family: 'Preview in the system sans', sample: 'Mat ili visoki sjaj, uredan završetak.', style: 'font-weight:400' },
    ],
    overview:
      'Profarb is a Belgrade workshop that repaints and lacquers kitchen fronts, restores kitchens, and refinishes furniture and interior doors. The site has three jobs: explain a service most people have never considered (repainting the kitchen instead of replacing it), prove the quality of the finish with real photographs, and make asking for a quote easy.',
    audience: 'Homeowners in Belgrade deciding between a new kitchen and renewing the one they already have.',
    approach: [
      'Warm linen tones, a deep lacquer green and a serif headline make the site feel like a craft workshop rather than a building contractor. Photographs of finished work carry the page.',
      'Each service has its own page: kitchen fronts, MDF, kitchen restoration, furniture and doors. Each one is written around how people actually search and has its own canonical URL and metadata.',
      'The owner changes the gallery and homepage photos from a private admin panel. Every save triggers a rebuild that produces responsive WebP images and static HTML, so pages stay fast however many photos are added.',
    ],
    features: [
      { title: 'Finish visualizer', text: 'Visitors can try the same front in different colors, matte or high gloss, before asking for a quote.' },
      { title: 'Private photo CMS', text: 'Sveltia CMS sits behind the site’s own login, with Argon2id password hashing and server-side sessions and rate limiting in Supabase. GitHub is reached only through a server proxy, so no token ever reaches the browser.' },
      { title: 'Generated images', text: 'The build validates the content, creates 640 and 1280 px WebP versions of new photos and renders the gallery into plain HTML.' },
      { title: 'Secure by default', text: 'A strict Content Security Policy with hashed inline scripts, consent-based analytics, and a generated sitemap, robots.txt and social image.' },
    ],
    stack: ['HTML, CSS & JavaScript', 'Vercel serverless functions', 'Supabase Postgres', 'Sveltia CMS', 'Custom Node.js build step'],
    note: 'The site is in Serbian. The photographs show the business’s own finished work.',
  },
  {
    slug: 'shar-works',
    index: '02',
    name: 'Shar Works',
    industry: 'Cybersecurity',
    type: 'Website & client dashboard',
    year: '2026',
    status: 'live',
    statusLabel: 'Live site',
    language: 'English, Serbian, German',
    summary:
      'A website and secure client dashboard for Shar Works, a small cybersecurity team, available in three languages and in light and dark themes.',
    services: ['Web design', 'Development', 'Authentication', 'Localization'],
    liveUrl: 'https://shar-works.vercel.app',
    sourceUrl: `${GH}/sharworks`,
    ratio: [4, 5],
    panel: '#0B4A3F',
    palette: [
      { name: 'Cream', hex: '#FFFDE8', ink: 'dark' },
      { name: 'Forest', hex: '#0B4A3F', ink: 'light' },
      { name: 'Lilac', hex: '#E9D5FF', ink: 'dark' },
      { name: 'Signal pink', hex: '#FF5A7A', ink: 'dark' },
    ],
    type_system: [
      { role: 'Display — Instrument Serif', family: 'Shown in the real typeface', sample: 'Secure your company.', style: "font-family:var(--font-serif);font-weight:400" },
      { role: 'Terminal details — monospace', family: 'Shown in your system mono', sample: 'checking admin logins ..... no 2FA', style: 'font-family:var(--font-mono);font-size:0.8em' },
    ],
    overview:
      'Shar Works is a developing cybersecurity team of four. They needed a site that explains network, device and admin-panel security in plain language, and a place where clients can sign in, connect their websites and see what is happening.',
    audience: 'Small companies that know security matters but don’t know where to start.',
    approach: [
      'The visual language borrows from the tools of the trade. Services appear as program windows (network.exe, devices.exe, response.exe) next to a sample scan log that is clearly marked as an illustration, not real client data.',
      'The copy says plainly what each service covers and what it doesn’t. For example, the team advises on DDoS mitigation; it doesn’t run its own mitigation infrastructure.',
      'The whole site and the dashboard switch between English, Serbian and German, in light or dark mode.',
    ],
    features: [
      { title: 'Sign-in, done properly', text: 'Email, Google or GitHub sign-in through Supabase Auth, with an email-verification gate and password reset.' },
      { title: 'Two-factor authentication', text: 'Authenticator-app (TOTP) enrollment, enforced in the dashboard and for sensitive actions.' },
      { title: 'Client dashboard', text: 'Clients can connect their websites, see visit statistics and manage their sessions and account. Each user’s data is isolated with row-level security.' },
      { title: 'Safe account deletion', text: 'A Vercel serverless function handles deletion on the server, and requires a second-factor session for accounts with 2FA.' },
    ],
    stack: ['HTML, CSS & JavaScript', 'Supabase Auth & Postgres (RLS)', 'Vercel serverless function', 'Web3Forms', 'EN / SR / DE localization'],
    note: 'Built for a team the studio’s founder is part of.',
  },
  {
    slug: 'stonewell',
    index: '03',
    name: 'Stonewell',
    industry: 'Web design',
    type: 'Landing page concept',
    year: '2026',
    status: 'concept',
    statusLabel: 'Concept',
    language: 'English',
    summary:
      'A landing page concept for a fictional web design service for local businesses: restaurants, cafés, salons and shops.',
    services: ['Concept', 'Web design', 'Front-end'],
    liveUrl: 'https://johanliebert363.github.io/buisniseGen/',
    sourceUrl: `${GH}/buisniseGen`,
    ratio: [4, 5],
    panel: '#12172A',
    palette: [
      { name: 'Cream', hex: '#F8F5F0', ink: 'dark' },
      { name: 'Night', hex: '#12172A', ink: 'light' },
      { name: 'Plum mist', hex: '#463681', ink: 'light' },
      { name: 'Peach', hex: '#E7A99A', ink: 'dark' },
    ],
    type_system: [
      { role: 'Display — Fraunces', family: 'Preview in a system serif', sample: 'Websites that make people trust you.', style: "font-family:Fraunces,Georgia,'Times New Roman',serif;font-weight:400" },
      { role: 'Labels — IBM Plex Mono', family: 'Preview in the system mono', sample: 'Restaurants / Cafés / Salons / Gyms', style: 'font-family:var(--font-mono);font-size:0.75em;text-transform:uppercase' },
    ],
    overview:
      'Stonewell is a self-initiated concept: a one-page site for an imaginary studio that builds websites for local businesses. The goal was a landing page that a café owner or a mechanic would understand in seconds.',
    audience: 'Owners of small local businesses with no website, or with one they’re embarrassed by.',
    approach: [
      'Every section answers a question an owner would actually ask: what do you do, what have you made, how does it work, and how much of my time will it take?',
      'A warm editorial serif, cream backgrounds and a muted plum palette keep it approachable rather than technical. A scrolling strip of business types makes the audience obvious at a glance.',
      'The page is a single, dependency-free HTML file, so it is fast to load and easy to host anywhere.',
    ],
    features: [
      { title: 'Audience at a glance', text: 'A running strip of business types tells visitors immediately who the service is for.' },
      { title: 'Four-step process', text: 'Contact, design, approval, launch, each explained in a single sentence.' },
      { title: 'Objection-handling FAQ', text: 'An expandable FAQ answers questions about timing, content, changes and hosting.' },
    ],
    stack: ['Single HTML file', 'CSS custom properties', 'Vanilla JavaScript', 'GitHub Pages'],
    note: 'Stonewell is a fictional brand. The businesses and quotes on its page are placeholder content for the concept, not real clients.',
  },
  {
    slug: 'ecorp',
    index: '04',
    name: 'ECorp',
    industry: 'Personal',
    type: 'Portfolio & Flask API',
    year: '2025',
    status: 'early',
    statusLabel: 'Early project',
    language: 'English',
    summary:
      'An early personal portfolio: a responsive one-page site with a small Python Flask API that receives contact messages.',
    services: ['Front-end', 'Python backend'],
    sourceUrl: `${GH}/ECorp`,
    ratio: [5, 4],
    panel: '#2A2A2A',
    palette: [
      { name: 'Graphite', hex: '#1E1E1E', ink: 'light' },
      { name: 'Slate', hex: '#3A3A3A', ink: 'light' },
      { name: 'Signal blue', hex: '#60B8FF', ink: 'dark' },
      { name: 'White', hex: '#FFFFFF', ink: 'dark' },
    ],
    type_system: [
      { role: 'Display & text — Poppins', family: 'Preview in the system sans', sample: 'Hello! This is ECorp.', style: 'font-weight:700;letter-spacing:-0.02em' },
    ],
    overview:
      'Where it started: a one-page portfolio introducing the developer behind EdoLite, with sections for skills, projects and contact.',
    audience: 'Anyone curious about the person behind the work.',
    approach: [
      'A dark, high-contrast layout with a single bright blue accent and simple card-based sections.',
      'Instead of a third-party form service, contact messages go to a small Flask endpoint that checks the fields and stores each message as JSON.',
    ],
    features: [
      { title: 'Flask contact API', text: 'A POST endpoint that validates input, allows cross-origin requests and saves messages to a JSON file.' },
      { title: 'Responsive one-pager', text: 'About, skills, projects and contact in one scrolling page that works on any screen.' },
    ],
    stack: ['HTML, CSS & JavaScript', 'Python', 'Flask + Flask-CORS'],
    note: 'An early project, included to show where the work started. It isn’t currently hosted, but the source is on GitHub.',
  },
];

/* ---------- Serbian ----------
   Text fields only; everything factual (links, palette values, ratios) comes from the entries above. */

type Localized = Pick<
  Project,
  'industry' | 'type' | 'statusLabel' | 'language' | 'summary' | 'services' | 'overview' | 'audience' | 'approach' | 'features' | 'stack' | 'note'
> & {
  paletteNames: string[];
  typeSystem: { role: string; family: string }[];
};

const sr: Record<ProjectSlug, Localized> = {
  profarb: {
    industry: 'Usluge za dom',
    type: 'Sajt za firmu i CMS',
    statusLabel: 'Aktivan sajt',
    language: 'srpski',
    summary:
      'Sajt za beogradsku radionicu koja farba kuhinjske frontove i restaurira nameštaj. Firma sama uređuje galeriju fotografija preko privatnog admin panela.',
    services: ['Veb dizajn', 'Izrada', 'CMS i admin panel', 'SEO'],
    paletteNames: ['Lan', 'Pesak', 'Lak zelena', 'Radionička tinta'],
    typeSystem: [
      { role: 'Naslovi — Lora', family: 'Prikaz u sistemskom serifu' },
      { role: 'Tekst — Hanken Grotesk', family: 'Prikaz u sistemskom sans fontu' },
    ],
    overview:
      'Profarb je beogradska radionica koja farba i lakira kuhinjske frontove, obnavlja kuhinje i restaurira nameštaj i sobna vrata. Sajt ima tri zadatka: da objasni uslugu o kojoj većina ljudi nikad nije razmišljala (farbanje kuhinje umesto zamene), da pravim fotografijama dokaže kvalitet završne obrade i da olakša traženje ponude.',
    audience: 'Vlasnici stanova i kuća u Beogradu koji biraju između nove kuhinje i obnove postojeće.',
    approach: [
      'Topli tonovi lana, duboka lak zelena i serifni naslovi daju sajtu osećaj zanatske radionice, a ne građevinske firme. Stranicu nose fotografije završenih radova.',
      'Svaka usluga ima svoju stranicu: kuhinjski frontovi, MDF, obnova kuhinje, nameštaj i vrata. Svaka je napisana prema onome što ljudi zaista pretražuju i ima sopstveni kanonski URL i metapodatke.',
      'Vlasnik menja galeriju i fotografije na početnoj strani iz privatnog admin panela. Svako čuvanje pokreće novu izradu sajta koja pravi responzivne WebP slike i statički HTML, pa stranice ostaju brze bez obzira na broj fotografija.',
    ],
    features: [
      { title: 'Prikaz završne obrade', text: 'Posetioci mogu da isprobaju isti front u različitim bojama, mat ili visoki sjaj, pre nego što zatraže ponudu.' },
      { title: 'Privatni CMS za fotografije', text: 'Sveltia CMS stoji iza sopstvene prijave sajta, sa Argon2id heširanjem lozinki i sesijama i ograničenjem pokušaja na serveru u Supabase-u. GitHub-u se pristupa samo preko serverskog proksija, pa nijedan token ne stiže do pregledača.' },
      { title: 'Generisane slike', text: 'Izrada sajta proverava sadržaj, pravi WebP verzije novih fotografija od 640 i 1280 px i galeriju pretvara u čist HTML.' },
      { title: 'Bezbedno od starta', text: 'Stroga Content Security Policy sa heširanim skriptama, analitika samo uz saglasnost i automatski napravljeni sitemap, robots.txt i slika za društvene mreže.' },
    ],
    stack: ['HTML, CSS i JavaScript', 'Vercel serverless funkcije', 'Supabase Postgres', 'Sveltia CMS', 'Sopstveni Node.js korak izrade'],
    note: 'Sajt je na srpskom. Fotografije prikazuju radove same firme.',
  },
  'shar-works': {
    industry: 'Sajber bezbednost',
    type: 'Sajt i kontrolna tabla za klijente',
    statusLabel: 'Aktivan sajt',
    language: 'engleski, srpski, nemački',
    summary:
      'Sajt i bezbedna kontrolna tabla za Shar Works, mali tim za sajber bezbednost, na tri jezika i u svetloj i tamnoj temi.',
    services: ['Veb dizajn', 'Izrada', 'Autentifikacija', 'Lokalizacija'],
    paletteNames: ['Krem', 'Šumska zelena', 'Jorgovan', 'Signalno roze'],
    typeSystem: [
      { role: 'Naslovi — Instrument Serif', family: 'Prikazano u pravom fontu' },
      { role: 'Terminalski detalji — monospace', family: 'Prikazano u vašem sistemskom mono fontu' },
    ],
    overview:
      'Shar Works je četvoročlani tim za sajber bezbednost u razvoju. Trebao im je sajt koji jednostavnim jezikom objašnjava bezbednost mreže, uređaja i admin panela, i mesto gde klijenti mogu da se prijave, povežu svoje sajtove i vide šta se dešava.',
    audience: 'Male firme koje znaju da je bezbednost važna, ali ne znaju odakle da počnu.',
    approach: [
      'Vizuelni jezik pozajmljuje od alata struke. Usluge se pojavljuju kao prozori programa (network.exe, devices.exe, response.exe) pored primera dnevnika skeniranja koji je jasno označen kao ilustracija, a ne pravi podaci klijenata.',
      'Tekst jasno kaže šta svaka usluga pokriva, a šta ne. Na primer, tim savetuje o zaštiti od DDoS napada, ali nema sopstvenu infrastrukturu za njihovo odbijanje.',
      'Ceo sajt i kontrolna tabla menjaju se između engleskog, srpskog i nemačkog, u svetloj ili tamnoj temi.',
    ],
    features: [
      { title: 'Prijava kako treba', text: 'Prijava putem emaila, Google-a ili GitHub-a preko Supabase Auth-a, uz obaveznu potvrdu emaila i resetovanje lozinke.' },
      { title: 'Dvofaktorska autentifikacija', text: 'Uključivanje aplikacije za autentifikaciju (TOTP), obavezno u kontrolnoj tabli i za osetljive radnje.' },
      { title: 'Kontrolna tabla za klijente', text: 'Klijenti mogu da povežu svoje sajtove, vide statistiku poseta i upravljaju sesijama i nalogom. Podaci svakog korisnika odvojeni su bezbednošću na nivou reda (RLS).' },
      { title: 'Bezbedno brisanje naloga', text: 'Brisanje obavlja Vercel serverless funkcija na serveru, a za naloge sa 2FA traži sesiju potvrđenu drugim faktorom.' },
    ],
    stack: ['HTML, CSS i JavaScript', 'Supabase Auth i Postgres (RLS)', 'Vercel serverless funkcija', 'Web3Forms', 'Lokalizacija EN / SR / DE'],
    note: 'Rađeno za tim čiji je osnivač studija član.',
  },
  stonewell: {
    industry: 'Veb dizajn',
    type: 'Koncept landing stranice',
    statusLabel: 'Koncept',
    language: 'engleski',
    summary:
      'Koncept landing stranice za izmišljenu uslugu izrade sajtova za lokalne firme: restorane, kafiće, salone i radnje.',
    services: ['Koncept', 'Veb dizajn', 'Frontend'],
    paletteNames: ['Krem', 'Noć', 'Šljiva magla', 'Breskva'],
    typeSystem: [
      { role: 'Naslovi — Fraunces', family: 'Prikaz u sistemskom serifu' },
      { role: 'Oznake — IBM Plex Mono', family: 'Prikaz u sistemskom mono fontu' },
    ],
    overview:
      'Stonewell je sopstveni koncept: sajt od jedne stranice za zamišljeni studio koji pravi sajtove za lokalne firme. Cilj je bila landing stranica koju vlasnik kafića ili automehaničar razume za nekoliko sekundi.',
    audience: 'Vlasnici malih lokalnih firmi bez sajta ili sa sajtom koga se stide.',
    approach: [
      'Svaka sekcija odgovara na pitanje koje bi vlasnik zaista postavio: čime se bavite, šta ste napravili, kako to funkcioniše i koliko će mi vremena oduzeti?',
      'Topli urednički serif, krem pozadine i prigušena paleta šljive čine ga pristupačnim, a ne tehničkim. Traka sa vrstama delatnosti na prvi pogled pokazuje kome je namenjen.',
      'Stranica je jedan HTML fajl bez zavisnosti, pa se brzo učitava i lako hostuje bilo gde.',
    ],
    features: [
      { title: 'Publika na prvi pogled', text: 'Pokretna traka sa vrstama delatnosti odmah govori posetiocima kome je usluga namenjena.' },
      { title: 'Proces u četiri koraka', text: 'Kontakt, dizajn, odobrenje, objava — svaki objašnjen jednom rečenicom.' },
      { title: 'Česta pitanja', text: 'Proširiva sekcija odgovara na pitanja o rokovima, sadržaju, izmenama i hostingu.' },
    ],
    stack: ['Jedan HTML fajl', 'CSS promenljive', 'Čist JavaScript', 'GitHub Pages'],
    note: 'Stonewell je izmišljeni brend. Firme i citati na njegovoj stranici su probni sadržaj za koncept, a ne pravi klijenti.',
  },
  ecorp: {
    industry: 'Lični projekat',
    type: 'Portfolio i Flask API',
    statusLabel: 'Rani projekat',
    language: 'engleski',
    summary:
      'Rani lični portfolio: responzivni sajt od jedne stranice sa malim Python Flask API-jem koji prima poruke sa kontakt forme.',
    services: ['Frontend', 'Python backend'],
    paletteNames: ['Grafit', 'Škriljac', 'Signalno plava', 'Bela'],
    typeSystem: [{ role: 'Naslovi i tekst — Poppins', family: 'Prikaz u sistemskom sans fontu' }],
    overview:
      'Gde je sve počelo: portfolio od jedne stranice koji predstavlja developera iza studija EdoLite, sa sekcijama za veštine, projekte i kontakt.',
    audience: 'Svi koje zanima osoba iza ovih radova.',
    approach: [
      'Taman raspored visokog kontrasta sa jednim jarkim plavim akcentom i jednostavnim sekcijama u karticama.',
      'Umesto forme treće strane, poruke idu na mali Flask endpoint koji proverava polja i čuva svaku poruku kao JSON.',
    ],
    features: [
      { title: 'Flask API za kontakt', text: 'POST endpoint koji proverava unos, dozvoljava zahteve sa drugih domena i čuva poruke u JSON fajl.' },
      { title: 'Responzivni sajt od jedne stranice', text: 'O meni, veštine, projekti i kontakt na jednoj stranici koja radi na svakom ekranu.' },
    ],
    stack: ['HTML, CSS i JavaScript', 'Python', 'Flask + Flask-CORS'],
    note: 'Rani projekat, uključen da pokaže odakle je rad počeo. Trenutno nije objavljen, ali je kod na GitHub-u.',
  },
};

export function getProjects(lang: Lang): Project[] {
  if (lang === 'en') return projects;
  return projects.map((p) => {
    const { paletteNames, typeSystem, ...text } = sr[p.slug];
    return {
      ...p,
      ...text,
      palette: p.palette.map((c, i) => ({ ...c, name: paletteNames[i] ?? c.name })),
      type_system: p.type_system.map((t, i) => ({ ...t, ...typeSystem[i] })),
    };
  });
}

export const getNextProject = (list: Project[], slug: string) => {
  const i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
};
