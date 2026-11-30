import { bilingual } from '../text';

// The two flagship event pages: /events/neurohack and /events/california-neurotechnology-conference.
// French first, then English with the same entries in the same order. Editions are newest first.
// Add an edition only with a public source in `links`. `badge` and `nextBody` describe 2027: give a
// date only once the organizers have published it. `earlier` marks NeuroTechX hackathons that came before.

export const NEUROHACK_PATH = '/events/neurohack';
export const CNTC_PATH = '/events/california-neurotechnology-conference';

export default bilingual(
  {
    back: 'Tous les événements',
    pastTitle: 'Éditions passées',
    earlierTitle: 'Les hackathons mondiaux antérieurs de NeuroTechX',
    sources: 'Sources (en anglais)',
    followTitle: 'Suivre et participer',
    featuredTitle: 'Nos grands rendez-vous',
    learnMore: 'Éditions 2027 et passées',
    neurohack: {
      name: 'Global NeuroHack',
      title: 'Global NeuroHack',
      description: 'Global NeuroHack 2027 : du 9 au 11 avril 2027 à la Frontier Tower de San Francisco. Voyez aussi l’édition 2026 et les hackathons antérieurs de NeuroTechX.',
      badge: 'Du 9 au 11 avril 2027, San Francisco',
      intro: 'Un hackathon de neurotechnologie où des équipes conçoivent des interfaces cerveau-ordinateur et d’autres outils en une fin de semaine.',
      nextTitle: 'Global NeuroHack 2027',
      nextBody: 'Du 9 au 11 avril 2027, en personne à la Frontier Tower de San Francisco, en association avec NeuroTechX. 48 heures de hacking en équipes de 4 ou 5. La participation est gratuite, et aucune expérience en neurotechnologie n’est requise.',
      nextDetails: [
        'Volet libre (Blue-Sky) : imaginer une idée nouvelle et en construire un prototype qui fonctionne.',
        'Volet des commanditaires : relever des défis avec l’expertise, le matériel et les données des commanditaires.',
        'Les sections locales et les clubs étudiants de NeuroTechX sont invités à participer. Les modalités d’inscription restent à venir.',
      ],
      follow: [
        { label: 'Site de l’édition 2027 (en anglais)', href: 'https://global-neurohack.github.io/2027.github.io/' },
        { label: 'Instagram du Global NeuroHack', href: 'https://www.instagram.com/globalneurohack/' },
        { label: 'Discord du Global NeuroHack', href: 'https://discord.gg/nTXvzjJGBy' },
        { label: 'La communauté NeuroTechX', href: '/community' },
      ],
      editions: [
        {
          title: '2026 · San Francisco',
          when: '10 au 12 avril 2026, Frontier Tower',
          body: [
            'Un hackathon de 48 heures, avec l’appui de NeuroTechX à l’organisation. Trois volets : Blue-Sky Prototyping, Non-Implantable Speech Decoding et Maximizing Bit Rate.',
            'Selon UC Santa Cruz, plus de 100 personnes de plus de 25 universités y ont participé. Une équipe de première année de NeuroTechSC a remporté le volet Blue-Sky avec NeuroBite, un système qui détecte et interrompt le bruxisme.',
          ],
          links: [
            { label: 'Site de l’édition 2026', href: 'https://global-neurohack.github.io/' },
            { label: 'Récit de UC Santa Cruz', href: 'https://engineering.ucsc.edu/news/ucsc-students-win-global-neurohack-2026/' },
          ],
        },
        {
          earlier: true,
          title: '2023 · Hackathon mondial de NeuroTechX',
          when: '2 et 3 décembre 2023, en mode hybride',
          body: [
            'La deuxième édition mondiale, gratuite, avec huit lieux annoncés (Paris, Vienne, Zurich, Delhi, Kharagpur, Brasília, Buenos Aires et Londres) et un nouveau volet en éthique, aux côtés du matériel, des données et du design.',
          ],
          links: [{ label: 'Site de 2023 (archive)', href: 'https://web.archive.org/web/20240129173541/https://neurotechx.com/hackathon2023/' }],
        },
        {
          earlier: true,
          title: '2022 · Hackathon mondial de NeuroTechX',
          when: '29 et 30 octobre 2022, en ligne avec des pôles locaux',
          body: [
            'Un hackathon mondial gratuit, avec des pôles annoncés par des sections locales (Paris, Barcelone, Belgrade, San Francisco et Munich). Le volet données demandait de prédire l’âge du cerveau à partir d’EEG du Healthy Brain Network.',
          ],
          links: [
            { label: 'Site de 2022 (archive)', href: 'https://web.archive.org/web/20240129163529/https://neurotechx.com/hackathon2022/' },
            { label: 'Le défi d’âge cérébral', href: 'https://tailor-network.eu/brain-age-prediction-challenge/' },
          ],
        },
      ],
    },
    cntc: {
      name: 'California Neurotechnology Conference',
      title: 'California Neurotechnology Conference',
      description: 'La conférence californienne de neurotechnologie 2027 est en préparation. Découvrez les éditions de 2023 à 2026, organisées par des clubs étudiants.',
      intro: 'Une conférence annuelle organisée par des clubs étudiants d’universités californiennes, qui réunit étudiants, chercheurs, cliniciens, entrepreneurs et industrie.',
      nextTitle: 'Conférence 2027',
      badge: 'En préparation',
      nextBody: 'La préparation de 2027 est en cours. La date, l’université hôte et le lieu seront annoncés ici.',
      nextDetails: [],
      follow: [
        { label: 'LinkedIn de la conférence', href: 'https://www.linkedin.com/company/california-neurotechnology-conference/' },
        { label: 'Instagram de la conférence', href: 'https://www.instagram.com/neurotechconference' },
        { label: 'Les clubs étudiants', href: '/students' },
      ],
      editions: [
        {
          title: '4e édition · 2026, UC Berkeley',
          when: '26 avril 2026',
          body: ['Selon Neurotech@Berkeley, l’hôte : plus de 400 personnes, plus de 20 conférenciers et plus de 10 000 $ US de commandites, notamment d’Openwater et de Ceribell.'],
          links: [{ label: 'Page de Neurotech@Berkeley', href: 'https://neurotech.studentorg.berkeley.edu/conference.html' }],
        },
        {
          title: '3e édition · 2025, UC San Diego',
          when: '26 avril 2025',
          body: ['Organisée à San Diego par Triton NeuroTech et présentée avec les clubs de UC Berkeley, UCLA, UC Davis, UC Santa Cruz et USC. Parmi les conférenciers annoncés : Duygu Kuzum, Gert Cauwenberghs et Philip Sabes.'],
          links: [
            { label: 'Site de l’édition 2025', href: 'https://caneurotech.vercel.app/' },
            { label: 'Inscription (archive)', href: 'https://www.eventbrite.com/e/2025-california-neurotechnology-conference-tickets-1222882617829' },
          ],
        },
        {
          title: '2e édition · 2024, UC Davis',
          when: '28 avril 2024',
          body: ['Organisée par des clubs étudiants de l’État et accueillie par Neurotech@Davis. Au programme annoncé : David Eagleman et Nathan Copeland, un concours étudiant d’ICM, des affiches et des panels.'],
          links: [
            { label: 'Annonce de NeuroTechX', href: 'https://x.com/NeuroTechX/status/1767581565175939364' },
            { label: 'Neurotech@Davis', href: 'https://neuroengineering.ucdavis.edu/neurotechdavis' },
          ],
        },
        {
          title: '1re édition · 2023, UCLA',
          when: '29 avril 2023',
          body: ['La conférence inaugurale, accueillie par CruX UCLA : conférences plénières, panel de l’industrie, concours étudiant et affiches.'],
          links: [
            { label: 'Compte rendu de UCLA', href: 'https://www.bioeng.ucla.edu/inaugural-california-neurotechnology-conference-connects-professionals-students/' },
            { label: 'Annonce de UC San Diego', href: 'https://jacobsschool.ucsd.edu/news/release/3601?id=3601' },
          ],
        },
      ],
    },
  },
  {
    back: 'All events',
    pastTitle: 'Past editions',
    earlierTitle: 'Earlier NeuroTechX global hackathons',
    sources: 'Sources',
    followTitle: 'Follow and take part',
    featuredTitle: 'Our flagship events',
    learnMore: '2027 and past editions',
    neurohack: {
      name: 'Global NeuroHack',
      title: 'Global NeuroHack',
      description: 'Global NeuroHack 2027: April 9–11, 2027 at Frontier Tower, San Francisco. See the 2026 edition and earlier NeuroTechX hackathons.',
      badge: 'April 9–11, 2027, San Francisco',
      intro: 'A neurotechnology hackathon where teams build brain-computer interfaces and other tools over a weekend.',
      nextTitle: 'Global NeuroHack 2027',
      nextBody: 'April 9–11, 2027, in person at Frontier Tower in San Francisco, in association with NeuroTechX. 48 hours of hacking in teams of 4 to 5. It is free to attend, and no neurotechnology experience is needed.',
      nextDetails: [
        'Open Blue-Sky track: come up with a new idea and build a working prototype of it.',
        'Sponsor track: take on challenges with expertise, equipment and data from sponsors.',
        'NeuroTechX chapters and student clubs are invited to take part. Registration details are still to come.',
      ],
      follow: [
        { label: '2027 event website', href: 'https://global-neurohack.github.io/2027.github.io/' },
        { label: 'Global NeuroHack on Instagram', href: 'https://www.instagram.com/globalneurohack/' },
        { label: 'Global NeuroHack Discord', href: 'https://discord.gg/nTXvzjJGBy' },
        { label: 'The NeuroTechX community', href: '/community' },
      ],
      editions: [
        {
          title: '2026 · San Francisco',
          when: 'April 10–12, 2026, Frontier Tower',
          body: [
            'A 48-hour hackathon, with organizing support from NeuroTechX. Three tracks: Blue-Sky Prototyping, Non-Implantable Speech Decoding and Maximizing Bit Rate.',
            'According to UC Santa Cruz, more than 100 people from over 25 universities took part. A first-year team from NeuroTechSC won the Blue Sky track with NeuroBite, a system that detects and disrupts teeth grinding.',
          ],
          links: [
            { label: '2026 event site', href: 'https://global-neurohack.github.io/' },
            { label: 'UC Santa Cruz story', href: 'https://engineering.ucsc.edu/news/ucsc-students-win-global-neurohack-2026/' },
          ],
        },
        {
          earlier: true,
          title: '2023 · NeuroTechX global hackathon',
          when: 'December 2–3, 2023, hybrid',
          body: [
            'The second global edition, free, with eight announced locations (Paris, Vienna, Zurich, Delhi, Kharagpur, Brasília, Buenos Aires and London) and a new ethics track alongside hardware, data and design.',
          ],
          links: [{ label: '2023 site (archive)', href: 'https://web.archive.org/web/20240129173541/https://neurotechx.com/hackathon2023/' }],
        },
        {
          earlier: true,
          title: '2022 · NeuroTechX global hackathon',
          when: 'October 29–30, 2022, online with local hubs',
          body: [
            'A free global hackathon, with hubs announced by chapters (Paris, Barcelona, Belgrade, San Francisco and Munich). The data track asked teams to predict brain age from Healthy Brain Network EEG.',
          ],
          links: [
            { label: '2022 site (archive)', href: 'https://web.archive.org/web/20240129163529/https://neurotechx.com/hackathon2022/' },
            { label: 'The brain-age challenge', href: 'https://tailor-network.eu/brain-age-prediction-challenge/' },
          ],
        },
      ],
    },
    cntc: {
      name: 'California Neurotechnology Conference',
      title: 'California Neurotechnology Conference',
      description: 'The 2027 California Neurotechnology Conference is being planned. See the 2023 to 2026 editions, organized by student clubs.',
      intro: 'An annual conference organized by student clubs at California universities, bringing together students, researchers, clinicians, entrepreneurs and industry.',
      nextTitle: '2027 conference',
      badge: 'Being planned',
      nextBody: 'Planning for 2027 is under way. The date, host university and venue will be announced here.',
      nextDetails: [],
      follow: [
        { label: 'The conference on LinkedIn', href: 'https://www.linkedin.com/company/california-neurotechnology-conference/' },
        { label: 'The conference on Instagram', href: 'https://www.instagram.com/neurotechconference' },
        { label: 'Student clubs', href: '/students' },
      ],
      editions: [
        {
          title: '4th conference · 2026, UC Berkeley',
          when: 'April 26, 2026',
          body: ['According to host Neurotech@Berkeley: more than 400 attendees, over 20 speakers and over US$10,000 in sponsorship, including from Openwater and Ceribell.'],
          links: [{ label: 'Neurotech@Berkeley conference page', href: 'https://neurotech.studentorg.berkeley.edu/conference.html' }],
        },
        {
          title: '3rd conference · 2025, UC San Diego',
          when: 'April 26, 2025',
          body: ['Run in San Diego by Triton NeuroTech and presented with clubs at UC Berkeley, UCLA, UC Davis, UC Santa Cruz and USC. Announced speakers included Duygu Kuzum, Gert Cauwenberghs and Philip Sabes.'],
          links: [
            { label: '2025 conference site', href: 'https://caneurotech.vercel.app/' },
            { label: 'Registration page (past)', href: 'https://www.eventbrite.com/e/2025-california-neurotechnology-conference-tickets-1222882617829' },
          ],
        },
        {
          title: '2nd conference · 2024, UC Davis',
          when: 'April 28, 2024',
          body: ['Organized by student clubs across the state and hosted by Neurotech@Davis. The announced program had David Eagleman and Nathan Copeland, a student BCI competition, posters and panels.'],
          links: [
            { label: 'NeuroTechX announcement', href: 'https://x.com/NeuroTechX/status/1767581565175939364' },
            { label: 'Neurotech@Davis', href: 'https://neuroengineering.ucdavis.edu/neurotechdavis' },
          ],
        },
        {
          title: '1st conference · 2023, UCLA',
          when: 'April 29, 2023',
          body: ['The inaugural conference, hosted by CruX UCLA: plenary talks, an industry panel, a student competition and posters.'],
          links: [
            { label: 'UCLA report', href: 'https://www.bioeng.ucla.edu/inaugural-california-neurotechnology-conference-connects-professionals-students/' },
            { label: 'UC San Diego preview', href: 'https://jacobsschool.ucsd.edu/news/release/3601?id=3601' },
          ],
        },
      ],
    },
  }
);
