export type NtxEvent = {
  name: string;
  tag: string;
  dateLabel: string;
  end: string; // ISO end date — drives Upcoming/Past + sorting
  // ISO start date, only where dateLabel gives it without doubt. Events without it get no
  // schema.org Event data (src/lib/structured-data.ts), so leave it out when the date is not set.
  start?: string;
  location: string;
  url: string;
  desc: string;
  // French text for the event card; English is shown on French pages when it is missing.
  fr?: { dateLabel?: string; location?: string; desc: string };
  // Who runs the event, for schema.org data only. Fill it only where the event's own page says so.
  organizer?: { name: string; url?: string };
  // True only where the event's own page says attendance is free. Paid or unknown prices are left out.
  free?: boolean;
  // The date registration opened or will open (YYYY-MM-DD), from the event's own page. With `free`
  // it adds a zero-price offer to the schema.org data. Leave it out while that date is unknown:
  // Google reports an offer without it as incomplete.
  registrationOpens?: string;
  // True keeps the event out of the home page's short list; it still shows on /events.
  offHome?: boolean;
};

// NeuroTechX-relevant neurotech/neuroscience conference calendar.
// Upcoming/Past is computed from `end` at render time (so it never goes stale).
export const EVENTS: NtxEvent[] = [
  // ── Past 2026 ──
  {
    name: 'Global NeuroHack 2026', tag: 'Hackathon', dateLabel: 'Apr 10–12, 2026', end: '2026-04-12',
    location: 'Frontier Tower, San Francisco', url: 'https://global-neurohack.github.io/',
    desc: 'A 48-hour student neurotech hackathon — 100+ students from world-leading universities.',
    fr: {
      dateLabel: "10 au 12 avr. 2026",
      desc: "Un hackathon étudiant de 48 heures en neurotech — plus de 100 étudiants d'universités de premier plan.",
    },
  },
  {
    name: 'California Neurotechnology Conference 2026', tag: 'Conference', dateLabel: 'Apr 26, 2026', end: '2026-04-26',
    location: 'UC Berkeley', url: 'https://neurotech.studentorg.berkeley.edu/conference.html',
    desc: '4th annual conference, co-hosted by UCLA, UCSD, UC Davis, UCSC & USC.',
    fr: {
      dateLabel: "26 avr. 2026",
      desc: "4e conférence annuelle, coorganisée par UCLA, UCSD, UC Davis, UCSC et USC.",
    },
  },
  {
    name: 'OHBM BrainHack 2026', tag: 'Hackathon', dateLabel: 'Jun 11–13, 2026', end: '2026-06-13',
    location: 'Bordeaux, France', url: 'https://ohbm.github.io/hackathon2026/',
    desc: 'OHBM hackathon — incl. the EEG101 & INDoS open/FAIR EEG workshops.',
    fr: {
      dateLabel: "11 au 13 juin 2026",
      location: "Bordeaux, France",
      desc: "Hackathon de l'OHBM — avec les ateliers EEG101 et INDoS sur l'EEG ouvert et FAIR.",
    },
  },
  {
    name: 'MAIN 2026 — Montreal AI & Neuroscience', tag: 'Conference', dateLabel: 'Oct 29–30, 2026', end: '2026-10-30',
    location: 'HEC Montréal, Montreal, QC', url: 'https://www.main2026.org/',
    desc: '9th Montreal AI and Neuroscience conference: talks, keynotes and panels on biological and artificial intelligence, preceded by a two-day Educational Neuro-AI Workshop (Oct 26–27).',
    fr: {
      dateLabel: '29 et 30 oct. 2026',
      location: 'HEC Montréal, Montréal (Québec)',
      desc: "9e édition de la conférence Montreal AI and Neuroscience : conférences, conférenciers invités et tables rondes sur l'intelligence biologique et artificielle, précédée d'un atelier de formation Neuro-IA de deux jours (26 et 27 oct.).",
    },
  },
  // ── Upcoming ──
  {
    name: 'NYC Neuromodulation Conference 2026', tag: 'Conference', dateLabel: 'Jul 30 – Aug 3, 2026', end: '2026-08-03',
    location: 'City College of New York', url: 'https://neuromodec.org/2026-nyc-neuromodulation-conference/',
    desc: "Marom Bikson's NYC Neuromodulation — the standout meeting on brain stimulation & brain interfaces.",
    fr: {
      dateLabel: "30 juil. au 3 août 2026",
      desc: "NYC Neuromodulation, de Marom Bikson — la rencontre de référence sur la stimulation cérébrale et les interfaces cerveau-machine.",
    },
  },
  {
    name: 'FUN26 — Focused Ultrasound Neuromodulation', tag: 'Conference', dateLabel: 'Jul 22–24, 2026', end: '2026-07-24',
    location: 'Paris, France', url: 'https://www.itrusst.com/fun26',
    desc: 'ITRUSST conference on transcranial ultrasound stimulation & neuromodulation.',
    fr: {
      dateLabel: "22 au 24 juil. 2026",
      location: "Paris, France",
      desc: "Conférence d'ITRUSST sur la stimulation transcrânienne par ultrasons et la neuromodulation.",
    },
  },
  {
    name: 'CCN 2026 — Cognitive Computational Neuroscience', tag: 'Conference', dateLabel: 'Aug 3–6, 2026', end: '2026-08-06',
    location: 'New York University', url: 'https://2026.ccneuro.org/',
    desc: '9th annual conference uniting cognitive science, AI, and neuroscience.',
    fr: {
      dateLabel: "3 au 6 août 2026",
      desc: "9e conférence annuelle réunissant sciences cognitives, IA et neurosciences.",
    },
  },
  {
    name: 'CuttingGardens 2026', tag: 'Conference', dateLabel: '21–25 Sep 2026', end: '2026-09-25',
    location: 'Distributed · multi-hub', url: 'https://cuttingeeg.org/cuttinggardens2026/',
    desc: 'A distributed multi-hub conference on cutting-edge M/EEG analysis methods.',
    fr: {
      dateLabel: "21 au 25 sept. 2026",
      location: "Distribuée · plusieurs pôles",
      desc: "Une conférence distribuée sur plusieurs pôles consacrée aux méthodes d'analyse M/EEG de pointe.",
    },
  },
  {
    name: 'IEEE SMC 2026', tag: 'Conference', dateLabel: 'Oct 4–7, 2026', end: '2026-10-07',
    location: 'Bellevue, WA', url: 'https://www.ieeesmc2026.org/',
    desc: 'IEEE Systems, Man & Cybernetics — including the Brain-Machine Interface (BMI) Workshop.',
    fr: {
      dateLabel: "4 au 7 oct. 2026",
      location: "Bellevue (Washington)",
      desc: "IEEE Systems, Man & Cybernetics — avec l'atelier sur les interfaces cerveau-machine (BMI).",
    },
  },
  {
    name: 'BR41N.IO Hackathon @ IEEE SMC', tag: 'Hackathon', dateLabel: 'Oct 4–5, 2026', end: '2026-10-05',
    location: 'Bellevue, WA', url: 'https://www.br41n.io/IEEE-SMC-2026',
    desc: "g.tec's BCI hackathon during IEEE SMC — build brain-computer interface apps in a day.",
    fr: {
      dateLabel: "4 et 5 oct. 2026",
      location: "Bellevue (Washington)",
      desc: "Le hackathon ICM de g.tec pendant IEEE SMC — créer des applications d'interface cerveau-ordinateur en une journée.",
    },
  },
  {
    name: 'NeuroTechX @ SF Tech Week', tag: 'Meetup', dateLabel: 'Oct 5–11, 2026', end: '2026-10-11',
    location: 'San Francisco', url: 'https://www.tech-week.com/',
    desc: 'A NeuroTechX × UC Berkeley event planned during SF Tech Week (details soon).',
    fr: {
      dateLabel: "5 au 11 oct. 2026",
      desc: "Un événement NeuroTechX × UC Berkeley prévu pendant la SF Tech Week (détails à venir).",
    },
  },
  {
    name: 'IEEE Brain Discovery & Neurotechnology Workshop', tag: 'Workshop', dateLabel: 'Nov 11–13, 2026', end: '2026-11-13',
    location: 'Washington, DC', url: 'https://brain.ieee.org/2026-ieee-brain-discovery-neurotechnology-workshop/',
    desc: 'The flagship neurotech satellite alongside Society for Neuroscience 2026.',
    fr: {
      dateLabel: "11 au 13 nov. 2026",
      location: "Washington (D.C.)",
      desc: "Le grand événement satellite en neurotech, en marge de la rencontre de la Society for Neuroscience 2026.",
    },
  },
  {
    name: 'Neuroscience 2026 (SfN)', tag: 'Conference', dateLabel: 'Nov 14–18, 2026', end: '2026-11-18',
    location: 'Washington, DC', url: 'https://www.sfn.org/meetings/neuroscience-2026/',
    desc: "Society for Neuroscience 56th annual meeting — the world's largest neuroscience gathering.",
    fr: {
      dateLabel: "14 au 18 nov. 2026",
      location: "Washington (D.C.)",
      desc: "56e rencontre annuelle de la Society for Neuroscience — le plus grand rassemblement en neurosciences au monde.",
    },
  },
  {
    name: 'Heroes of the Brain 2026', tag: 'Hackathon', dateLabel: 'Nov 14–15, 2026', end: '2026-11-15',
    location: 'SKS, Wrocław University of Science and Technology', url: 'https://heroesofthebrain.pwr.edu.pl/',
    desc: 'Third edition of a 24-hour BCI hackathon: build a working prototype on real BCI hardware with live brain signals, with industry and academic mentors and prizes across 4 categories.',
  },
  {
    name: 'Brain Innovation Days 2026', tag: 'Conference', dateLabel: 'Nov 18–19, 2026', end: '2026-11-19',
    location: 'Area 42, Brussels, Belgium', url: 'https://www.braininnovationdays.eu/',
    desc: "The 6th edition of Europe's brain-innovation summit — startups, investors, researchers & clinicians across the brain ecosystem.",
    fr: {
      dateLabel: "18 et 19 nov. 2026",
      location: "Area 42, Bruxelles, Belgique",
      desc: "6e édition du sommet européen de l'innovation sur le cerveau — jeunes pousses, investisseurs, chercheurs et cliniciens de tout l'écosystème.",
    },
  },
  {
    name: 'EEG/EMG Foundation Challenge 2026', tag: 'Competition', dateLabel: 'Submissions closed Nov 21 · winners Dec 11–12', end: '2026-11-21',
    location: 'Online · winners at NeurIPS, Sydney', url: 'https://neural-interfaces26.github.io/',
    desc: 'Neural-interface decoding competition run with the NeurIPS Brain and Body workshop — hosted by Yneuro, Inria & UC San Diego. Rankings are provisional until the reproducibility audit (end of November).',
    fr: {
      dateLabel: "Soumissions closes le 21 nov. · prix les 11 et 12 déc.",
      location: "En ligne · prix remis à NeurIPS, Sydney",
      desc: "Compétition de décodage des interfaces neuronales tenue avec l'atelier Brain and Body de NeurIPS — organisée par Yneuro, Inria et UC San Diego. Classement provisoire jusqu'à l'audit de reproductibilité (fin novembre).",
    },
  },
  // `end` carries the closing time for evening events, so they stay "Upcoming" until they are over.
  {
    name: 'Stimulating Conversations: Advances in Neuromodulation', tag: 'Meetup', dateLabel: 'Nov 25, 2026 · 7 PM ET', end: '2026-11-25T23:00:00-05:00',
    location: 'Peter Gilgan Centre for Research and Learning, Toronto', url: 'https://luma.com/lvklsd9o',
    desc: 'NeuroTechX Toronto evening of short talks, two panels and demos on brain stimulation and the Toronto companies bringing it to patients — speakers from Ampa, sync2brain, Roga and Vielight. Tickets CA$9.',
    fr: {
      dateLabel: '25 nov. 2026 · 19 h (HE)',
      location: 'Peter Gilgan Centre for Research and Learning, Toronto',
      desc: "Soirée de NeuroTechX Toronto : courtes conférences, deux panels et démonstrations sur la stimulation cérébrale et les entreprises torontoises qui l'amènent aux patients — avec Ampa, sync2brain, Roga et Vielight. Billets : 9\u00a0$\u00a0CA.",
    },
  },
  {
    name: 'Neurotech@Berkeley Symposium & Happy Hour', tag: 'Meetup', dateLabel: 'Dec 7, 2026 · 5–9 PM', end: '2026-12-07T21:00:00-08:00',
    start: '2026-12-07T17:00:00-08:00',
    location: 'Frontier Tower, San Francisco', url: 'https://luma.com/neurotechberkeley-showcase',
    organizer: { name: 'Neurotech@Berkeley' }, free: true,
    desc: 'UC Berkeley undergraduate teams present their neurotech projects, live demos and published articles, followed by a mixer. Co-hosted by NeuroTechX — free with RSVP.',
    fr: {
      dateLabel: '7 déc. 2026 · 17 h à 21 h',
      location: 'Frontier Tower, San Francisco',
      desc: 'Des équipes étudiantes de premier cycle de UC Berkeley présentent leurs projets en neurotech, des démonstrations et des articles publiés, suivis d\'un cocktail réseautage. Coorganisé par NeuroTechX — gratuit, sur inscription.',
    },
  },
  {
    name: 'BrainsConnected — SF Launch Event', tag: 'Meetup', dateLabel: 'Dec 9, 2026 · 6–9 PM', end: '2026-12-09T21:00:00-08:00',
    start: '2026-12-09T18:00:00-08:00',
    location: 'Frontier Tower, San Francisco', url: 'https://luma.com/brains-connected-launch-event',
    organizer: { name: 'BrainsConnected' },
    desc: 'Launch of BrainsConnected, a new web hub for consumer neurotech, with talks from its leadership team including Neurotech Reports founder James Cavuoto. Co-hosted by NeuroTechX.',
    fr: {
      dateLabel: '9 déc. 2026 · 18 h à 21 h',
      location: 'Frontier Tower, San Francisco',
      desc: 'Lancement de BrainsConnected, une nouvelle plateforme web sur la neurotech grand public, avec des présentations de son équipe de direction, dont James Cavuoto, fondateur de Neurotech Reports. Coorganisé par NeuroTechX.',
    },
  },
  {
    name: 'Synthetic Data for Rare Disease Research: OBI Centre for Analytics Webinar with EpiSign', tag: 'Webinar', dateLabel: 'Dec 10, 2026 · 12–1 PM ET', end: '2026-12-10T13:00:00-05:00',
    start: '2026-12-10T12:00:00-05:00',
    location: 'Online', url: 'https://braininstitute.ca/news-events/2026/cfa-webinar-episign-2026',
    organizer: { name: 'Ontario Brain Institute', url: 'https://braininstitute.ca/' },
    desc: "EpiSign's Rob Denroche and Kathryn Lande on an open-source tool that generates synthetic biological data, so AI models can be trained for rare disease diagnosis without exposing patient records. Live Q&A moderated by Francis Jeanson, Head of Analytics at the Ontario Brain Institute.",
    fr: {
      dateLabel: '10 déc. 2026 · 12 h à 13 h (HE)',
      location: 'En ligne',
      desc: "Rob Denroche et Kathryn Lande, d'EpiSign, présentent un outil libre qui génère des données biologiques synthétiques pour entraîner des modèles d'IA au diagnostic des maladies rares sans exposer les dossiers des patients. Période de questions animée par Francis Jeanson, responsable de l'analytique à l'Ontario Brain Institute.",
    },
  },
  {
    name: 'NeurIPS 2026', tag: 'Conference', dateLabel: 'Dec 6–12, 2026', end: '2026-12-12',
    start: '2026-12-06',
    location: 'Sydney, Australia', url: 'https://neurips.cc/Conferences/2026/',
    desc: 'Flagship machine learning & computational neuroscience conference (satellites in Paris & Atlanta).',
    fr: {
      dateLabel: '6 au 12 déc. 2026',
      location: 'Sydney, Australie',
      desc: "Conférence phare en apprentissage automatique et en neurosciences computationnelles (antennes à Paris et à Atlanta).",
    },
  },
  {
    name: 'Foundation Models for the Brain and Body — NeurIPS 2026 Workshop', tag: 'Workshop', dateLabel: 'Dec 11–12, 2026', end: '2026-12-12',
    start: '2026-12-11',
    location: 'Sydney, Australia', url: 'https://brainbodyfm-workshop.github.io/',
    desc: 'Second edition of the NeurIPS workshop on foundation models for neural & biosignal data; hosts the EEG/EMG Foundation Challenge winners.',
    fr: {
      dateLabel: '11 et 12 déc. 2026',
      location: 'Sydney, Australie',
      desc: "Deuxième édition de l'atelier NeurIPS sur les modèles de fondation pour les données neuronales et les biosignaux; on y remet les prix du EEG/EMG Foundation Challenge.",
    },
  },
  // ── 2027 ──
  {
    name: 'Pre-COSYNE Brainhack 2027', tag: 'Hackathon', dateLabel: 'Mar 9–10, 2027 · apply by Jan 10', end: '2027-03-10T18:00:00-05:00',
    start: '2027-03-09',
    location: 'Mila, Montréal, QC', url: 'https://pre-cosyne-brainhack.github.io/hackathon2027/',
    desc: 'Two days of hacking on open tools for computational and systems neuroscience, just before COSYNE. Bring or join a project of your choice, or hack with TorchBrain alongside its developers. Applications received by January 10, 2027 get priority review; remaining spots are filled until January 31. An independent event, not part of COSYNE.',
    fr: {
      dateLabel: '9 et 10 mars 2027 · candidatures avant le 10 janv.',
      location: 'Mila, Montréal (Québec)',
      desc: "Deux jours de programmation collaborative sur les outils ouverts en neurosciences computationnelles et des systèmes, juste avant COSYNE. Apportez un projet ou joignez-vous à celui d'une autre équipe, ou travaillez avec TorchBrain aux côtés de ses développeurs. Les candidatures reçues d'ici le 10 janvier 2027 sont examinées en priorité; les places restantes sont attribuées jusqu'au 31 janvier. Un événement indépendant, qui ne fait pas partie de COSYNE.",
    },
  },
  {
    name: 'COSYNE 2027', tag: 'Conference', dateLabel: 'Mar 11–16, 2027', end: '2027-03-16',
    start: '2027-03-11',
    location: 'Montréal, QC', url: 'https://www.cosyne.org/',
    desc: 'The Computational and Systems Neuroscience meeting. The main meeting runs March 11 to 14 at Fairmont The Queen Elizabeth, followed by workshops on March 15 and 16 at Le Westin Montréal. Early-bird registration ends February 2, 2027.',
    fr: {
      dateLabel: '11 au 16 mars 2027',
      location: 'Montréal (Québec)',
      desc: "La rencontre Computational and Systems Neuroscience. La rencontre principale a lieu du 11 au 14 mars au Fairmont Le Reine Elizabeth, suivie des ateliers les 15 et 16 mars au Westin Montréal. L'inscription hâtive se termine le 2 février 2027.",
    },
  },
  {
    name: 'Neural Interfaces 2027', tag: 'Conference', dateLabel: 'May 20–22, 2027 · abstracts due Feb 17', end: '2027-05-22',
    start: '2027-05-20',
    location: 'Arlington, VA', url: 'https://www.nans.org/neural-interfaces/',
    organizer: { name: 'North American Neuromodulation Society', url: 'https://www.nans.org/' },
    desc: 'The North American Neuromodulation Society meeting on neural prosthetics, brain-computer interfaces and bioelectronic medicine. Abstracts for oral presentations and posters are due February 17, 2027.',
    fr: {
      dateLabel: '20 au 22 mai 2027 · résumés avant le 17 févr.',
      location: 'Arlington (Virginie)',
      desc: 'La rencontre de la North American Neuromodulation Society sur les prothèses neuronales, les interfaces cerveau-machine et la médecine bioélectronique. Les résumés pour les présentations orales et par affiches sont attendus le 17 février 2027.',
    },
  },
  {
    name: 'FUN27 — Focused Ultrasound Neuromodulation Conference', tag: 'Conference', dateLabel: 'May 25–28, 2027 · abstracts due Jan 15', end: '2027-05-28',
    start: '2027-05-25',
    location: 'Washington University in St. Louis', url: 'https://itrusst.org/fun27',
    organizer: { name: 'ITRUSST', url: 'https://itrusst.org/' },
    desc: 'ITRUSST\'s annual meeting on transcranial ultrasound stimulation. Regular abstracts are due January 15, 2027 (decisions February 19); late-breaking abstracts March 15.',
    fr: {
      dateLabel: '25 au 28 mai 2027',
      location: 'Washington University in St. Louis',
      desc: "Rencontre annuelle d'ITRUSST sur la stimulation transcrânienne par ultrasons. Résumés réguliers attendus le 15 janvier 2027 (décisions le 19 février); résumés de dernière heure, le 15 mars.",
    },
  },
  {
    name: 'InterfaceNeuro 2027', tag: 'Conference', dateLabel: 'May 27–28, 2027 · posters due Mar 15', end: '2027-05-28',
    start: '2027-05-27',
    location: 'Georgia Tech, Atlanta, GA', url: 'https://interfaceneuro.org/',
    organizer: { name: 'Georgia Tech Institute for Neuroscience, Neurotechnology, and Society', url: 'https://neuro.gatech.edu/' },
    desc: 'Two days of talks, panels and research presentations on neuroscience and neurotechnology, on the theme "From Circuit Mechanisms to Clinical Impact". Early registration ends and poster submissions are due March 15, 2027; registration closes May 15.',
    fr: {
      dateLabel: '27 et 28 mai 2027 · affiches avant le 15 mars',
      location: 'Georgia Tech, Atlanta (Géorgie)',
      desc: "Deux jours de conférences, de tables rondes et de présentations de recherche en neurosciences et en neurotechnologie, sur le thème « From Circuit Mechanisms to Clinical Impact ». L'inscription hâtive se termine et les propositions d'affiches sont attendues le 15 mars 2027; les inscriptions ferment le 15 mai.",
    },
  },
  {
    name: '12th International BCI Meeting', tag: 'Conference', dateLabel: 'Jun 7–10, 2027 · abstracts due Jan 15', end: '2027-06-10',
    start: '2027-06-07',
    location: 'Šibenik, Croatia', url: 'https://bcisociety.org/bci-meeting/',
    organizer: { name: 'BCI Society', url: 'https://bcisociety.org/' },
    desc: "The BCI Society's meeting. Abstracts for oral and poster presentations are due January 15, 2027.",
    fr: {
      dateLabel: '7 au 10 juin 2027 · résumés avant le 15 janv.',
      location: 'Šibenik, Croatie',
      desc: 'La rencontre de la BCI Society. Les résumés pour les présentations orales et par affiches sont attendus le 15 janvier 2027.',
    },
  },
  {
    name: 'Sculpted Light in the Brain 2027', tag: 'Conference', dateLabel: 'Jun 23–25, 2027 · abstracts due Apr 1', end: '2027-06-25',
    start: '2027-06-23',
    location: 'Mission Bay Conference Center at UCSF, San Francisco', url: 'https://sculptedlight.org/',
    organizer: { name: 'SLBA', url: 'https://sculptedlight.org/' },
    desc: 'A meeting of neuroscientists, optics researchers and computer scientists who build and use technologies to observe and control neural activity with shaped light in the awake, behaving brain. Registration is open; early-bird pricing ends and abstracts for selected talks and travel awards are due April 1, 2027.',
    fr: {
      dateLabel: '23 au 25 juin 2027 · résumés avant le 1er avr.',
      location: 'Mission Bay Conference Center at UCSF, San Francisco',
      desc: "Une rencontre de chercheurs en neurosciences, en optique et en informatique qui conçoivent et utilisent des technologies pour observer et contrôler l'activité neuronale par la lumière façonnée dans le cerveau éveillé et en comportement. Les inscriptions sont ouvertes; le tarif hâtif se termine et les résumés pour les présentations sélectionnées et les bourses de voyage sont attendus le 1er avril 2027.",
    },
  },
  {
    name: 'SBMT 2027: 24th Annual Neurotech Convention', tag: 'Conference', dateLabel: 'Mar 14–17, 2027', end: '2027-03-17',
    start: '2027-03-14',
    location: 'Los Angeles Convention Center', url: 'https://www.worldbrainmapping.org/sbmt_2027/',
    organizer: { name: 'Society for Brain Mapping and Therapeutics', url: 'https://www.worldbrainmapping.org/' },
    offHome: true,
    desc: 'The annual convention of the Society for Brain Mapping and Therapeutics, on brain mapping, neuroscience, AI, medicine and neurotechnology.',
    fr: {
      dateLabel: '14 au 17 mars 2027',
      location: 'Los Angeles Convention Center',
      desc: 'Le congrès annuel de la Society for Brain Mapping and Therapeutics : cartographie du cerveau, neurosciences, IA, médecine et neurotechnologie.',
    },
  },
  // Date to be announced: `end` only keeps this listed as upcoming, after the dated events.
  {
    name: 'California Neurotechnology Conference 2027', tag: 'Conference', dateLabel: '2027 · date to be announced', end: '2027-12-30',
    location: 'California', url: '/events/california-neurotechnology-conference',
    desc: 'Being planned. The student-organized California neurotechnology conference; see past editions and follow for the date and host.',
    fr: {
      dateLabel: '2027 · date à venir',
      location: 'Californie',
      desc: 'En préparation. La conférence californienne de neurotechnologie organisée par des étudiants : voyez les éditions passées et suivez-la pour la date et le lieu.',
    },
  },
  {
    name: 'Global NeuroHack 2027', tag: 'Hackathon', dateLabel: 'Apr 9–11, 2027', end: '2027-04-11',
    start: '2027-04-09',
    location: 'Frontier Tower, San Francisco', url: '/events/neurohack',
    organizer: { name: 'Global NeuroHack', url: 'https://global-neurohack.github.io/2027.github.io/' }, free: true,
    desc: 'A free, in-person 48-hour neurotech hackathon, in association with NeuroTechX. Two tracks: Open Blue-Sky and Sponsor.',
    fr: {
      dateLabel: '9 au 11 avr. 2027',
      location: 'Frontier Tower, San Francisco',
      desc: 'Un hackathon de neurotech gratuit de 48 heures, en personne, en association avec NeuroTechX. Deux volets : libre (Blue-Sky) et commanditaires.',
    },
  },
  {
    name: 'European Master in Neurotechnology: Your Questions Answered Live', tag: 'Webinar', dateLabel: 'Dec 15, 2026 · 12:00–13:15 CET · register by Dec 11', end: '2026-12-15T13:15:00+01:00',
    start: '2026-12-15T12:00:00+01:00',
    location: 'Online', url: 'https://theneurotech.eu/webinar-european-master-neurotechnology-your-questions-answered-live',
    organizer: { name: 'NeurotechEU', url: 'https://theneurotech.eu/' },
    desc: 'NeurotechEU presents its two-year joint master’s programme, planned for 2027/2028, followed by live questions. In English. Registration is required and places are limited: register by December 11, 5 PM CET.',
    fr: {
      dateLabel: '15 déc. 2026 · 12 h à 13 h 15 (HEC) · inscription avant le 11 déc.',
      location: 'En ligne',
      desc: "NeurotechEU présente son programme de maîtrise conjointe de deux ans, prévu pour 2027-2028, suivi d'une période de questions. En anglais. Inscription obligatoire, places limitées : jusqu'au 11 décembre à 17 h (HEC).",
    },
  },
];

export function sortedEvents(now: Date = new Date()): (NtxEvent & { past: boolean })[] {
  return EVENTS
    .map((e) => ({ ...e, past: new Date(e.end) < now }))
    .sort((a, b) => {
      if (a.past !== b.past) return a.past ? 1 : -1; // upcoming first
      return a.past
        ? new Date(b.end).getTime() - new Date(a.end).getTime() // past: most recent first
        : new Date(a.end).getTime() - new Date(b.end).getTime(); // upcoming: soonest first
    });
}
