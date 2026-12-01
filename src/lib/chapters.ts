// NeuroTechX local chapters.
// Status drives the badge; `featured` promotes a chapter to a large card.

export type ChapterStatus = 'active' | 'restarting' | 'soon' | 'inactive' | 'new';

export type Chapter = {
  name: string;        // display name
  city: string;        // city / region label
  status: ChapterStatus;
  note?: string;       // one-line context
  url: string;         // primary link (X account, site, or join form)
  linkLabel?: string;  // label for the primary link
  slack?: string;      // local channel in the NeuroTechX Slack
  featured?: boolean;
  fr?: { note?: string; linkLabel?: string }; // French text, where it differs
};

// University / student clubs — shown with a distinct (violet) dot in their own
// section. `school` is the institution; `url` is optional
// (omit when we don't have a verified current link).
export type StudentClub = {
  name: string;
  school: string;
  country?: string;
  url?: string;
};

const JOIN = 'https://docs.google.com/forms/d/e/1FAIpQLSfZyzhVdOLU8_oQ4NylHL8EFoKLIVmryGXA4u7HDsZpkTryvg/viewform';

export const CHAPTERS: Chapter[] = [
  // ── Featured / largest & most active ──
  {
    name: 'NeuroTechSF', city: 'San Francisco', status: 'active', featured: true,
    note: 'One of our largest and most active chapters, anchoring the Bay Area neurotech scene.',
    url: '/chapters/san-francisco', linkLabel: 'Visit San Francisco', slack: '#_san-francisco',
    fr: { note: "L'une de nos sections les plus grandes et les plus actives, pilier de la neurotech dans la région de la baie de San Francisco.", linkLabel: 'Voir la section de San Francisco' },
  },
  {
    name: 'NeuroNYC', city: 'New York', status: 'active', featured: true,
    note: 'The New York City community — talks, socials, and hack nights.',
    url: 'https://x.com/NeuroTechNYC', linkLabel: '@NeuroTechNYC', slack: '#_new-york',
    fr: { note: 'La communauté de New York — conférences, rencontres et soirées de hacking.' },
  },
  {
    name: 'NeuroTechX London', city: 'London · UK', status: 'active', featured: true,
    note: 'An active London chapter that also serves the wider UK community.',
    url: '/chapters/london', linkLabel: 'Visit London', slack: '#_london',
    fr: { note: 'Une section londonienne active qui rayonne dans tout le Royaume-Uni.', linkLabel: 'Voir la section de Londres' },
  },
  {
    name: 'Coglab', city: 'Paris', status: 'active', featured: true,
    note: 'NeuroTechX Paris: the Coglab community for cognitive science & neurotech.',
    url: '/chapters/paris', linkLabel: 'Visit Paris', slack: '#_paris',
    fr: { note: 'NeuroTechX Paris : la communauté Coglab en sciences cognitives et en neurotech.', linkLabel: 'Voir la section de Paris' },
  },
  {
    name: 'NeuroTechX Toronto', city: 'Toronto', status: 'restarting', featured: true,
    note: 'Relaunching: get in touch to help reboot the Toronto chapter.',
    url: '/chapters/toronto', linkLabel: 'Visit Toronto', slack: '#_toronto',
    fr: { note: 'En relance : écrivez-nous pour aider à redémarrer la section de Toronto.', linkLabel: 'Voir la section de Toronto' },
  },
  {
    name: 'NeuroTechMTL', city: 'Montreal', status: 'restarting', featured: true,
    note: 'Where NeuroTechX began: the Montreal chapter is restarting.',
    url: '/chapters/montreal', linkLabel: 'Visit Montréal', slack: '#_montreal',
    fr: { note: 'Là où NeuroTechX est née : la section de Montréal redémarre.', linkLabel: 'Voir la section de Montréal' },
  },
  {
    name: 'NeuroTechDFW', city: 'Dallas-Fort Worth', status: 'active', featured: true,
    note: 'Connecting neuroengineers, clinicians, students, and builders across North Texas.',
    url: '/chapters/dallas', linkLabel: 'Visit Dallas-Fort Worth', slack: '#_dallas',
    fr: { note: 'Rassemble ingénieurs, cliniciens, étudiants et créateurs dans le nord du Texas.', linkLabel: 'Voir la section de Dallas-Fort Worth' },
  },
  {
    name: 'NeuroTechBOS', city: 'Boston', status: 'active', featured: true,
    note: 'Bridging university labs, hospitals, students, and neurotech founders across Greater Boston.',
    url: '/chapters/boston', linkLabel: 'Visit Boston', slack: '#_boston',
    fr: { note: 'Relie laboratoires universitaires, centres cliniques, étudiants et jeunes pousses dans le Grand Boston.', linkLabel: 'Voir la section de Boston' },
  },
  {
    name: 'NeuroTechX Houston', city: 'Houston', status: 'active', featured: true,
    note: 'A growing Texas hub with a couple of active local groups.',
    url: JOIN, linkLabel: 'Get involved',
    fr: { note: 'Un pôle texan en croissance, avec quelques groupes locaux actifs.', linkLabel: 'Participer' },
  },
  {
    name: 'NeuroTechX Salt Lake City', city: 'Salt Lake City', status: 'active', featured: true,
    note: 'The Utah community for neurotech and neuroengineering.',
    url: '/chapters/salt-lake-city', linkLabel: 'Visit Salt Lake City',
    fr: { note: "La communauté de l'Utah en neurotech et en neuro-ingénierie.", linkLabel: 'Voir la section de Salt Lake City' },
  },
  {
    name: 'NeuroTechX Berlin', city: 'Berlin', status: 'active', featured: true,
    note: 'The Berlin community: part of the NeuroTechX Europe network.',
    url: 'https://x.com/NeuroTechX_EU', linkLabel: '@NeuroTechX_EU',
    fr: { note: 'La communauté berlinoise : membre du réseau NeuroTechX Europe.' },
  },
  {
    name: 'NeuroTechX India', city: 'Bangalore · Kolkata · Mumbai', status: 'active', featured: true,
    note: 'Chapters, university communities, and national neurotech forums across India.',
    url: '/chapters/india', linkLabel: 'Visit India',
    fr: { note: 'Sections locales, campus universitaires et forums nationaux à travers toute l’Inde.', linkLabel: 'Voir la section en Inde' },
  },

  // ── Other chapters ──
  { name: 'Barcelona', city: 'Barcelona', status: 'active', url: JOIN },
  { name: 'Los Angeles', city: 'Los Angeles', status: 'active', url: 'https://x.com/neurotechla' },
  { name: 'Oslo', city: 'Oslo', status: 'active', url: 'https://x.com/neurotechoslo' },
  { name: 'Washington DC', city: 'Washington DC', status: 'active', url: 'https://x.com/neurotechdc' },
  { name: 'Tel Aviv', city: 'Tel Aviv', status: 'active', url: 'https://x.com/neurotechtlv' },
  { name: 'Vancouver', city: 'Vancouver', status: 'active', url: 'https://x.com/neurotechvan' },
  { name: 'Waterloo', city: 'Waterloo', status: 'active', url: 'https://x.com/neurotechkw' },
  { name: 'Lima', city: 'Lima', status: 'inactive', url: 'https://x.com/NeuroTechLIMA' },
  { name: 'Ottawa', city: 'Ottawa', status: 'active', url: 'https://x.com/neurotechott' },
  { name: 'Hamilton', city: 'Hamilton', status: 'active', url: 'https://x.com/NeuroTechHa' },

  // ── Latin America ──
  { name: 'La Paz', city: 'La Paz, Bolivia', status: 'active', url: '/chapters/bolivia' },
  { name: 'São Paulo', city: 'São Paulo, Brazil', status: 'active', url: '/chapters/brazil' },
  { name: 'Buenos Aires', city: 'Buenos Aires, Argentina', status: 'active', url: '/chapters/buenos-aires' },

  // ── Africa ──
  { name: 'Lagos', city: 'Lagos, Nigeria', status: 'soon', url: JOIN },

  // ── Asia ──
  { name: 'Hong Kong', city: 'Hong Kong', status: 'active', url: '/chapters/hong-kong' },
  { name: 'Tokyo', city: 'Tokyo, Japan', status: 'active', url: '/chapters/japan' },
  { name: 'Taipei', city: 'Taipei, Taiwan', status: 'active', url: '/chapters/taiwan' },
  { name: 'Shanghai', city: 'Shanghai, China', status: 'soon', url: JOIN },

  // ── NeuroTechX India (city hubs) ──
  { name: 'NeuroTechX India · Bangalore', city: 'Bangalore, India', status: 'active', url: '/chapters/india' },
  { name: 'NeuroTechX India · Kolkata', city: 'Kolkata, India', status: 'active', url: '/chapters/india' },
  { name: 'NeuroTechX India · Mumbai', city: 'Mumbai, India', status: 'active', url: '/chapters/india' },
  { name: 'NeuroTechX India · Chennai', city: 'Chennai, India', status: 'inactive', url: JOIN },

  // ── Australia (historical) ──
  { name: 'NeuroTechX Sydney', city: 'Sydney, Australia', status: 'inactive', url: JOIN },
  { name: 'NeuroTechX Melbourne', city: 'Melbourne, Australia', status: 'inactive', url: JOIN },
];

