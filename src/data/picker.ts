import type { Lang } from '../i18n';

/**
 * The website picker ("Sastavite svoj sajt"): every choice a visitor can make,
 * in both languages. No prices anywhere: the visitor states their own budget.
 */
export interface PickerText {
  styles: { id: string; name: string; eg: string }[];
  pages: { id: string; name: string; eg?: string; on?: boolean }[];
  languages: { id: string; name: string; on?: boolean }[];
  care: { id: string; name: string; eg: string }[];
  extras: { id: string; name: string }[];
}

const data: Record<Lang, PickerText> = {
  sr: {
    styles: [
      { id: 'minimal', name: 'Minimalistički', eg: 'npr. arhitekte, fotografi, dizajneri' },
      { id: 'bold', name: 'Smeo i upečatljiv', eg: 'npr. teretane, događaji, startapi' },
      { id: 'elegant', name: 'Elegantan', eg: 'npr. restorani, hoteli, juveliri' },
      { id: 'playful', name: 'Razigran', eg: 'npr. vrtići, igraonice, kafići' },
      { id: 'corporate', name: 'Poslovni', eg: 'npr. advokati, računovođe, IT firme' },
      { id: 'warm', name: 'Topao i prirodan', eg: 'npr. zanatlije, pekare, seoski turizam' },
    ],
    pages: [
      { id: 'home', name: 'Početna', on: true },
      { id: 'about', name: 'O nama' },
      { id: 'services', name: 'Usluge' },
      { id: 'gallery', name: 'Galerija / radovi' },
      { id: 'pricelist', name: 'Cenovnik' },
      { id: 'team', name: 'Tim' },
      { id: 'reviews', name: 'Utisci klijenata' },
      { id: 'blog', name: 'Blog / vesti' },
      { id: 'faq', name: 'Česta pitanja' },
      { id: 'booking', name: 'Zakazivanje' },
      { id: 'shop', name: 'Online prodavnica' },
      { id: 'contact', name: 'Kontakt', on: true },
    ],
    languages: [
      { id: 'sr-latn', name: 'Srpski (latinica)', on: true },
      { id: 'sr-cyrl', name: 'Srpski (ćirilica)' },
      { id: 'en', name: 'Engleski' },
      { id: 'de', name: 'Nemački' },
      { id: 'ru', name: 'Ruski' },
      { id: 'other', name: 'Drugi jezik' },
    ],
    care: [
      { id: 'none', name: 'Bez održavanja', eg: 'Sajt preuzimate i sami ga vodite.' },
      { id: 'adhoc', name: 'Po potrebi', eg: 'Javite se kad vam nešto zatreba, npr. nova slika ili tekst.' },
      { id: 'monthly', name: 'Mesečno održavanje', eg: 'Ažuriranja, rezervne kopije, nadzor i sitne izmene svakog meseca.' },
      { id: 'unsure', name: 'Nisam siguran', eg: 'Preporučite mi šta ima smisla.' },
    ],
    extras: [
      { id: 'logo', name: 'Logo' },
      { id: 'copy', name: 'Pisanje tekstova' },
      { id: 'photo', name: 'Fotografije' },
      { id: 'seo', name: 'SEO / Google' },
      { id: 'domain', name: 'Domen i hosting' },
      { id: 'email', name: 'Poslovni email' },
      { id: 'payments', name: 'Online plaćanje' },
      { id: 'social', name: 'Povezivanje sa društvenim mrežama' },
    ],
  },
  en: {
    styles: [
      { id: 'minimal', name: 'Minimal', eg: 'e.g. architects, photographers, designers' },
      { id: 'bold', name: 'Bold and striking', eg: 'e.g. gyms, events, startups' },
      { id: 'elegant', name: 'Elegant', eg: 'e.g. restaurants, hotels, jewellers' },
      { id: 'playful', name: 'Playful', eg: 'e.g. kindergartens, play centres, cafés' },
      { id: 'corporate', name: 'Corporate', eg: 'e.g. lawyers, accountants, IT firms' },
      { id: 'warm', name: 'Warm and natural', eg: 'e.g. craftsmen, bakeries, rural tourism' },
    ],
    pages: [
      { id: 'home', name: 'Home', on: true },
      { id: 'about', name: 'About' },
      { id: 'services', name: 'Services' },
      { id: 'gallery', name: 'Gallery / work' },
      { id: 'pricelist', name: 'Price list' },
      { id: 'team', name: 'Team' },
      { id: 'reviews', name: 'Reviews' },
      { id: 'blog', name: 'Blog / news' },
      { id: 'faq', name: 'FAQ' },
      { id: 'booking', name: 'Booking' },
      { id: 'shop', name: 'Online store' },
      { id: 'contact', name: 'Contact', on: true },
    ],
    languages: [
      { id: 'sr-latn', name: 'Serbian (Latin)', on: true },
      { id: 'sr-cyrl', name: 'Serbian (Cyrillic)' },
      { id: 'en', name: 'English' },
      { id: 'de', name: 'German' },
      { id: 'ru', name: 'Russian' },
      { id: 'other', name: 'Another language' },
    ],
    care: [
      { id: 'none', name: 'No maintenance', eg: 'You take the site over and run it yourself.' },
      { id: 'adhoc', name: 'As needed', eg: 'Get in touch when you need something, e.g. a new photo or text.' },
      { id: 'monthly', name: 'Monthly care', eg: 'Updates, backups, monitoring and small changes every month.' },
      { id: 'unsure', name: 'Not sure', eg: 'Recommend what makes sense for me.' },
    ],
    extras: [
      { id: 'logo', name: 'Logo' },
      { id: 'copy', name: 'Copywriting' },
      { id: 'photo', name: 'Photography' },
      { id: 'seo', name: 'SEO / Google' },
      { id: 'domain', name: 'Domain and hosting' },
      { id: 'email', name: 'Business email' },
      { id: 'payments', name: 'Online payments' },
      { id: 'social', name: 'Social media links' },
    ],
  },
};

export const getPicker = (lang: Lang) => data[lang];
