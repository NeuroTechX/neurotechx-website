import { bilingual } from '../text';

// The challenge entries themselves (name, organiser, about, prize, timing, standings) come from
// src/data/challenges.ts and are not translated here.
export default bilingual(
  {
    title: 'Projets libres',
    description:
      "Bancs d'essai ICM libres, boîtes à outils en EEG et en neuroimagerie, et dépôts communautaires de NeuroTechX et de contributeurs du monde entier.",
    eyebrow: 'Créer',
    titleStart: 'Projets ',
    titleHighlight: 'libres',
    subtitleBefore:
      "Découvrez les outils qui propulsent la prochaine génération de la neurotechnologie. Ajoutez votre projet en associant le sujet ",
    subtitleAfter: ' à votre dépôt GitHub.',
    challengesTitle: 'Défis ouverts et classements',
    challengesLead:
      "Des bancs d'essai aux données de test scellées, où les méthodes ouvertes s'affrontent à armes égales.",
    prize: 'Prix : ',
    leaderboardAsOf: 'Classement, {asOf}',
    liveLeaderboard: 'Classement en direct',
    howToEnter: 'Règlement et inscription',
    featuredTitle: 'Projets en vedette',
    communityTitle: 'Projets de la communauté',
    originsTitle: "D'où viennent EEG-ExPy et MOABB",
    originsBody:
      "EEG-ExPy a commencé sous le nom d'eeg-notebooks, à partir de muse-lsl d'Alexandre Barachant. MOABB a été fondé par Alexandre Barachant et Vinay Jayaram pour rendre les comparaisons d'ICM reproductibles. Les deux projets sont ouverts aux contributions sur GitHub.",
    originsLink: "Lire l'histoire des projets",
    researchTitle: 'Recherche et références',
    viewCode: 'Voir le code',
    visitWebsite: 'Visiter le site',
    readArticle: "Lire l'article",
    learnMore: 'En savoir plus',
    nsgkit: {
      description:
        "Lancer des tâches de neurosciences computationnelles sur la Neuroscience Gateway (NSG) du SDSC et sur les données NEMAR, par le portail ou par l'API, pour les personnes et les agents d'IA. Par Morgan Hough. Licence MIT.",
      topics: ['NSG', 'calcul GPU', 'NEMAR', 'agents'],
      guide: 'Lire le guide',
    },
    sci: {
      description:
        "Modèles anatomiques de la tête à haute résolution pour l'imagerie des sources électromagnétiques et la stimulation.",
      topics: ['modèle de tête', 'IRM', 'segmentation'],
      kind: 'Ressource',
    },
    pieegxr: {
      description:
        "Interface neuronale pour la réalité étendue, par PiEEG, membre de la communauté : 16 canaux EEG, EMG et ECG (deux ADS1299 de TI, 24 bits), électrodes faciales et électrodes sèches sur le cortex visuel, pour Meta Quest et d'autres casques. Matériel et logiciel libres. Campagne Kickstarter en tout ou rien jusqu'au 31 décembre 2026.",
      topics: ['matériel libre', 'EEG', 'RV'],
      kind: 'Kickstarter',
      back: 'Soutenir sur Kickstarter',
    },
    openvibe: {
      description:
        "Logiciel pour les interfaces cerveau-machine et les neurosciences en temps réel. Une plateforme graphique pour concevoir des scénarios d'ICM.",
      topics: ['C++', 'Temps réel', 'ICM'],
      kind: 'Plateforme',
    },
    spd: {
      description:
        "Réduction de dimension riemannienne pour les matrices de covariance. Un outil essentiel pour le traitement avancé des signaux en ICM.",
      topics: ['Riemannien', 'Apprentissage automatique', 'ICM'],
    },
    nature: {
      description:
        "Une interface neuromotrice à large bande passante qui se généralise d'emblée et avec efficacité d'une personne à l'autre. Par Reality Labs de Meta.",
      topics: ['IHM', 'EMG', 'neuromoteur'],
      kind: 'Article',
    },
    braincode: {
      description:
        "Une plateforme de neuroinformatique à grande échelle pour la gestion et le partage des données. Elle rend possible la recherche collaborative sur le cerveau partout au Canada.",
      topics: ['Informatique', 'Données ouvertes'],
      kind: 'Plateforme',
    },
    nerve: {
      name: 'Programme NERVE',
      description:
        'Neurotech Entrepreneurship to Validate Emerging Innovations. Un programme de soutien aux jeunes pousses et aux entrepreneurs en neurotech.',
      topics: ['Entrepreneuriat', 'Jeune pousse'],
      kind: 'Programme',
    },
    dleeg: {
      name: 'Revue critique : apprentissage profond pour l’EEG',
      description:
        "Revue critique assistée par l'IA sur l'apprentissage profond pour l'analyse EEG depuis l'article de référence Roy et al. (2019) de la communauté NeuroTechX.",
      topics: ['EEG', 'Apprentissage profond', 'Revue'],
      kind: 'Revue ouverte',
    },
    bciWorkshop: {
      name: 'bci-workshop (v2.0)',
      description:
        "Trousse d'atelier pratique ICM de 2,5 h pour les sections locales et les clubs étudiants : simulation LSL sans casque, 18+ cartes EEG, neurofeedback alpha, pyRiemann et Timeflux.",
      topics: ['Atelier', 'LSL', 'pyRiemann', 'Sections'],
      kind: 'Python · Trousse éducative',
    },
    dlPlayground: {
      name: 'dl-eeg-playground (v2026)',
      description:
        "Bac à sable d'entraînement, d'évaluation et d'audit des modèles de fondation EEG (LaBraM, REVE, BENDR) face à EEGNet et pyRiemann, avec détection des fuites d'identité (FMScope) et audit spectral WeightWatcher.",
      topics: ['Modèles de fondation', 'Audit', 'EEG', 'pyRiemann'],
      kind: 'Python · Laboratoire ouvert',
    },
    dlReview: {
      name: "Apprentissage profond pour l'EEG, 2019-2026 : une revue critique",
      description:
        "Revue critique de la littérature, assistée par IA, qui fait suite à la revue systématique de Roy et coll. (2019) : jeux de données et évaluation, architectures, modèles de fondation EEG, applications cliniques et interfaces cerveau-machine. Texte et code ouverts.",
      topics: ['Apprentissage profond', 'EEG', 'Revue de littérature', 'Modèles de fondation'],
      kind: 'Revue ouverte',
      read: 'Lire la revue',
    },
    timeflux: {
      name: 'Timeflux',
      description:
        "Cadriciel Python libre pour l'acquisition et le traitement temps réel de biosignaux (EEG, EMG, ECG), avec interfaces Web réactives et démonstrations P300 / c-VEP.",
      topics: ['Temps réel', 'LSL', 'ICM', 'Python'],
      kind: 'Cadriciel',
    },
    spdlearn: {
      name: 'SPD Learn',
      description:
        "Bibliothèque PyTorch d'apprentissage profond géométrique sur les matrices symétriques définies positives (SPDNet, TSMNet, EEGSPDNet) pour le décodage neuronal.",
      topics: ['PyTorch', 'Riemannien', 'EEG'],
      kind: 'Bibliothèque',
    },
    brainAge: {
      name: 'Banc d’essai M/EEG sur l’âge cérébral et Coffeine',
      description:
        "Banc d'essai reproductible de prédiction de l'âge cérébral par M/EEG au repos (Engemann, Gramfort, Banville et coll., NeuroImage 2022) et bibliothèque Coffeine, accompagnés de notre leçon couvrant notre extension en cours aux modèles de fondation sur TDBRAIN et HBN, les travaux cliniques chez Roche et les pièges statistiques issus de l'IRM.",
      topics: ['Âge cérébral', 'Biomarqueurs', 'Riemannien', 'Modèles de fondation'],
      kind: 'Banc d’essai et leçon',
      lesson: 'Lire la leçon',
    },
  },
  {
    title: 'Open Source Projects',
    description:
      'Open-source BCI benchmarks, EEG/neuroimaging toolkits, and community repositories from NeuroTechX and contributors worldwide.',
    eyebrow: 'Build',
    titleStart: 'Open Source ',
    titleHighlight: 'Projects',
    subtitleBefore:
      'Discover the tools powering the next generation of neurotechnology. Add your project by tagging your GitHub repository with ',
    subtitleAfter: '.',
    challengesTitle: 'Open Challenges & Leaderboards',
    challengesLead: 'Benchmarks with sealed test data, where open methods compete on the same footing.',
    prize: 'Prize: ',
    leaderboardAsOf: 'Leaderboard, {asOf}',
    liveLeaderboard: 'Live leaderboard',
    howToEnter: 'Rules and how to enter',
    featuredTitle: 'Featured Projects',
    communityTitle: 'Community Projects',
    originsTitle: 'Where EEG-ExPy and MOABB came from',
    originsBody:
      "EEG-ExPy started as eeg-notebooks, built on Alexandre Barachant's muse-lsl. MOABB was founded by Alexandre Barachant and Vinay Jayaram to make BCI comparisons reproducible. Both projects are open to contributions on GitHub.",
    originsLink: 'Read the history of the projects',
    researchTitle: 'Research & References',
    viewCode: 'View Code',
    visitWebsite: 'Visit Website',
    readArticle: 'Read Article',
    learnMore: 'Learn More',
    nsgkit: {
      description:
        "Run computational neuroscience jobs on SDSC's Neuroscience Gateway (NSG) and NEMAR data, through the portal or the API, for people and AI agents. By Morgan Hough. MIT licence.",
      topics: ['NSG', 'GPU compute', 'NEMAR', 'agents'],
      guide: 'Read the guide',
    },
    sci: {
      description:
        'High-resolution anatomical head models for electromagnetic source imaging and stimulation.',
      topics: ['head-model', 'mri', 'segmentation'],
      kind: 'Resource',
    },
    pieegxr: {
      description:
        'A neural interface for extended reality from community member PiEEG: 16 channels of EEG, EMG and ECG (dual TI ADS1299, 24-bit), facial electrodes and dry electrodes over the visual cortex, for Meta Quest and other headsets. Open-source hardware and software. All-or-nothing Kickstarter campaign until December 31, 2026.',
      topics: ['open hardware', 'EEG', 'VR'],
      kind: 'Kickstarter',
      back: 'Back it on Kickstarter',
    },
    openvibe: {
      description:
        'Software for Brain-Computer Interfaces and Real-Time Neurosciences. A graphical platform for designing BCI scenarios.',
      topics: ['C++', 'Real-Time', 'BCI'],
      kind: 'Platform',
    },
    spd: {
      description:
        'Riemannian dimension reduction for covariance matrices. Essential for advanced BCI signal processing.',
      topics: ['Riemannian', 'Machine Learning', 'BCI'],
    },
    nature: {
      description:
        'A high-bandwidth neuromotor interface offering performant out-of-the-box generalization across people. By Reality Labs at Meta.',
      topics: ['HCI', 'EMG', 'neuromotor'],
      kind: 'Paper',
    },
    braincode: {
      description:
        'A large-scale neuroinformatics platform for data management and sharing. Enables collaborative brain research across Canada.',
      topics: ['Informatics', 'Open Data'],
      kind: 'Platform',
    },
    nerve: {
      name: 'NERVE Program',
      description:
        'Neurotech Entrepreneurship to Validate Emerging Innovations. Supporting neurotech startups and entrepreneurs.',
      topics: ['Entrepreneurship', 'Startup'],
      kind: 'Program',
    },
    dleeg: {
      name: 'Critical Review: Deep Learning for EEG',
      description:
        'An AI-assisted critical review of deep learning for EEG analysis since the landmark NeuroTechX review paper Roy et al. (2019).',
      topics: ['EEG', 'Deep Learning', 'Review'],
      kind: 'Open Review',
    },
    bciWorkshop: {
      name: 'bci-workshop (v2.0)',
      description:
        'Turnkey 2.5-hour hands-on BCI workshop kit for chapters and student clubs: zero-hardware LSL simulation, 18+ EEG boards, alpha neurofeedback, pyRiemann, and Timeflux.',
      topics: ['Workshop', 'LSL', 'pyRiemann', 'Chapters'],
      kind: 'Python · Workshop Kit',
    },
    dlPlayground: {
      name: 'dl-eeg-playground (v2026)',
      description:
        'Low-friction sandbox to train, benchmark, and audit EEG foundation models (LaBraM, REVE, BENDR) against EEGNet and pyRiemann, with FMScope subject-identity leakage and WeightWatcher spectral checks.',
      topics: ['Foundation Models', 'Audit', 'EEG', 'pyRiemann'],
      kind: 'Python · Open Lab',
    },
    dlReview: {
      name: 'Deep Learning for EEG, 2019-2026: A Critical Review',
      description:
        'An AI-assisted critical literature review following up the Roy et al. (2019) systematic review: datasets and evaluation practice, architectures, EEG foundation models, clinical applications and brain-computer interfaces. Open text and code.',
      topics: ['Deep Learning', 'EEG', 'Literature Review', 'Foundation Models'],
      kind: 'Open Review',
      read: 'Read the review',
    },
    timeflux: {
      name: 'Timeflux',
      description:
        'Open-source Python framework for real-time biosignal acquisition and processing (EEG, EMG, ECG), complete with reactive browser UIs and P300 / c-VEP demos.',
      topics: ['Real-Time', 'LSL', 'BCI', 'Python'],
      kind: 'Framework',
    },
    spdlearn: {
      name: 'SPD Learn',
      description:
        'Pure PyTorch library for geometric deep learning on Symmetric Positive Definite covariance matrices (SPDNet, TSMNet, EEGSPDNet) for neural decoding.',
      topics: ['PyTorch', 'Riemannian', 'EEG'],
      kind: 'Library',
    },
    brainAge: {
      name: 'M/EEG Brain-Age Benchmark & Coffeine',
      description:
        'Reusable resting-state M/EEG brain-age benchmark (Engemann, Gramfort, Banville et al., NeuroImage 2022) and the Coffeine covariance toolkit, paired with our lesson covering our ongoing foundation-model benchmark extension on TDBRAIN and HBN, Roche clinical biomarker studies, and statistical pitfalls learned from MRI.',
      topics: ['Brain Age', 'Biomarkers', 'Riemannian', 'Foundation Models'],
      kind: 'Benchmark & Lesson',
      lesson: 'Read the lesson',
    },
  },
);