// Student clubs that organized / competed in Global NeuroHack 2026.
// (Sourced from GNH 2026 coverage, not the deprecated student-clubs directory —
//  add/prune as the roster is confirmed; some links pending.)
export const STUDENT_CLUBS: StudentClub[] = [
  { name: 'NeuroTechSC', school: 'UC Santa Cruz', country: 'USA', url: 'https://neurotech.ucsc.edu/' },
  { name: 'Neurotech@Berkeley', school: 'UC Berkeley', country: 'USA', url: 'https://neurotech.berkeley.edu/' },
  { name: 'Neurotech@Davis', school: 'UC Davis', country: 'USA' },
  { name: 'McGill NeuroTech', school: 'McGill University', country: 'Canada', url: 'https://www.facebook.com/McGillNeurotech' },
  { name: 'JHU BCI Society', school: 'Johns Hopkins University', country: 'USA', url: 'https://jhu.campusgroups.com/jhubcis/home/' },
  { name: 'Penn Neurotech', school: 'University of Pennsylvania', country: 'USA' },
  { name: 'Neurotech X Columbia', school: 'Columbia University', country: 'USA', url: 'https://neurotech-x-columbia.github.io/' },
  { name: 'Longhorn Neurotech', school: 'UT Austin', country: 'USA' },
  { name: 'Imperial College Neurotech', school: 'Imperial College London', country: 'UK' },
  { name: 'Neurotech UCB', school: 'Universidad Católica Boliviana', country: 'Bolivia', url: 'https://ntxucb.github.io/' },
];

