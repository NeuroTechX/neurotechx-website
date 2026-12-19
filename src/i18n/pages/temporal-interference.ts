import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against PubMed records, openFDA and each organization's own site in December 2026.
// The critical papers are listed beside the positive results on purpose.
export default bilingual<TopicText>(
{
  title: "Stimulation par interférence temporelle",
  description: "L'interférence temporelle en bref : le principe, ce qui reste débattu, les rencontres, les articles clés, les appareils de recherche et les outils ouverts de modélisation.",
  eyebrow: "Apprendre",
  subtitle: "La stimulation par interférence temporelle (TI, ou tTIS) est une forme de stimulation électrique transcrânienne qui vise des structures profondes du cerveau sans chirurgie. Elle est encore expérimentale. Cette page rassemble le principe, les critiques, les rencontres, les articles et les outils ouverts du domaine.",
  overview: {
    title: "Le principe, et ce qui reste débattu",
    body: [
      "Le principe. On applique sur le cuir chevelu plusieurs courants de haute fréquence, de l'ordre du kilohertz, trop rapides pour faire décharger les neurones. Leurs fréquences diffèrent légèrement : là où les champs se croisent, leur interférence produit une enveloppe lente, à la fréquence de la différence, à laquelle les neurones peuvent répondre.",
      "Ce qui reste débattu. Une étude de modélisation a estimé les champs atteints dans les cibles profondes chez l'humain à environ 0,24 à 0,37 V/m, trop faibles pour une stimulation directe. Une analyse biophysique soutient que l'effet repose sur le même mécanisme que le bloc de conduction à haute fréquence, qui peut toucher les tissus hors cible. Des enregistrements chez le primate montrent qu'elle perturbe le moment des potentiels d'action, et leurs auteurs l'estiment 80 % plus faible que les autres formes de stimulation non invasive.",
      "Où en est la réglementation. En décembre 2026, nous n'avons trouvé aucun appareil d'interférence temporelle autorisé pour un usage clinique dans les bases 510(k) et PMA de la FDA. Les registres européens et chinois n'ont pas été consultés. Les fabricants décrivent leurs systèmes comme expérimentaux ou destinés à la recherche.",
    ],
    links: [
      { label: "Notre labo de neuromodulation", href: "/learn/labs/neuromodulation" },
      { label: "Primer, chapitre 8 : autoévaluation", href: "/learn/primer/tes" },
      { label: "Modélisation des champs (Rampersad et coll., 2019)", href: "https://pubmed.ncbi.nlm.nih.gov/31473351/" },
      { label: "Enregistrements chez le primate (Vieira et coll., 2024)", href: "https://pubmed.ncbi.nlm.nih.gov/38811618/" },
    ],
  },
  entrySections: [
    {
      title: "Les rencontres du domaine",
      intro: "",
      items: [
        {
          name: "7th International Brain Stimulation Conference",
          by: "Elsevier · 21 au 24 février 2027 · Lyon",
          text: "L'interférence temporelle figure parmi les thèmes du programme, et deux ateliers de fabricants y sont consacrés.",
          links: [{ label: "Programme", href: "https://www.elsevier.com/events/conferences/all/international-brain-stimulation-conference/program" }],
        },
        {
          name: "SfN TI Brain Stimulation Training Workshop",
          by: "UK Dementia Research Institute · 13 novembre 2026 · Washington",
          text: "Un atelier de formation tenu en marge de la rencontre de la Society for Neuroscience, organisé entre autres par Nir Grossman, Adam Williamson, Friedhelm Hummel et Ines Violante. Aucune suite n'est annoncée pour l'instant.",
          links: [{ label: "Page de l'atelier", href: "https://www.imperial.ac.uk/dementia-research-institute/events/sfn-ti-brain-stimulation-training-workshop/" }],
        },
        {
          name: "International Meeting on Temporal Interference Brain Stimulation",
          by: "UK Dementia Research Institute · 25 et 26 septembre 2024 · Londres",
          text: "Un atelier de deux jours consacré à la technique, dont les enregistrements des exposés sont en ligne.",
          links: [{ label: "Page de la rencontre", href: "https://www.imperial.ac.uk/dementia-research-institute/events/international-meeting-on-temporal-interference-brain-stimulation/" }],
        },
        {
          name: "NYC Neuromodulation Conference",
          by: "Neuromodec · dernière édition du 30 juillet au 3 août 2026, City College of New York",
          text: "La conférence de Neuromodec sur la neuromodulation. L'édition de 2027 n'est pas encore annoncée.",
          links: [{ label: "Édition 2026", href: "https://neuromodec.org/2026-nyc-neuromodulation-conference/" }],
        },
      ],
    },
    {
      title: "Huit articles à lire",
      intro: "Les résultats, les critiques, la sécurité et les premières études cliniques.",
      items: [
        {
          name: "Noninvasive Deep Brain Stimulation via Temporally Interfering Electric Fields",
          by: "Grossman et coll., 2017, Cell",
          text: "L'article fondateur : chez la souris, la stimulation de l'hippocampe sans recruter le cortex situé au-dessus.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1016/j.cell.2017.05.024" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/28575667/" },
          ],
        },
        {
          name: "Non-invasive temporal interference electrical stimulation of the human hippocampus",
          by: "Violante et coll., 2023, Nature Neuroscience",
          text: "Des mesures sur cadavre et de l'IRMf montrent une modulation focale de l'hippocampe chez l'humain, avec une meilleure exactitude de la mémoire épisodique.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1038/s41593-023-01456-8" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/37857775/" },
          ],
        },
        {
          name: "Noninvasive theta-burst stimulation of the human striatum enhances striatal activity and motor skill learning",
          by: "Wessel et coll., 2023, Nature Neuroscience",
          text: "La stimulation du striatum a augmenté son activité et la performance motrice, surtout chez les personnes âgées.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1038/s41593-023-01457-7" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/37857774/" },
          ],
        },
        {
          name: "Biophysics of Temporal Interference Stimulation",
          by: "Mirzakhalili et coll., 2020, Cell Systems",
          text: "La critique biophysique : l'effet exigerait une rectification par les canaux ioniques, le mécanisme même du bloc de conduction à haute fréquence dans les tissus hors cible.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1016/j.cels.2020.10.004" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/33157010/" },
          ],
        },
        {
          name: "Recommendations for the Safe Application of Temporal Interference Stimulation in the Human Brain",
          by: "Cassarà et coll., 2025, Bioelectromagnetics (deux parties)",
          text: "Des seuils de courant selon la fréquence, tirés de simulations d'exposition comparées à la tACS et à la stimulation cérébrale profonde.",
          links: [
            { label: "Partie I", href: "https://doi.org/10.1002/bem.22542" },
            { label: "Partie II", href: "https://doi.org/10.1002/bem.22536" },
          ],
        },
        {
          name: "Human applications of transcranial temporal interference stimulation: A systematic review",
          by: "Demchenko et coll., 2025, Brain Stimulation",
          text: "Une revue systématique de 20 études publiées chez l'humain, totalisant 820 participants, avec des effets indésirables légers.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1016/j.brs.2025.10.023" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/41167554/" },
          ],
        },
        {
          name: "Transcranial Temporal Interference Stimulation of the Right Globus Pallidus in Parkinson's Disease",
          by: "Yang et coll., 2025, Movement Disorders",
          text: "Une première étude clinique contrôlée par simulacre : chez 12 patients, le score moteur MDS-UPDRS-III a baissé de 6,64 points.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1002/mds.29967" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/39133053/" },
          ],
        },
        {
          name: "Temporal interference stimulation for deep brain neuromodulation in humans",
          by: "Vassiliadis et coll., 2026, Nature Biomedical Engineering",
          text: "Une synthèse récente de la technique chez l'humain.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1038/s41551-026-01665-z" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/42157014/" },
          ],
        },
      ],
    },
    {
      title: "Quatre chercheurs à suivre",
      intro: "",
      items: [
        {
          name: "Nir Grossman",
          by: "Imperial College London et UK Dementia Research Institute",
          text: "Premier auteur de l'article de 2017. Son laboratoire a trouvé une stratégie de stimulation profonde non invasive par l'interférence temporelle de champs électriques de l'ordre du kilohertz.",
          links: [{ label: "Grossman Lab", href: "https://www.ukdri.ac.uk/labs/grossman-lab" }],
        },
        {
          name: "Friedhelm Hummel",
          by: "École polytechnique fédérale de Lausanne (EPFL)",
          text: "Son laboratoire applique la technique chez l'humain, du striatum à l'hippocampe, où elle a amélioré la performance dans une tâche de navigation.",
          links: [{ label: "Hummel Lab", href: "https://www.epfl.ch/labs/hummel-lab/" }],
        },
        {
          name: "Adam Williamson",
          by: "International Clinical Research Center, Hôpital universitaire Sainte-Anne de Brno",
          text: "Son équipe étudie l'interférence temporelle non invasive comme nouvelle approche de neuromodulation pour traiter l'épilepsie.",
          links: [{ label: "Page de l'équipe", href: "https://www.fnusa-icrc.org/?p=9047" }],
        },
        {
          name: "Ines Violante",
          by: "King's College London",
          text: "Première auteure de l'étude de 2023 sur l'hippocampe humain, menée alors à l'University of Surrey. Elle est aujourd'hui maître de conférences en génie de la santé.",
          links: [{ label: "Page à King's", href: "https://www.kcl.ac.uk/people/ines-violante" }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Outils ouverts de modélisation",
      intro: "Comme le maximum de l'enveloppe dépend de l'anatomie, on simule les champs dans un modèle de la tête avant de placer les électrodes.",
      items: [
        { name: "SimNIBS", href: "https://simnibs.github.io/simnibs/build/html/tutorial/tes_flex_opt.html", text: "Le logiciel libre de simulation des champs électriques, avec un exemple d'optimisation de la focalité de l'interférence temporelle." },
        { name: "TI-Toolbox", href: "https://github.com/idossha/TI-Toolbox", text: "Une chaîne complète pour l'interférence temporelle, bâtie sur SimNIBS et FreeSurfer dans Docker, par Ido Haber à UW-Madison." },
        { name: "ROAST", href: "https://github.com/andypotatohy/roast", text: "Un simulateur ouvert de stimulation électrique transcrânienne. Sa documentation ne traite pas de l'interférence temporelle en particulier." },
        { name: "TIP Research", href: "https://itis.swiss/tools-and-systems/ti-planning/overview", text: "La plateforme en ligne de la fondation IT'IS pour planifier et optimiser des protocoles. L'accès est réservé aux groupes du programme d'adoption précoce de TI Solutions." },
      ],
    },
    {
      title: "Qui fabrique les appareils de recherche",
      intro: "",
      items: [
        { name: "TI Solutions", href: "https://temporalinterference.com/", text: "Une entreprise de Zurich qui fabrique TIBS-R, un système d'interférence temporelle pour la recherche et les études cliniques, qu'elle décrit comme expérimental." },
        { name: "Fondation IT'IS", href: "http://itis.swiss/who-we-are", text: "Une fondation de recherche indépendante et sans but lucratif, à l'origine des outils de planification." },
        { name: "Soterix Medical", href: "https://www.soterixmedical.com/research/interferential-stimulation", text: "Fabricant d'un système de neuromodulation par interférence, étiqueté comme dispositif expérimental." },
        { name: "neurocare (neuroConn)", href: "https://neurocaregroup.com/dc_stimulator_mc", text: "Le DC-STIMULATOR MC est un stimulateur destiné à la recherche scientifique, qui compte l'interférence temporelle parmi ses usages." },
        { name: "Brainbox", href: "https://brainbox-neuro.com/techniques/temporal-interference", text: "Distributeur d'équipement de stimulation pour la recherche, avec une page sur la technique." },
        { name: "Neuroelectrics", href: "https://neuroelectrics.com/_files/ugd/308858_8c34ffbfe4494e43943038bcf85aab23.pdf", text: "La fiche technique du Starstim mentionne l'interférence temporelle parmi les modes de stimulation." },
      ],
    },
    {
      title: "Du côté de NeuroTechX",
      intro: "",
      items: [
        { name: "Labo de neuromodulation", href: "/learn/labs/neuromodulation", text: "Essayez l'interférence temporelle dans un modèle de tête réel et comparez-la à la TMS, à la tES et aux ultrasons focalisés." },
        { name: "Leçon : sécurité de la stimulation cérébrale", href: "/learn/brain-stimulation-safety", text: "Ce qu'il faut savoir avant de stimuler." },
        { name: "Primer, chapitre 8", href: "/learn/primer/tes", text: "Le chapitre du Neurotech Primer sur la stimulation électrique transcrânienne, avec une autoévaluation." },
        { name: "Ultrasons focalisés", href: "/focused-ultrasound", text: "L'autre façon d'atteindre des cibles profondes sans chirurgie." },
        { name: "SCP adaptative", href: "/adaptive-dbs", text: "La voie implantée, pour comparaison." },
      ],
    },
  ],
  missing: "Il manque quelque chose? Écrivez à",
},
{
  title: "Temporal interference stimulation",
  description: "Temporal interference at a glance: the principle, what is still debated, the meetings, the key papers, the research devices and the open modelling tools.",
  eyebrow: "Learn",
  subtitle: "Temporal interference stimulation (TI, or tTIS) is a form of transcranial electrical stimulation that aims at deep brain structures without surgery. It is still experimental. This page collects the principle, the criticisms, the meetings, the papers and the open tools.",
  overview: {
    title: "The principle, and what is still debated",
    body: [
      "The principle. Several high-frequency currents, in the kilohertz range and too fast to make neurons fire, are applied to the scalp. Their frequencies differ slightly: where the fields cross, their interference produces a slow envelope at the difference frequency, which neurons can respond to.",
      "What is still debated. A modelling study estimated the fields reached in deep targets in humans at about 0.24 to 0.37 V/m, too low for direct stimulation. A biophysical analysis argues that the effect relies on the same mechanism as high-frequency conduction block, which can affect off-target tissue. Recordings in primates show that it disrupts the timing of spikes, and their authors estimate it to be 80% weaker than other forms of non-invasive stimulation.",
      "Where regulation stands. As of December 2026 we found no temporal interference device cleared for clinical use in the FDA's 510(k) and PMA databases. European and Chinese registers were not searched. The makers describe their systems as investigational or for research.",
    ],
    links: [
      { label: "Our neuromodulation lab", href: "/learn/labs/neuromodulation" },
      { label: "Primer chapter 8: self-check", href: "/learn/primer/tes" },
      { label: "Field modelling (Rampersad et al., 2019)", href: "https://pubmed.ncbi.nlm.nih.gov/31473351/" },
      { label: "Primate recordings (Vieira et al., 2024)", href: "https://pubmed.ncbi.nlm.nih.gov/38811618/" },
    ],
  },
  entrySections: [
    {
      title: "Where the field meets",
      intro: "",
      items: [
        {
          name: "7th International Brain Stimulation Conference",
          by: "Elsevier · February 21–24, 2027 · Lyon",
          text: "Temporal interference is one of the programme topics, and two maker workshops are devoted to it.",
          links: [{ label: "Programme", href: "https://www.elsevier.com/events/conferences/all/international-brain-stimulation-conference/program" }],
        },
        {
          name: "SfN TI Brain Stimulation Training Workshop",
          by: "UK Dementia Research Institute · November 13, 2026 · Washington, DC",
          text: "A training workshop held alongside the Society for Neuroscience meeting, organised by Nir Grossman, Adam Williamson, Friedhelm Hummel, Ines Violante and others. No follow-up is announced yet.",
          links: [{ label: "Workshop page", href: "https://www.imperial.ac.uk/dementia-research-institute/events/sfn-ti-brain-stimulation-training-workshop/" }],
        },
        {
          name: "International Meeting on Temporal Interference Brain Stimulation",
          by: "UK Dementia Research Institute · September 25–26, 2024 · London",
          text: "A two-day workshop devoted to the technique, with talk recordings online.",
          links: [{ label: "Meeting page", href: "https://www.imperial.ac.uk/dementia-research-institute/events/international-meeting-on-temporal-interference-brain-stimulation/" }],
        },
        {
          name: "NYC Neuromodulation Conference",
          by: "Neuromodec · latest edition July 30 to August 3, 2026, City College of New York",
          text: "Neuromodec's conference on neuromodulation. The 2027 edition is not announced yet.",
          links: [{ label: "2026 edition", href: "https://neuromodec.org/2026-nyc-neuromodulation-conference/" }],
        },
      ],
    },
    {
      title: "Eight papers to read",
      intro: "The results, the criticisms, safety and the first clinical studies.",
      items: [
        {
          name: "Noninvasive Deep Brain Stimulation via Temporally Interfering Electric Fields",
          by: "Grossman et al., 2017, Cell",
          text: "The founding paper: in mice, stimulation of the hippocampus without recruiting the cortex above it.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1016/j.cell.2017.05.024" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/28575667/" },
          ],
        },
        {
          name: "Non-invasive temporal interference electrical stimulation of the human hippocampus",
          by: "Violante et al., 2023, Nature Neuroscience",
          text: "Cadaver measurements and fMRI show focal modulation of the hippocampus in humans, with better episodic memory accuracy.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1038/s41593-023-01456-8" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/37857775/" },
          ],
        },
        {
          name: "Noninvasive theta-burst stimulation of the human striatum enhances striatal activity and motor skill learning",
          by: "Wessel et al., 2023, Nature Neuroscience",
          text: "Stimulation of the striatum raised its activity and motor performance, especially in older adults.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1038/s41593-023-01457-7" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/37857774/" },
          ],
        },
        {
          name: "Biophysics of Temporal Interference Stimulation",
          by: "Mirzakhalili et al., 2020, Cell Systems",
          text: "The biophysical critique: the effect would require rectification by ion channels, the same mechanism behind high-frequency conduction block in off-target tissue.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1016/j.cels.2020.10.004" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/33157010/" },
          ],
        },
        {
          name: "Recommendations for the Safe Application of Temporal Interference Stimulation in the Human Brain",
          by: "Cassarà et al., 2025, Bioelectromagnetics (two parts)",
          text: "Frequency-dependent current thresholds, derived from exposure simulations matched against tACS and deep brain stimulation.",
          links: [
            { label: "Part I", href: "https://doi.org/10.1002/bem.22542" },
            { label: "Part II", href: "https://doi.org/10.1002/bem.22536" },
          ],
        },
        {
          name: "Human applications of transcranial temporal interference stimulation: A systematic review",
          by: "Demchenko et al., 2025, Brain Stimulation",
          text: "A systematic review of 20 published human studies with 820 participants in total, reporting mild adverse events.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1016/j.brs.2025.10.023" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/41167554/" },
          ],
        },
        {
          name: "Transcranial Temporal Interference Stimulation of the Right Globus Pallidus in Parkinson's Disease",
          by: "Yang et al., 2025, Movement Disorders",
          text: "An early sham-controlled clinical study: in 12 patients, the MDS-UPDRS-III motor score fell by 6.64 points.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1002/mds.29967" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/39133053/" },
          ],
        },
        {
          name: "Temporal interference stimulation for deep brain neuromodulation in humans",
          by: "Vassiliadis et al., 2026, Nature Biomedical Engineering",
          text: "A recent review of the technique in humans.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1038/s41551-026-01665-z" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/42157014/" },
          ],
        },
      ],
    },
    {
      title: "Four researchers to follow",
      intro: "",
      items: [
        {
          name: "Nir Grossman",
          by: "Imperial College London and UK Dementia Research Institute",
          text: "First author of the 2017 paper. His lab found a strategy for non-invasive deep stimulation by temporal interference of kilohertz electric fields.",
          links: [{ label: "Grossman Lab", href: "https://www.ukdri.ac.uk/labs/grossman-lab" }],
        },
        {
          name: "Friedhelm Hummel",
          by: "École polytechnique fédérale de Lausanne (EPFL)",
          text: "His lab applies the technique in humans, from the striatum to the hippocampus, where it improved performance in a navigation task.",
          links: [{ label: "Hummel Lab", href: "https://www.epfl.ch/labs/hummel-lab/" }],
        },
        {
          name: "Adam Williamson",
          by: "International Clinical Research Center, St. Anne's University Hospital Brno",
          text: "His team studies non-invasive temporal interference stimulation as a new neuromodulation approach for treating epilepsy.",
          links: [{ label: "Team page", href: "https://www.fnusa-icrc.org/?p=9047" }],
        },
        {
          name: "Ines Violante",
          by: "King's College London",
          text: "First author of the 2023 study of the human hippocampus, carried out while at the University of Surrey. She is now a senior lecturer in healthcare engineering.",
          links: [{ label: "King's profile", href: "https://www.kcl.ac.uk/people/ines-violante" }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Open modelling tools",
      intro: "Because the peak of the envelope depends on anatomy, the fields are simulated in a head model before the electrodes are placed.",
      items: [
        { name: "SimNIBS", href: "https://simnibs.github.io/simnibs/build/html/tutorial/tes_flex_opt.html", text: "The open-source electric field simulator, with an example on optimizing the focality of temporal interference." },
        { name: "TI-Toolbox", href: "https://github.com/idossha/TI-Toolbox", text: "An end-to-end temporal interference pipeline built on SimNIBS and FreeSurfer in Docker, by Ido Haber at UW-Madison." },
        { name: "ROAST", href: "https://github.com/andypotatohy/roast", text: "An open simulator for transcranial electrical stimulation. Its documentation does not cover temporal interference specifically." },
        { name: "TIP Research", href: "https://itis.swiss/tools-and-systems/ti-planning/overview", text: "The IT'IS Foundation's online platform for planning and optimizing protocols. Access is limited to groups in TI Solutions' Early Adopter Program." },
      ],
    },
    {
      title: "Who makes the research devices",
      intro: "",
      items: [
        { name: "TI Solutions", href: "https://temporalinterference.com/", text: "A Zurich company that makes TIBS-R, a temporal interference system for research and clinical studies, which it describes as investigational." },
        { name: "IT'IS Foundation", href: "http://itis.swiss/who-we-are", text: "An independent, nonprofit research foundation, and the source of the planning tools." },
        { name: "Soterix Medical", href: "https://www.soterixmedical.com/research/interferential-stimulation", text: "Maker of an interferential neuromodulation system, labelled as an investigational device." },
        { name: "neurocare (neuroConn)", href: "https://neurocaregroup.com/dc_stimulator_mc", text: "The DC-STIMULATOR MC is a stimulator for scientific research, with temporal interference among its listed uses." },
        { name: "Brainbox", href: "https://brainbox-neuro.com/techniques/temporal-interference", text: "A distributor of research stimulation equipment, with a page on the technique." },
        { name: "Neuroelectrics", href: "https://neuroelectrics.com/_files/ugd/308858_8c34ffbfe4494e43943038bcf85aab23.pdf", text: "The Starstim specification sheet lists temporal interference among its stimulation modes." },
      ],
    },
    {
      title: "From NeuroTechX",
      intro: "",
      items: [
        { name: "Neuromodulation lab", href: "/learn/labs/neuromodulation", text: "Try temporal interference in a real head model and compare it with TMS, tES and focused ultrasound." },
        { name: "Lesson: brain stimulation safety", href: "/learn/brain-stimulation-safety", text: "What to know before stimulating." },
        { name: "Primer chapter 8", href: "/learn/primer/tes", text: "The Neurotech Primer chapter on transcranial electrical stimulation, with a self-check." },
        { name: "Focused ultrasound", href: "/focused-ultrasound", text: "The other way to reach deep targets without surgery." },
        { name: "Adaptive DBS", href: "/adaptive-dbs", text: "The implanted route, for comparison." },
      ],
    },
  ],
  missing: "Something missing? Write to",
},
);
