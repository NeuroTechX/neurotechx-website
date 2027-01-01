// NeuroTechX city chapters. This is the one file to edit to add or update a chapter:
// organizers can change their own entry and open a pull request (see the box at the foot of
// /chapters). Student clubs have their own list in src/data/clubs.ts.
//
// Status drives the badge; `featured` promotes a chapter to a large card on the Community page.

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
  // Optional extras, shown as icons on the chapter's card on /chapters. Fill in what you have.
  logo?: string;       // path to a logo in public/images/chapters
  website?: string;
  x?: string;          // X (Twitter) profile, when it is not already the primary link
  events?: string;     // where the chapter lists its events (Luma, Meetup)
  github?: string;
  instagram?: string;
  email?: string;      // a public contact address for the chapter, not a personal one
  fr?: { note?: string; linkLabel?: string }; // French text, where it differs
};

// The get-involved form, for chapters with no link of their own yet.
const JOIN = 'https://docs.google.com/forms/d/e/1FAIpQLSfZyzhVdOLU8_oQ4NylHL8EFoKLIVmryGXA4u7HDsZpkTryvg/viewform';

export const CHAPTERS: Chapter[] = [
  // ── Featured / largest & most active ──
  {
    name: 'NeuroTechSF', city: 'San Francisco', status: 'active', featured: true,
    note: 'One of our largest and most active chapters, anchoring the Bay Area neurotech scene.',
    url: 'https://x.com/neurotechsf', linkLabel: '@neurotechsf', slack: '#_san-francisco',
    fr: { note: "L'une de nos sections les plus grandes et les plus actives, pilier de la neurotech dans la région de la baie de San Francisco." },
  },
  {
    name: 'NeuroNYC', city: 'New York', status: 'restarting', featured: true,
    note: 'The New York City chapter is restarting. Get in touch to help.',
    url: 'https://x.com/NeuroTechNYC', linkLabel: '@NeuroTechNYC', slack: '#_new-york',
    fr: { note: 'La section de New York redémarre. Écrivez-nous pour aider.' },
  },
  {
    name: 'NeuroTechX London', city: 'London · UK', status: 'active', featured: true,
    note: 'An active London chapter that also serves the wider UK community.',
    url: 'https://x.com/NeuroTechLDN', linkLabel: '@NeuroTechLDN', slack: '#_london',
    events: 'https://www.meetup.com/neurotechldn/',
    fr: { note: 'Une section londonienne active qui rayonne dans tout le Royaume-Uni.' },
  },
  {
    name: 'Coglab', city: 'Paris', status: 'active', featured: true,
    note: 'NeuroTechX Paris — the Coglab community for cognitive science & neurotech.',
    url: 'https://coglab.fr/', linkLabel: 'coglab.fr', slack: '#_paris',
    events: 'https://www.meetup.com/coglab/', x: 'https://x.com/SCogLab',
    instagram: 'https://www.instagram.com/coglabparis/', github: 'https://github.com/SCogLab', email: 'contact@coglab.fr',
    fr: { note: 'NeuroTechX Paris — la communauté Coglab en sciences cognitives et en neurotech.' },
  },
  {
    name: 'NeuroTechX Toronto', city: 'Toronto', status: 'active', featured: true,
    note: 'The NeuroTechX community in Toronto.', instagram: 'https://www.instagram.com/neurotechxto/',
    url: 'https://x.com/neurotechto', linkLabel: '@neurotechto', slack: '#_toronto',
    fr: { note: 'La communauté NeuroTechX de Toronto.' },
  },
  {
    name: 'NeuroTechMTL', city: 'Montreal', status: 'active', featured: true,
    note: 'Where NeuroTechX began.',
    url: 'https://x.com/NTXMontreal', linkLabel: '@NTXMontreal', instagram: 'https://www.instagram.com/neurotechmtl/', slack: '#_montreal',
    fr: { note: 'Là où NeuroTechX est née.' },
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
    url: 'https://luma.com/neurotechSLC', linkLabel: 'Events on Luma', x: 'https://x.com/NeuroTechSLC',
    fr: { note: "La communauté de l'Utah en neurotech et en neuro-ingénierie.", linkLabel: 'Événements sur Luma' },
  },
  {
    name: 'NeuroTechX Berlin', city: 'Berlin', status: 'active', featured: true,
    note: 'The Berlin community — part of the NeuroTechX Europe network.',
    url: 'https://x.com/NeuroTechX_EU', linkLabel: '@NeuroTechX_EU',
    fr: { note: 'La communauté berlinoise — membre du réseau NeuroTechX Europe.' },
  },

  // ── Other chapters ──
  { name: 'Barcelona', city: 'Barcelona', status: 'inactive', url: JOIN },
  { name: 'Lyon', city: 'Lyon, France', status: 'soon', url: JOIN },
  { name: 'Amsterdam', city: 'Amsterdam, Netherlands', status: 'inactive', url: JOIN },
  { name: 'Munich', city: 'Munich, Germany', status: 'inactive', url: JOIN },
  { name: 'Boston', city: 'Boston', status: 'restarting', url: 'https://x.com/neurotechbos' },
  { name: 'Los Angeles', city: 'Los Angeles', status: 'restarting', url: 'https://x.com/neurotechla' },
  { name: 'Oslo', city: 'Oslo', status: 'inactive', url: 'https://x.com/neurotechoslo' },
  { name: 'Washington DC', city: 'Washington DC', status: 'active', url: 'https://x.com/neurotechdc' },
  { name: 'Tel Aviv', city: 'Tel Aviv', status: 'active', url: 'https://x.com/neurotechtlv' },
  { name: 'Vancouver', city: 'Vancouver', status: 'restarting', url: 'https://x.com/neurotechvan' },
  { name: 'Waterloo', city: 'Waterloo', status: 'inactive', url: 'https://x.com/neurotechkw' },
  { name: 'Lima', city: 'Lima', status: 'inactive', url: 'https://x.com/NeuroTechLIMA', instagram: 'https://www.instagram.com/neurotechx_lima/' },
  { name: 'Ottawa', city: 'Ottawa', status: 'inactive', url: 'https://x.com/neurotechott' },
  { name: 'Hamilton', city: 'Hamilton', status: 'inactive', url: 'https://x.com/NeuroTechHa' },

  // ── Latin America ──
  { name: 'La Paz', city: 'La Paz, Bolivia', status: 'active', url: 'https://www.instagram.com/neurotechxbolivia/' },
  { name: 'Brasília', city: 'Brasília, Brazil', status: 'active', url: 'https://www.instagram.com/neurotechxbsb/', x: 'https://x.com/NeuroTechXBSB' },
  { name: 'Buenos Aires', city: 'Buenos Aires, Argentina', status: 'active', url: 'https://x.com/neurotechba', instagram: 'https://www.instagram.com/neurotechxba/' },

  {
    name: 'Montevideo', city: 'Montevideo, Uruguay', status: 'inactive', url: JOIN,
    note: 'Its Meetup group closed in 2024 for lack of an organizer.',
    fr: { note: "Son groupe Meetup a fermé en 2024, faute d'organisateur ou d'organisatrice." },
  },

  // ── Africa ──
  { name: 'Lagos', city: 'Lagos, Nigeria', status: 'soon', url: JOIN },

  // ── Asia ──
  { name: 'Hong Kong', city: 'Hong Kong', status: 'active', url: JOIN },
  { name: 'Tokyo', city: 'Tokyo, Japan', status: 'active', url: JOIN },
  { name: 'Shanghai', city: 'Shanghai, China', status: 'soon', url: JOIN },
  { name: 'Taipei', city: 'Taipei, Taiwan', status: 'soon', url: JOIN },
  { name: 'Jeddah', city: 'Jeddah, Saudi Arabia', status: 'soon', url: JOIN },
  { name: 'Singapore', city: 'Singapore', status: 'inactive', url: JOIN },

  // ── NeuroTechX India ──
  { name: 'NeuroTechX India · Bangalore', city: 'Bangalore, India', status: 'active', url: JOIN, instagram: 'https://www.instagram.com/neurotechx_india/', x: 'https://x.com/NeuroTech_India' },
  { name: 'NeuroTechX India · Kolkata', city: 'Kolkata, India', status: 'active', url: JOIN, instagram: 'https://www.instagram.com/neurotechx_india/', x: 'https://x.com/NeuroTech_India' },
  { name: 'NeuroTechX India · Mumbai', city: 'Mumbai, India', status: 'active', url: JOIN, instagram: 'https://www.instagram.com/neurotechx_india/', x: 'https://x.com/NeuroTech_India' },
  { name: 'NeuroTechX India · Chennai', city: 'Chennai, India', status: 'inactive', url: JOIN, instagram: 'https://www.instagram.com/neurotechx_india/', x: 'https://x.com/NeuroTech_India' },

  // ── Australia (historical) ──
  { name: 'NeuroTechX Sydney', city: 'Sydney, Australia', status: 'inactive', url: JOIN },
  { name: 'NeuroTechX Melbourne', city: 'Melbourne, Australia', status: 'inactive', url: JOIN },
];

// Chapters that no longer run and have no current link. They are listed on /chapters so the
// record stays complete; add one here when a chapter closes and its link dies.
export type PastChapter = { name: string; city: string; note?: string; fr?: { note?: string } };

export const PAST_CHAPTERS: PastChapter[] = [];