export const FEATURED_CHAPTERS = CHAPTERS.filter((c) => c.featured);
export const OTHER_CHAPTERS = CHAPTERS.filter((c) => !c.featured);

// City and country names in French where they differ ('London · UK' → 'Londres · R.-U.').
const FR_PLACES: [string, string][] = [
  ['London · UK', 'Londres · R.-U.'],
  ['Montreal', 'Montréal'],
  ['Washington DC', 'Washington (D.C.)'],
  ['Barcelona', 'Barcelone'],
  ['Tokyo, Japan', 'Tokyo, Japon'],
  ['Taipei, Taiwan', 'Taipei, Taïwan'],
  ['Shanghai, China', 'Shanghai, Chine'],
  [', Bolivia', ', Bolivie'],
  [', Brazil', ', Brésil'],
  [', Argentina', ', Argentine'],
  [', Nigeria', ', Nigéria'],
  [', India', ', Inde'],
  [', Australia', ', Australie'],
];

export function cityIn(city: string, lang: 'en' | 'fr'): string {
  if (lang === 'en') return city;
  return FR_PLACES.reduce((name, [en, fr]) => name.replace(en, fr), city);
}

// Dot / badge colors per status (shared by the legend, chips and cards).
export const STATUS_COLOR: Record<ChapterStatus, string> = {
  active: 'var(--neuro-accent)',
  restarting: '#fbbf24',
  soon: '#4ade80',
  inactive: '#6b7280',
  new: '#4ade80',
};
