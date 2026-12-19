import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against PubMed records, openFDA, and each organization's own site in December 2026.
// "First in Canada" claims are left out because two sites make them with different scope.
export default bilingual<TopicText>(
{
  title: 'MEG portable (OPM-MEG)',
  description: "La magnétoencéphalographie à magnétomètres à pompage optique en bref : ce qui la distingue de la MEG classique, les rencontres, les articles clés, les fabricants, et les outils et jeux de données ouverts.",
  eyebrow: 'Apprendre',
  subtitle: "La magnétoencéphalographie (MEG) mesure les champs magnétiques produits par l'activité des neurones. Les magnétomètres à pompage optique (OPM) sont des capteurs quantiques qui fonctionnent sans refroidissement cryogénique : on les porte dans un casque, près du cuir chevelu, et la personne peut bouger pendant l'enregistrement. Cette page rassemble les rencontres, les articles, les fabricants et les outils ouverts du domaine.",
  overview: {
    title: 'Ce qui change avec les OPM',
    body: [
      "Un casque plutôt qu'un cryostat. La MEG classique utilise des capteurs supraconducteurs (SQUID) refroidis à l'hélium liquide, fixés dans un casque rigide de taille unique. Un système à OPM s'adapte à toutes les tailles de tête, y compris celles des jeunes enfants, et tolère le mouvement.",
      "Le blindage reste nécessaire. Les OPM ne fonctionnent qu'en champ magnétique quasi nul : les systèmes sont installés dans une chambre blindée et ajoutent des bobines qui annulent activement le champ résiduel.",
      "Encore un outil de recherche. En décembre 2026, nous n'avons trouvé aucun système OPM-MEG autorisé pour un usage clinique. Cerca Magnetics et Mag4Health précisent sur leur site que leur système est offert pour la recherche, sans approbation réglementaire. À titre de comparaison, le système à SQUID TRIUX neo de MEGIN détient une autorisation 510(k) de la FDA.",
    ],
    links: [
      { label: 'Notre labo OPM-MEG', href: '/learn/labs/opm-meg' },
      { label: 'Primer, chapitre 3 : autoévaluation', href: '/learn/primer/meg' },
      { label: 'Lettre 510(k) de MEGIN', href: 'https://www.accessdata.fda.gov/cdrh_docs/pdf23/K233985.pdf' },
    ],
  },
  entrySections: [
    {
      title: 'Les rencontres du domaine',
      intro: "Les dernières éditions ont toutes eu lieu en 2026; nous ajouterons les prochaines dès qu'elles seront annoncées.",
      items: [
        {
          name: 'BIOMAG : International Conference on Biomagnetism',
          by: 'Bisannuelle · dernière édition du 23 au 25 août 2026, Pékin',
          text: "La grande conférence bisannuelle sur le biomagnétisme, où se retrouve la communauté de la MEG.",
          links: [{ label: 'BIOMAG 2026', href: 'https://biomag2026.scimeeting.cn/' }],
        },
        {
          name: 'Workshop on Optically Pumped Magnetometers (WOPM)',
          by: 'Dernière édition les 21 et 22 août 2026, Pékin',
          text: "L'atelier consacré aux capteurs eux-mêmes. L'édition de 2026 s'est tenue juste avant BIOMAG, au même endroit; celle de 2025 avait eu lieu à l'Institut Paul Scherrer, en Suisse.",
          links: [
            { label: 'WOPM 2026', href: 'https://biomag2026.scimeeting.cn/en/web/index/31426_2926182' },
            { label: 'WOPM 2025', href: 'https://indico.psi.ch/event/16715/' },
          ],
        },
        {
          name: 'MEG-UKI',
          by: 'Annuelle · dernière édition du 16 au 18 septembre 2026, University of Nottingham',
          text: 'La conférence annuelle de la communauté MEG du Royaume-Uni et de l\'Irlande.',
          links: [{ label: 'MEG-UKI 2026', href: 'https://meguk.ac.uk/meg-uki-2026-nottingham-16th-18th-september/' }],
        },
        {
          name: 'OPM-FLUX toolkit',
          by: 'Formation · dernière édition du 13 au 16 juillet 2026, Oxford',
          text: "Un cours d'analyse de données OPM-MEG avec MNE-Python, donné par le groupe Neuronal Oscillations de l'Université d'Oxford, sur des données FieldLine et Cerca/QuSpin.",
          links: [{ label: 'Édition 2026', href: 'https://meguk.ac.uk/events/fluxtoolkit2026/' }],
        },
      ],
    },
    {
      title: 'Six articles à lire',
      intro: '',
      items: [
        {
          name: 'Moving magnetoencephalography towards real-world applications with a wearable system',
          by: 'Boto et coll., 2018, Nature',
          text: "Le premier système de MEG porté dans un casque, avec annulation du champ, qui enregistre pendant des mouvements naturels.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1038/nature26147' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/29562238/' },
          ],
        },
        {
          name: 'Magnetoencephalography with optically pumped magnetometers (OPM-MEG): the next generation of functional neuroimaging',
          by: 'Brookes et coll., 2022, Trends in Neurosciences',
          text: 'La synthèse de référence sur la technologie et ce qu\'elle promet.',
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1016/j.tins.2022.05.008' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/35779970/' },
          ],
        },
        {
          name: 'A tool for functional brain imaging with lifespan compliance',
          by: 'Hill et coll., 2019, Nature Communications',
          text: "Des enregistrements de haute fidélité chez des tout-petits, des enfants, des adolescents et des adultes avec le même type de système.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1038/s41467-019-12486-x' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/31690797/' },
          ],
        },
        {
          name: 'On-Scalp Optically Pumped Magnetometers versus Cryogenic Magnetoencephalography for Diagnostic Evaluation of Epilepsy in School-aged Children',
          by: 'Feys et coll., 2022, Radiology',
          text: "Chez cinq enfants, 32 OPM ont détecté les décharges épileptiformes avec une amplitude plus élevée que la MEG cryogénique.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1148/radiol.212453' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/35503013/' },
          ],
        },
        {
          name: 'Enabling ambulatory movement in wearable magnetoencephalography with matrix coil active magnetic shielding',
          by: 'Holmes et coll., 2023, NeuroImage',
          text: "Une « bobine matricielle » de 48 bobines qui permet l'imagerie de sources pendant que la personne marche dans la chambre blindée.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1016/j.neuroimage.2023.120157' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37149237/' },
          ],
        },
        {
          name: 'Helium Optically Pumped Magnetometers Can Detect Epileptic Abnormalities as Well as SQUIDs as Shown by Intracerebral Recordings',
          by: 'Badier et coll., 2023, eNeuro',
          text: "Des OPM à hélium 4, qui fonctionnent à température ambiante, comparés à la MEG classique chez un patient, avec un enregistrement intracérébral simultané.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1523/ENEURO.0222-23.2023' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37932045/' },
          ],
        },
      ],
    },
    {
      title: 'Cinq groupes à suivre',
      intro: 'Dont deux au Canada.',
      items: [
        {
          name: 'Matthew Brookes et Elena Boto',
          by: 'University of Nottingham',
          text: "Le groupe qui a mis au point le système de MEG porté comme un casque, permettant de bouger librement pendant l'enregistrement.",
          links: [{ label: 'MEG à Nottingham', href: 'https://www.nottingham.ac.uk/research/beacons-of-excellence/precision-imaging/our-projects/meg/meg.aspx' }],
        },
        {
          name: 'Margot Taylor',
          by: 'The Hospital for Sick Children (SickKids), Toronto',
          text: "Son laboratoire utilise un système OPM-MEG pour tête entière de Cerca Magnetics, installé à SickKids en juillet 2021, pour étudier le développement du cerveau de l'enfant.",
          links: [
            { label: 'Taylor Lab', href: 'https://lab.research.sickkids.ca/mjtaylor/' },
            { label: "L'installation, selon Cerca", href: 'https://www.cercamagnetics.com/articles/sickkids-system-installation' },
          ],
        },
        {
          name: 'Tim Bardouille',
          by: 'Biosignal Lab, Dalhousie University, Halifax',
          text: "Le laboratoire dispose d'un système de 16 capteurs OPM dans un blindage cylindrique, financé par la Fondation canadienne pour l'innovation.",
          links: [{ label: 'Biosignal Lab', href: 'https://dalbiosignallab.github.io/about' }],
        },
        {
          name: 'Read Montague et Brittany Howell',
          by: 'Fralin Biomedical Research Institute at VTC, Virginia Tech',
          text: "Le Human Magnetometry Laboratory, à Roanoke, est l'un des premiers laboratoires de magnétométrie à pompage optique aux États-Unis, conçu pour enregistrer deux personnes qui interagissent face à face. Une subvention des NIH y finance la mesure de l'activité cérébrale pendant des interactions naturelles entre parent et nourrisson.",
          links: [
            { label: "L'annonce du laboratoire (2021)", href: 'https://news.vt.edu/articles/2021/05/virginia-tech-launches--next-generation--human-brain-imaging-lab.html' },
            { label: "L'étude sur les nourrissons (2025)", href: 'https://news.vt.edu/articles/2025/12/research_fralinbiomed_howellmontmeg.html' },
          ],
        },
        {
          name: 'Svenja Knappe',
          by: 'FieldLine et University of Colorado Boulder',
          text: "Cofondatrice de FieldLine, elle travaille depuis plus de 20 ans sur les OPM miniaturisés et les capteurs quantiques microfabriqués.",
          links: [{ label: 'FieldLine', href: 'https://fieldlineinc.com/about/' }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: 'Outils et jeux de données ouverts',
      intro: '',
      items: [
        { name: 'MNE-Python', href: 'https://mne.tools/stable/auto_tutorials/preprocessing/80_opm_processing.html', text: "Un tutoriel sur le prétraitement des données OPM-MEG, à partir d'un jeu de données auditif de UCL." },
        { name: 'FieldTrip', href: 'https://www.fieldtriptoolbox.org/tutorial/sensor/preprocessing_opm/', text: "Des tutoriels OPM sur le prétraitement, le débruitage, le recalage et la conception de casques." },
        { name: 'osl-ephys', href: 'https://github.com/OHBA-analysis/osl-ephys', text: "La boîte à outils d'Oxford pour analyser des données de MEG, d'EEG et d'OPM." },
        { name: 'Fiabilité test-retest du connectome', href: 'https://zenodo.org/records/7525341', text: 'Rier et coll. : dix personnes enregistrées deux fois en OPM-MEG, sous licence CC BY 4.0.' },
        { name: 'Oscillations bêta de 2 à 34 ans', href: 'https://zenodo.org/records/11126593', text: 'Rier et coll. : la trajectoire développementale des oscillations bêta, mesurée avec 192 canaux OPM.' },
        { name: 'FACE-DEC', href: 'https://openneuro.org/datasets/ds005107', text: "Un jeu de données OPM-MEG sur OpenNeuro. Les positions des capteurs y sont approximatives." },
      ],
    },
    {
      title: 'Qui fabrique les capteurs et les systèmes',
      intro: '',
      items: [
        { name: 'Cerca Magnetics', href: 'https://www.cercamagnetics.com/', text: "Une entreprise britannique dont le système se porte comme un casque et s'adapte à toutes les tailles de tête. Offert pour la recherche." },
        { name: 'QuSpin', href: 'https://quspin.com/', text: 'Fabricant américain du capteur OPM à champ nul QZFM et du système OPM-MEG Neuro-1.' },
        { name: 'FieldLine', href: 'https://fieldlineinc.com/', text: 'Une entreprise de Boulder, au Colorado, qui fabrique HEDscan, un appareil de MEG portable et non invasif.' },
        { name: 'Mag4Health', href: 'https://www.mag4health.com/product/', text: "Une entreprise française dont le système utilise des OPM à hélium 4, qui fonctionnent à température ambiante. Offert pour la recherche." },
        { name: 'Magnetic Shields', href: 'https://magneticshields.co.uk/', text: 'Fabricant britannique de blindages magnétiques et de chambres blindées.' },
        { name: 'MEGIN', href: 'https://megin.com/', text: 'À titre de comparaison : le fabricant du système à SQUID TRIUX neo, autorisé par la FDA.' },
      ],
    },
    {
      title: 'Du côté de NeuroTechX',
      intro: '',
      items: [
        { name: 'Labo : explorer un enregistrement OPM-MEG', href: '/learn/labs/opm-meg', text: "Regardez la réponse auditive mesurée par des magnétomètres posés sur la tête et l'effet d'une étape de nettoyage propre aux OPM." },
        { name: 'Primer, chapitre 3', href: '/learn/primer/meg', text: 'Le chapitre du Neurotech Primer sur la MEG, avec une autoévaluation.' },
        { name: 'Événements', href: '/events', text: 'Les rencontres à venir en neurotechnologie.' },
        { name: 'Glossaire', href: '/glossary', text: 'MEG, OPM, SQUID et les autres sigles, expliqués en une phrase.' },
      ],
    },
  ],
  missing: 'Il manque quelque chose? Écrivez à',
},
{
  title: 'Wearable MEG (OPM-MEG)',
  description: 'Magnetoencephalography with optically pumped magnetometers at a glance: how it differs from conventional MEG, the meetings, the key papers, the makers, and open tools and datasets.',
  eyebrow: 'Learn',
  subtitle: 'Magnetoencephalography (MEG) measures the magnetic fields produced by neural activity. Optically pumped magnetometers (OPMs) are quantum sensors that work without cryogenic cooling: they are worn in a helmet, close to the scalp, and the person can move during the recording. This page collects the field\'s meetings, papers, makers and open tools.',
  overview: {
    title: 'What changes with OPMs',
    body: [
      'A helmet instead of a cryostat. Conventional MEG uses superconducting sensors (SQUIDs) cooled with liquid helium and fixed in a rigid, one-size helmet. An OPM system adapts to any head size, including young children, and tolerates movement.',
      'Shielding is still needed. OPMs only work in a near-zero magnetic field, so systems sit inside a shielded room and add coils that actively cancel the remaining field.',
      'Still a research tool. As of December 2026 we found no OPM-MEG system cleared for clinical use. Cerca Magnetics and Mag4Health state on their sites that their systems are offered for research, without regulatory approval. For comparison, MEGIN\'s SQUID-based TRIUX neo holds an FDA 510(k) clearance.',
    ],
    links: [
      { label: 'Our OPM-MEG lab', href: '/learn/labs/opm-meg' },
      { label: 'Primer chapter 3: self-check', href: '/learn/primer/meg' },
      { label: 'MEGIN 510(k) letter', href: 'https://www.accessdata.fda.gov/cdrh_docs/pdf23/K233985.pdf' },
    ],
  },
  entrySections: [
    {
      title: 'Where the field meets',
      intro: 'The latest editions all took place in 2026; we will add the next ones when they are announced.',
      items: [
        {
          name: 'BIOMAG: International Conference on Biomagnetism',
          by: 'Biennial · latest edition August 23–25, 2026, Beijing',
          text: 'The main biennial conference on biomagnetism, where the MEG community gathers.',
          links: [{ label: 'BIOMAG 2026', href: 'https://biomag2026.scimeeting.cn/' }],
        },
        {
          name: 'Workshop on Optically Pumped Magnetometers (WOPM)',
          by: 'Latest edition August 21–22, 2026, Beijing',
          text: 'The workshop on the sensors themselves. The 2026 edition was held just before BIOMAG at the same venue; the 2025 edition was at the Paul Scherrer Institute in Switzerland.',
          links: [
            { label: 'WOPM 2026', href: 'https://biomag2026.scimeeting.cn/en/web/index/31426_2926182' },
            { label: 'WOPM 2025', href: 'https://indico.psi.ch/event/16715/' },
          ],
        },
        {
          name: 'MEG-UKI',
          by: 'Annual · latest edition September 16–18, 2026, University of Nottingham',
          text: 'The annual conference of the MEG community in the United Kingdom and Ireland.',
          links: [{ label: 'MEG-UKI 2026', href: 'https://meguk.ac.uk/meg-uki-2026-nottingham-16th-18th-september/' }],
        },
        {
          name: 'OPM-FLUX toolkit',
          by: 'Training · latest edition July 13–16, 2026, Oxford',
          text: 'A course on analysing OPM-MEG data with MNE-Python, taught by the Neuronal Oscillations group at the University of Oxford, using FieldLine and Cerca/QuSpin data.',
          links: [{ label: '2026 edition', href: 'https://meguk.ac.uk/events/fluxtoolkit2026/' }],
        },
      ],
    },
    {
      title: 'Six papers to read',
      intro: '',
      items: [
        {
          name: 'Moving magnetoencephalography towards real-world applications with a wearable system',
          by: 'Boto et al., 2018, Nature',
          text: 'The first MEG system worn in a helmet, with field nulling, recording during natural movement.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1038/nature26147' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/29562238/' },
          ],
        },
        {
          name: 'Magnetoencephalography with optically pumped magnetometers (OPM-MEG): the next generation of functional neuroimaging',
          by: 'Brookes et al., 2022, Trends in Neurosciences',
          text: 'The reference review of the technology and what it promises.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1016/j.tins.2022.05.008' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/35779970/' },
          ],
        },
        {
          name: 'A tool for functional brain imaging with lifespan compliance',
          by: 'Hill et al., 2019, Nature Communications',
          text: 'High-fidelity recordings in toddlers, children, teenagers and adults with the same kind of system.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1038/s41467-019-12486-x' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/31690797/' },
          ],
        },
        {
          name: 'On-Scalp Optically Pumped Magnetometers versus Cryogenic Magnetoencephalography for Diagnostic Evaluation of Epilepsy in School-aged Children',
          by: 'Feys et al., 2022, Radiology',
          text: 'In five children, 32 OPMs detected epileptiform discharges with higher amplitude than cryogenic MEG.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1148/radiol.212453' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/35503013/' },
          ],
        },
        {
          name: 'Enabling ambulatory movement in wearable magnetoencephalography with matrix coil active magnetic shielding',
          by: 'Holmes et al., 2023, NeuroImage',
          text: 'A 48-coil "matrix coil" that allows source imaging while the person walks around the shielded room.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1016/j.neuroimage.2023.120157' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37149237/' },
          ],
        },
        {
          name: 'Helium Optically Pumped Magnetometers Can Detect Epileptic Abnormalities as Well as SQUIDs as Shown by Intracerebral Recordings',
          by: 'Badier et al., 2023, eNeuro',
          text: 'Helium-4 OPMs, which run at room temperature, compared with conventional MEG in one patient, with simultaneous intracerebral recording.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1523/ENEURO.0222-23.2023' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37932045/' },
          ],
        },
      ],
    },
    {
      title: 'Five groups to follow',
      intro: 'Two of them in Canada.',
      items: [
        {
          name: 'Matthew Brookes and Elena Boto',
          by: 'University of Nottingham',
          text: 'The group that developed the MEG system worn like a helmet, allowing free movement during the recording.',
          links: [{ label: 'MEG at Nottingham', href: 'https://www.nottingham.ac.uk/research/beacons-of-excellence/precision-imaging/our-projects/meg/meg.aspx' }],
        },
        {
          name: 'Margot Taylor',
          by: 'The Hospital for Sick Children (SickKids), Toronto',
          text: 'Her lab uses a whole-head OPM-MEG system from Cerca Magnetics, installed at SickKids in July 2021, to study brain development in children.',
          links: [
            { label: 'Taylor Lab', href: 'https://lab.research.sickkids.ca/mjtaylor/' },
            { label: 'The installation, per Cerca', href: 'https://www.cercamagnetics.com/articles/sickkids-system-installation' },
          ],
        },
        {
          name: 'Tim Bardouille',
          by: 'Biosignal Lab, Dalhousie University, Halifax',
          text: 'The lab has a 16-sensor OPM system in a cylindrical shield, funded by the Canada Foundation for Innovation.',
          links: [{ label: 'Biosignal Lab', href: 'https://dalbiosignallab.github.io/about' }],
        },
        {
          name: 'Read Montague and Brittany Howell',
          by: 'Fralin Biomedical Research Institute at VTC, Virginia Tech',
          text: "The Human Magnetometry Laboratory in Roanoke is one of the first optically pumped magnetometry laboratories in the United States, built to record two people interacting face to face. An NIH grant funds its work on measuring brain activity during natural parent-infant interactions.",
          links: [
            { label: 'The lab announcement (2021)', href: 'https://news.vt.edu/articles/2021/05/virginia-tech-launches--next-generation--human-brain-imaging-lab.html' },
            { label: 'The infant study (2025)', href: 'https://news.vt.edu/articles/2025/12/research_fralinbiomed_howellmontmeg.html' },
          ],
        },
        {
          name: 'Svenja Knappe',
          by: 'FieldLine and University of Colorado Boulder',
          text: 'A co-founder of FieldLine who has worked on miniaturized OPMs and microfabricated quantum sensors for over 20 years.',
          links: [{ label: 'FieldLine', href: 'https://fieldlineinc.com/about/' }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: 'Open tools and datasets',
      intro: '',
      items: [
        { name: 'MNE-Python', href: 'https://mne.tools/stable/auto_tutorials/preprocessing/80_opm_processing.html', text: 'A tutorial on preprocessing OPM-MEG data, using an auditory dataset from UCL.' },
        { name: 'FieldTrip', href: 'https://www.fieldtriptoolbox.org/tutorial/sensor/preprocessing_opm/', text: 'OPM tutorials on preprocessing, denoising, coregistration and helmet design.' },
        { name: 'osl-ephys', href: 'https://github.com/OHBA-analysis/osl-ephys', text: 'The Oxford toolbox for analysing MEG, EEG and OPM data.' },
        { name: 'Test-retest reliability of the connectome', href: 'https://zenodo.org/records/7525341', text: 'Rier et al.: ten people recorded twice with OPM-MEG, under a CC BY 4.0 licence.' },
        { name: 'Beta oscillations from age 2 to 34', href: 'https://zenodo.org/records/11126593', text: 'Rier et al.: the developmental trajectory of beta oscillations, measured with 192 OPM channels.' },
        { name: 'FACE-DEC', href: 'https://openneuro.org/datasets/ds005107', text: 'An OPM-MEG dataset on OpenNeuro. Its sensor positions are approximate.' },
      ],
    },
    {
      title: 'Who makes the sensors and systems',
      intro: '',
      items: [
        { name: 'Cerca Magnetics', href: 'https://www.cercamagnetics.com/', text: 'A British company whose system is worn like a helmet and adapts to any head size. Offered for research.' },
        { name: 'QuSpin', href: 'https://quspin.com/', text: 'American maker of the QZFM zero-field OPM sensor and the Neuro-1 OPM-MEG system.' },
        { name: 'FieldLine', href: 'https://fieldlineinc.com/', text: 'A company in Boulder, Colorado that makes HEDscan, a non-invasive, wearable MEG device.' },
        { name: 'Mag4Health', href: 'https://www.mag4health.com/product/', text: 'A French company whose system uses helium-4 OPMs, which run at room temperature. Offered for research.' },
        { name: 'Magnetic Shields', href: 'https://magneticshields.co.uk/', text: 'British maker of magnetic shielding and shielded rooms.' },
        { name: 'MEGIN', href: 'https://megin.com/', text: 'For comparison: the maker of the SQUID-based TRIUX neo, which is FDA-cleared.' },
      ],
    },
    {
      title: 'From NeuroTechX',
      intro: '',
      items: [
        { name: 'Lab: explore an OPM-MEG recording', href: '/learn/labs/opm-meg', text: 'Look at the auditory response measured by magnetometers worn on the head and the effect of one OPM-specific cleanup step.' },
        { name: 'Primer chapter 3', href: '/learn/primer/meg', text: 'The Neurotech Primer chapter on MEG, with a self-check.' },
        { name: 'Events', href: '/events', text: 'Upcoming neurotechnology meetings.' },
        { name: 'Glossary', href: '/glossary', text: 'MEG, OPM, SQUID and the other acronyms, each explained in a sentence.' },
      ],
    },
  ],
  missing: 'Something missing? Write to',
},
);
