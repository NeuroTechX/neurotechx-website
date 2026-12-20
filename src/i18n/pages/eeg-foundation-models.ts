import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against arXiv abstracts, conference pages and each project's or organization's own
// site in December 2026. Findings are paraphrased from the authors' abstracts.
export default bilingual<TopicText>(
{
  title: "Modèles de fondation pour l'EEG",
  description: "Les modèles de fondation pour l'EEG en bref : les modèles, ce que disent les bancs d'essai indépendants, les données et outils ouverts, les entreprises, les rencontres de 2027 et le Canada.",
  eyebrow: "Apprendre",
  subtitle: "Un modèle de fondation pour l'EEG est préentraîné sur de grandes quantités d'enregistrements sans étiquettes, puis adapté à des tâches précises : stades du sommeil, détection de crises, imagerie motrice. Les modèles se multiplient depuis 2023, et les bancs d'essai qui les comparent aux petits modèles spécialisés aussi. Cette page présente les deux.",
  overview: {
    title: "Ce qu'il faut savoir",
    body: [
      "L'idée. Les données EEG étiquetées sont rares et chaque jeu de données a son montage d'électrodes. Le préentraînement autosupervisé, le plus souvent par reconstruction de segments masqués, vise un modèle unique qu'on adapte ensuite avec peu d'exemples. BENDR, publié en 2021 à l'Université de Toronto, a été l'un des premiers à le tenter sur l'EEG brut.",
      "L'échelle. LaBraM (2024) a été préentraîné sur environ 2 500 heures d'EEG tirées d'une vingtaine de jeux de données. REVE (2025) rapporte plus de 60 000 heures, 92 jeux de données et 25 000 personnes.",
      "Les preuves. La plupart des évaluations indépendantes publiées en 2025 et en 2026 trouvent des gains faibles ou inégaux par rapport à de petits modèles spécialisés bien réglés, et un sondage linéaire (linear probing) décevant. Elles ne s'entendent pas sur les situations où le préentraînement aide : certaines trouvent un avantage quand les données sont rares ou les contextes longs, d'autres non, et un banc d'essai rapporte un effet d'échelle.",
      "Les licences. Les poids ne sont pas tous publiés sous une licence ouverte courante. Ceux de REVE sont offerts sous une licence d'utilisation responsable propre au projet; ceux de ZUNA sous Apache 2.0, avec la mention qu'ils sont destinés à la recherche seulement. Lisez la fiche de chaque modèle avant de l'utiliser.",
    ],
    links: [
      {
        label: "Primer, chapitre 2 : autoévaluation",
        href: "/learn/primer/eeg",
      },
      {
        label: "NeuroIA sur ce site",
        href: "/neuroai",
      },
      {
        label: "Calcul pour la recherche",
        href: "/compute",
      },
    ],
  },
  entrySections: [
    {
      title: "Dix modèles",
      intro: "Les données de préentraînement sont celles que les auteurs indiquent dans le résumé de l'article ou sur la page du projet.",
      items: [
        {
          name: "BENDR",
          by: "Kostas, Aroca-Ouellette, Rudzicz · Frontiers in Human Neuroscience · 2021",
          text: "Université de Toronto et Institut Vecteur. Un apprentissage contrastif inspiré de la reconnaissance vocale, appliqué à l'EEG brut du corpus de l'hôpital universitaire Temple.",
          links: [
            {
              label: "Article",
              href: "https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2021.653659/full",
            },
          ],
        },
        {
          name: "BIOT",
          by: "Yang, Westover, Sun · NeurIPS · 2023",
          text: "Découpe des biosignaux de formats différents en « phrases » communes, pour apprendre à partir de jeux de données aux montages variés.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2305.10351",
            },
            {
              label: "Code",
              href: "https://github.com/ycq091044/BIOT",
            },
          ],
        },
        {
          name: "LaBraM",
          by: "Jiang, Zhao, Lu · ICLR · 2024",
          text: "Préentraîné sur environ 2 500 heures d'EEG tirées d'une vingtaine de jeux de données. Un tokeniseur neuronal transforme le signal en codes, que le modèle apprend à prédire pour les segments masqués.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2405.18765",
            },
            {
              label: "Code",
              href: "https://github.com/935963004/LaBraM",
            },
          ],
        },
        {
          name: "Neuro-GPT",
          by: "Cui et al. · IEEE ISBI · 2024",
          text: "Un encodeur EEG suivi d'un modèle GPT, entraîné à reconstruire des segments masqués. Mené à l'Université de Californie du Sud, avec des coauteurs de l'Université de Montréal.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2311.03764",
            },
            {
              label: "Code",
              href: "https://github.com/wenhui0206/NeuroGPT",
            },
          ],
        },
        {
          name: "EEGPT",
          by: "Wang et al. · NeurIPS · 2024",
          text: "Un transformeur de 10 millions de paramètres, préentraîné par une double tâche autosupervisée à base de masquage.",
          links: [
            {
              label: "Article",
              href: "https://proceedings.neurips.cc/paper_files/paper/2024/hash/4540d267eeec4e5dbd9dae9448f0b739-Abstract.html",
            },
            {
              label: "Code",
              href: "https://github.com/BINE022/EEGPT",
            },
          ],
        },
        {
          name: "CBraMod",
          by: "Wang et al. · ICLR · 2025",
          text: "Un transformeur « en croix » qui traite séparément les dépendances spatiales et temporelles par deux mécanismes d'attention parallèles. Évalué sur un maximum de 10 tâches.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2412.07236",
            },
            {
              label: "Code",
              href: "https://github.com/wjq-learning/CBraMod",
            },
          ],
        },
        {
          name: "REVE",
          by: "El Ouahidi et al. · NeurIPS · 2025",
          text: "IMT Atlantique et Université de Montréal. Plus de 60 000 heures d'EEG, 92 jeux de données et 25 000 personnes; un encodage de position en quatre dimensions lui permet d'accepter des durées et des montages quelconques.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2510.21585",
            },
            {
              label: "Page du projet",
              href: "https://brain.bzh/reve/",
            },
            {
              label: "Poids",
              href: "https://huggingface.co/brain-bzh/reve-base",
            },
          ],
        },
        {
          name: "LUNA",
          by: "Döner, Ingolfsson, Benini, Li · NeurIPS · 2025",
          text: "Compresse un nombre quelconque de canaux dans un espace latent de taille fixe, ce qui réduit fortement le coût de calcul. Préentraîné sur plus de 21 000 heures d'EEG.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2510.22257",
            },
            {
              label: "Code",
              href: "https://github.com/pulp-bio/BioFoundation",
            },
          ],
        },
        {
          name: "CSBrain",
          by: "Zhou et al. · prépublication arXiv · 2025",
          text: "Une tokenisation à plusieurs échelles et une attention parcimonieuse structurée. Les auteurs rapportent des expériences sur 11 tâches et 16 jeux de données.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2506.23075",
            },
          ],
        },
        {
          name: "ZUNA et ZUNA1.1",
          by: "Warner et al., Zyphra · prépublications arXiv · 2026",
          text: "Un autoencodeur à diffusion masquée de 380 millions de paramètres, entraîné sur 208 jeux de données publics, soit environ 2 millions d'heures-canaux. Il reconstruit des canaux manquants et augmente la résolution spatiale; il ne décode pas des tâches.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2602.18478",
            },
            {
              label: "ZUNA1.1",
              href: "https://arxiv.org/abs/2607.27308",
            },
            {
              label: "Poids",
              href: "https://huggingface.co/Zyphra/ZUNA1.1",
            },
          ],
        },
      ],
    },
    {
      title: "Au-delà de l'EEG de surface",
      intro: "La même approche appliquée aux enregistrements intracrâniens et à la MEG.",
      items: [
        {
          name: "BrainBERT",
          by: "Wang et al. · ICLR · 2023",
          text: "Un transformeur réutilisable pour les enregistrements intracrâniens, qui se généralise à de nouvelles personnes dont les électrodes sont placées ailleurs.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2302.14367",
            },
          ],
        },
        {
          name: "Brant",
          by: "Zhang et al. · NeurIPS · 2023",
          text: "Un modèle de fondation pour les signaux intracrâniens, préentraîné sur un corpus recueilli par les auteurs.",
          links: [
            {
              label: "Article",
              href: "https://proceedings.neurips.cc/paper_files/paper/2023/hash/535915d26859036410b0533804cee788-Abstract.html",
            },
          ],
        },
        {
          name: "Population Transformer",
          by: "Chau et al. · ICLR · 2025",
          text: "Apprend des représentations à l'échelle de la population pour des ensembles quelconques d'enregistrements neuronaux.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2406.03044",
            },
            {
              label: "Code",
              href: "https://github.com/czlwang/PopulationTransformer",
            },
          ],
        },
        {
          name: "BrainOmni",
          by: "Xiao et al. · NeurIPS · 2025",
          text: "Préentraîné sur 1 997 heures d'EEG et 656 heures de MEG; les auteurs le présentent comme le premier modèle de fondation à accepter les deux signaux.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2505.18185",
            },
          ],
        },
        {
          name: "MEG-XL",
          by: "Jayalath, Parker Jones · ICML · 2026",
          text: "Un préentraînement à long contexte, avec 2,5 minutes de MEG par exemple, pour le décodage du cerveau vers le texte.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2602.02494",
            },
          ],
        },
      ],
    },
    {
      title: "Font-ils mieux que les petits modèles?",
      intro: "Huit évaluations de 2025 et de 2026. Les conclusions sont paraphrasées à partir des résumés des auteurs.",
      items: [
        {
          name: "Are EEG Foundation Models Worth It?",
          by: "Yang, Sun, Li, Van Hulle · ICLR · 2026",
          text: "Les modèles de fondation réussissent bien quand les données abondent, à l'échelle d'une population, mais échouent souvent à dépasser nettement de petits réseaux, voire des décodeurs classiques, quand les données sont rares. Le sondage linéaire reste faible et aucune loi d'échelle claire n'apparaît.",
          links: [
            {
              label: "Page de l'ICLR",
              href: "https://iclr.cc/virtual/2026/poster/10011450",
            },
          ],
        },
        {
          name: "NeuralBench",
          by: "Banville et al., Meta · arXiv · 2026",
          text: "36 tâches d'EEG, 14 architectures et 94 jeux de données. Premier constat : les modèles de fondation actuels ne dépassent que de peu les modèles propres à chaque tâche. Second constat : beaucoup de tâches restent très difficiles pour tous les modèles.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2605.08495",
            },
            {
              label: "Code",
              href: "https://github.com/facebookresearch/neuroai",
            },
          ],
        },
        {
          name: "EEG-FM-Bench",
          by: "Xiong et al. · ICML · 2026",
          text: "14 jeux de données et 10 paradigmes. La taille du modèle ou des données n'explique pas à elle seule la performance en transfert; les auteurs pointent un conflit entre l'objectif de reconstruction et les tâches en aval.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2508.17742",
            },
          ],
        },
        {
          name: "EEG-Bench",
          by: "Kastrati et al. · arXiv · 2025",
          text: "11 tâches diagnostiques sur 14 jeux de données publics, dont l'épilepsie, la schizophrénie et la maladie de Parkinson. Les modèles plus simples restent souvent concurrentiels, surtout quand la distribution clinique change.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2512.08959",
            },
          ],
        },
        {
          name: "EEG-FM-Compass",
          by: "Liu et al. · arXiv · 2026",
          text: "12 modèles de fondation ouverts et des modèles spécialisés, sur 13 jeux de données. Le sondage linéaire est souvent insuffisant, les modèles spécialisés entraînés à partir de zéro restent concurrentiels pour beaucoup de tâches, et les plus gros modèles ne généralisent pas forcément mieux.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2601.17883",
            },
          ],
        },
        {
          name: "EEG-FM-Audit",
          by: "Wang, Yang, Coyle · arXiv · 2026",
          text: "Quatre modèles de fondation et cinq modèles supervisés, réglés avec le même soin, sur quatre jeux de données. Des modèles supervisés bien réglés égalent ou dépassent parfois les modèles de fondation, mais le préentraînement s'avère indispensable quand les données de la tâche sont rares.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2605.26910",
            },
          ],
        },
        {
          name: "Une évaluation à faibles ressources",
          by: "Kommineni et al. · arXiv · 2026",
          text: "LaBraM, CSBrain et CBraMod sur 6 jeux de données. Les modèles de fondation apportent un gain constant sur les tâches à long contexte, comme les stades du sommeil; sur les tâches d'interface cerveau-machine à fenêtre courte, des modèles supervisés bien plus petits font aussi bien.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2605.28563",
            },
          ],
        },
        {
          name: "OmniEEG-Bench",
          by: "Lu et al. · arXiv · 2026",
          text: "Le contrepoint : 54 jeux de données et 10 modèles de fondation. Les auteurs rapportent que la diversité des données de préentraînement et la taille du modèle sont toutes deux associées à la performance.",
          links: [
            {
              label: "Article",
              href: "https://arxiv.org/abs/2606.00815",
            },
          ],
        },
      ],
    },
    {
      title: "Bancs d'essai communautaires et un défi",
      intro: "Des outils ouverts pour refaire les comparaisons soi-même.",
      items: [
        {
          name: "OpenEEGBench",
          by: "Guetschel, Aristimunha et al. · version 0.6.0",
          text: "Un paquet Python sous licence BSD qui évalue un modèle de fondation par un seul appel de fonction : 12 jeux de données, 6 modèles intégrés (BIOT, LaBraM, BENDR, CBraMod, SignalJEPA, REVE) et plusieurs stratégies d'ajustement fin. Il est hébergé par le projet braindecode.",
          links: [
            {
              label: "GitHub",
              href: "https://github.com/braindecode/OpenEEGBench",
            },
            {
              label: "PyPI",
              href: "https://pypi.org/project/open-eeg-bench/",
            },
            {
              label: "Classement",
              href: "https://huggingface.co/spaces/braindecode/OpenEEGBench",
            },
          ],
        },
        {
          name: "MOABB",
          by: "Mother of all BCI Benchmarks",
          text: "Le banc d'essai reproductible des interfaces cerveau-machine par EEG : 158 jeux de données ouverts et plus de 3 500 personnes. Il compare des chaînes de traitement de toutes sortes, pas seulement des modèles de fondation. Le projet est hébergé dans l'organisation GitHub de NeuroTechX.",
          links: [
            {
              label: "Documentation",
              href: "https://moabb.neurotechx.com/docs/index.html",
            },
            {
              label: "GitHub",
              href: "https://github.com/NeuroTechX/moabb",
            },
          ],
        },
        {
          name: "EEG Foundation Challenge",
          by: "Compétition NeurIPS · 2025",
          text: "Deux épreuves sur le jeu de données HBN-EEG, enregistré à 128 canaux chez plus de 3 000 enfants et jeunes adultes : le transfert entre tâches et la prédiction d'un facteur de psychopathologie. Les organisateurs comptent 1 183 équipes ou participants et plus de 8 000 soumissions. L'équipe KUL_EEG a remporté la première épreuve et l'équipe JLShen la seconde.",
          links: [
            {
              label: "Site du défi",
              href: "https://eeg2025.github.io/",
            },
            {
              label: "Classement",
              href: "https://eeg2025.github.io/leaderboard/",
            },
            {
              label: "Article",
              href: "https://arxiv.org/abs/2506.19141",
            },
          ],
        },
      ],
    },
    {
      title: "Six personnes à suivre",
      intro: "Affiliations vérifiées sur leur page personnelle ou institutionnelle en décembre 2026.",
      items: [
        {
          name: "Bruno Aristimunha",
          by: "Yneuro et UC San Diego",
          text: "Chercheur chez Yneuro et associé de recherche à UC San Diego; contributeur de braindecode et de MOABB, et coordonnateur de l'EEG Foundation Challenge.",
          links: [
            {
              label: "Page personnelle",
              href: "https://bruaristimunha.github.io/",
            },
          ],
        },
        {
          name: "Pierre Guetschel",
          by: "Université Radboud, Institut Donders",
          text: "Premier auteur d'OpenEEGBench et coordonnateur de l'EEG Foundation Challenge.",
          links: [
            {
              label: "Page personnelle",
              href: "https://pierregtch.github.io/",
            },
          ],
        },
        {
          name: "Arnaud Delorme",
          by: "UC San Diego",
          text: "Chercheur et codirecteur du Swartz Center for Computational Neuroscience; coauteur d'OpenEEGBench et coordonnateur du défi.",
          links: [
            {
              label: "SCCN",
              href: "https://sccn.ucsd.edu/people/",
            },
          ],
        },
        {
          name: "Karim Jerbi",
          by: "Université de Montréal et Mila",
          text: "Professeur titulaire à l'Université de Montréal; coauteur de REVE et de Neuro-GPT.",
          links: [
            {
              label: "Mila",
              href: "https://mila.quebec/en/directory/karim-jerbi",
            },
          ],
        },
        {
          name: "Hubert Banville",
          by: "Meta AI",
          text: "Chercheur dans le groupe Brain & AI et premier auteur de NeuralBench; auparavant chez InteraXon.",
          links: [
            {
              label: "Page personnelle",
              href: "https://hubertjb.github.io/",
            },
          ],
        },
        {
          name: "Yassine El Ouahidi",
          by: "IMT Atlantique",
          text: "Premier auteur de REVE. L'affiliation est celle de l'article de 2025.",
          links: [
            {
              label: "Page de REVE",
              href: "https://brain.bzh/reve/",
            },
          ],
        },
      ],
    },
    {
      title: "Rencontres en 2027",
      intro: "Des conférences aux dates publiées où ce sujet a sa place. Les dates de NeurIPS 2027 n'étaient pas annoncées en décembre 2026.",
      items: [
        {
          name: "ICLR 2027",
          by: "Du 26 au 30 avril 2027 · Californie",
          text: "La conférence où ont paru LaBraM, CBraMod et « Are EEG Foundation Models Worth It? ».",
          links: [
            {
              label: "ICLR 2027",
              href: "https://iclr.cc/Conferences/2027",
            },
          ],
        },
        {
          name: "12e rencontre internationale sur les ICM",
          by: "Du 7 au 10 juin 2027 · Šibenik, Croatie",
          text: "La rencontre de la BCI Society.",
          links: [
            {
              label: "BCI Society",
              href: "https://bcisociety.org/",
            },
          ],
        },
        {
          name: "OHBM 2027",
          by: "Du 26 au 30 juin 2027 · Toronto",
          text: "Le congrès annuel de l'Organization for Human Brain Mapping, au Palais des congrès du Toronto métropolitain.",
          links: [
            {
              label: "OHBM 2027",
              href: "https://humanbrainmapping.org/ohbm-2027/",
            },
          ],
        },
        {
          name: "IEEE EMBC 2027",
          by: "Du 11 au 15 juillet 2027 · Singapour",
          text: "La conférence annuelle de l'IEEE Engineering in Medicine and Biology Society.",
          links: [
            {
              label: "EMBC 2027",
              href: "https://embc.embs.org/2027/",
            },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Données et outils ouverts",
      intro: "De quoi préentraîner, ajuster et évaluer.",
      items: [
        {
          name: "braindecode",
          href: "https://braindecode.org/stable/index.html",
          text: "La boîte à outils PyTorch pour le décodage neuronal. Sa page d'accueil annonce 103 architectures et 48 modèles de fondation, dont plusieurs de cette page.",
        },
        {
          name: "braindecode sur Hugging Face",
          href: "https://huggingface.co/braindecode",
          text: "Les poids préentraînés et les jeux de données préparés par le projet.",
        },
        {
          name: "TUH EEG Corpus",
          href: "https://isip.piconepress.com/projects/nedc/html/tuh_eeg/",
          text: "Le corpus clinique de l'hôpital universitaire Temple, source de préentraînement de nombreux modèles. La version 2.0.2 est décrite comme une archive de 26 846 enregistrements recueillis de 2002 à 2017.",
        },
        {
          name: "HBN-EEG",
          href: "https://neuromechanist.github.io/data/hbn/",
          text: "Des EEG à haute densité de plus de 3 000 personnes de 5 à 21 ans, au format BIDS; le jeu de données du défi de 2025.",
        },
        {
          name: "NEMAR",
          href: "https://nemar.org/",
          text: "Une ressource en libre accès de données, d'outils et de calcul pour l'EEG, la MEG et l'EEG intracrânien.",
        },
        {
          name: "MNE-Python",
          href: "https://mne.tools/stable/index.html",
          text: "La bibliothèque Python ouverte pour explorer, visualiser et analyser les données de neurophysiologie humaine.",
        },
        {
          name: "neuroai (Meta)",
          href: "https://github.com/facebookresearch/neuroai",
          text: "Le dépôt sous licence MIT qui contient NeuralBench et les outils associés.",
        },
      ],
    },
    {
      title: "Entreprises",
      intro: "Ce que chaque entreprise dit sur son propre site. Ce sont des annonces d'entreprises, pas des résultats évalués par des pairs.",
      items: [
        {
          name: "Zyphra",
          href: "https://www.zyphra.com/our-work/zuna",
          text: "A publié ZUNA et ZUNA1.1 avec leurs poids sous licence Apache 2.0. L'entreprise présente ZUNA comme une étape vers le passage de la pensée au texte; c'est un objectif, pas une capacité démontrée.",
        },
        {
          name: "Piramidal",
          href: "https://piramidal.ai/",
          text: "Dit avoir préentraîné un modèle sur 4 millions d'heures d'EEG. Nous n'avons trouvé ni article ni poids sur son site. Son agent d'EEG, Marcy, y est décrit comme en attente d'une demande 510(k) et non offert à la vente aux États-Unis.",
        },
        {
          name: "Synchron",
          href: "https://synchron.com/news",
          text: "Une entreprise d'interfaces implantées, pas d'EEG. Elle a annoncé en mars 2025 Chiral, qu'elle présente comme un modèle de fondation du cerveau; nous n'avons trouvé ni article ni poids publiés.",
        },
      ],
    },
    {
      title: "Au Canada",
      intro: "Ce que nous avons pu vérifier. Notre recherche n'était pas exhaustive : écrivez-nous s'il manque un laboratoire.",
      items: [
        {
          name: "Université de Montréal et Mila",
          href: "https://mila.quebec/en/directory/karim-jerbi",
          text: "Karim Jerbi et Philipp Thölke sont coauteurs de REVE, une collaboration France-Québec dirigée depuis IMT Atlantique, et de Neuro-GPT.",
        },
        {
          name: "BENDR, né à Toronto",
          href: "https://www.dal.ca/faculty/computerscience/faculty-staff/Frank-Rudzicz.html",
          text: "Le modèle de 2021 vient de l'Université de Toronto et de l'Institut Vecteur. Frank Rudzicz, son dernier auteur, est maintenant professeur à l'Université Dalhousie.",
        },
        {
          name: "McGill et le défi de 2025",
          href: "https://eeg2025.github.io/",
          text: "Alan Evans, de l'Université McGill, figure parmi les organisateurs de l'EEG Foundation Challenge et les coauteurs de son article.",
        },
        {
          name: "OHBM 2027 à Toronto",
          href: "https://humanbrainmapping.org/ohbm-2027/",
          text: "Le congrès se tient au Canada du 26 au 30 juin 2027.",
        },
      ],
    },
    {
      title: "Chez NeuroTechX",
      intro: "Pour aller plus loin sur ce site.",
      items: [
        {
          name: "Primer, chapitre 2",
          href: "/learn/primer/eeg",
          text: "L'autoévaluation du chapitre sur l'EEG.",
        },
        {
          name: "NeuroIA",
          href: "/neuroai",
          text: "Le portrait plus large de l'IA et des neurosciences.",
        },
        {
          name: "Calcul pour la recherche",
          href: "/compute",
          text: "Où trouver du calcul pour entraîner et évaluer des modèles.",
        },
        {
          name: "MEG portable (OPM-MEG)",
          href: "/opm-meg",
          text: "L'autre signal que visent les modèles EEG et MEG.",
        },
      ],
    },
  ],
  missing: "Il manque quelque chose? Écrivez à",
},
{
  title: "EEG foundation models and benchmarks",
  description: "EEG foundation models in brief: the models, what independent benchmarks say, open data and tools, companies, the 2027 meetings and Canada.",
  eyebrow: "Learn",
  subtitle: "An EEG foundation model is pretrained on large amounts of unlabeled recordings, then adapted to specific tasks: sleep staging, seizure detection, motor imagery. The models have multiplied since 2023, and so have the benchmarks that compare them with small task-specific models. This page covers both.",
  overview: {
    title: "What to know",
    body: [
      "The idea. Labeled EEG is scarce and every dataset has its own electrode layout. Self-supervised pretraining, most often by reconstructing masked segments, aims for a single model that is then adapted with few examples. BENDR, published in 2021 at the University of Toronto, was one of the first to try this on raw EEG.",
      "The scale. LaBraM (2024) was pretrained on about 2,500 hours of EEG from around 20 datasets. REVE (2025) reports more than 60,000 hours, 92 datasets and 25,000 subjects.",
      "The evidence. Most independent evaluations published in 2025 and 2026 find small or uneven gains over well-tuned small task-specific models, and weak linear probing. They do not agree on when pretraining helps: some find an advantage when data are scarce or contexts are long, others do not, and one benchmark reports a scaling effect.",
      "The licences. Not all weights come under a common open licence. REVE's are offered under the project's own responsible use licence; ZUNA's under Apache 2.0, with a note that they are for research use only. Read each model card before using it.",
    ],
    links: [
      {
        label: "Primer, chapter 2: self-check",
        href: "/learn/primer/eeg",
      },
      {
        label: "NeuroAI on this site",
        href: "/neuroai",
      },
      {
        label: "Compute for research",
        href: "/compute",
      },
    ],
  },
  entrySections: [
    {
      title: "Ten models",
      intro: "Pretraining data are as the authors state them in the paper's abstract or on the project page.",
      items: [
        {
          name: "BENDR",
          by: "Kostas, Aroca-Ouellette, Rudzicz · Frontiers in Human Neuroscience · 2021",
          text: "University of Toronto and the Vector Institute. Contrastive learning borrowed from speech recognition, applied to raw EEG from the Temple University Hospital corpus.",
          links: [
            {
              label: "Paper",
              href: "https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2021.653659/full",
            },
          ],
        },
        {
          name: "BIOT",
          by: "Yang, Westover, Sun · NeurIPS · 2023",
          text: "Tokenizes biosignals of different formats into common \"sentences\", to learn across datasets with varied layouts.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2305.10351",
            },
            {
              label: "Code",
              href: "https://github.com/ycq091044/BIOT",
            },
          ],
        },
        {
          name: "LaBraM",
          by: "Jiang, Zhao, Lu · ICLR · 2024",
          text: "Pretrained on about 2,500 hours of EEG from around 20 datasets. A neural tokenizer turns the signal into codes, which the model learns to predict for masked patches.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2405.18765",
            },
            {
              label: "Code",
              href: "https://github.com/935963004/LaBraM",
            },
          ],
        },
        {
          name: "Neuro-GPT",
          by: "Cui et al. · IEEE ISBI · 2024",
          text: "An EEG encoder followed by a GPT model, trained to reconstruct masked segments. Led from the University of Southern California, with co-authors at Université de Montréal.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2311.03764",
            },
            {
              label: "Code",
              href: "https://github.com/wenhui0206/NeuroGPT",
            },
          ],
        },
        {
          name: "EEGPT",
          by: "Wang et al. · NeurIPS · 2024",
          text: "A 10-million-parameter transformer, pretrained with a mask-based dual self-supervised task.",
          links: [
            {
              label: "Paper",
              href: "https://proceedings.neurips.cc/paper_files/paper/2024/hash/4540d267eeec4e5dbd9dae9448f0b739-Abstract.html",
            },
            {
              label: "Code",
              href: "https://github.com/BINE022/EEGPT",
            },
          ],
        },
        {
          name: "CBraMod",
          by: "Wang et al. · ICLR · 2025",
          text: "A criss-cross transformer that models spatial and temporal dependencies separately through two parallel attention mechanisms. Evaluated on up to 10 tasks.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2412.07236",
            },
            {
              label: "Code",
              href: "https://github.com/wjq-learning/CBraMod",
            },
          ],
        },
        {
          name: "REVE",
          by: "El Ouahidi et al. · NeurIPS · 2025",
          text: "IMT Atlantique and Université de Montréal. More than 60,000 hours of EEG, 92 datasets and 25,000 subjects; a 4D positional encoding lets it take any recording length and electrode arrangement.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2510.21585",
            },
            {
              label: "Project page",
              href: "https://brain.bzh/reve/",
            },
            {
              label: "Weights",
              href: "https://huggingface.co/brain-bzh/reve-base",
            },
          ],
        },
        {
          name: "LUNA",
          by: "Döner, Ingolfsson, Benini, Li · NeurIPS · 2025",
          text: "Compresses any number of channels into a fixed-size latent space, which sharply cuts the compute cost. Pretrained on more than 21,000 hours of EEG.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2510.22257",
            },
            {
              label: "Code",
              href: "https://github.com/pulp-bio/BioFoundation",
            },
          ],
        },
        {
          name: "CSBrain",
          by: "Zhou et al. · arXiv preprint · 2025",
          text: "Cross-scale tokenization and structured sparse attention. The authors report experiments on 11 tasks across 16 datasets.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2506.23075",
            },
          ],
        },
        {
          name: "ZUNA and ZUNA1.1",
          by: "Warner et al., Zyphra · arXiv preprints · 2026",
          text: "A 380M-parameter masked diffusion autoencoder trained on 208 public datasets, about 2 million channel-hours. It fills in missing channels and raises spatial resolution; it is not a task decoder.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2602.18478",
            },
            {
              label: "ZUNA1.1",
              href: "https://arxiv.org/abs/2607.27308",
            },
            {
              label: "Weights",
              href: "https://huggingface.co/Zyphra/ZUNA1.1",
            },
          ],
        },
      ],
    },
    {
      title: "Beyond scalp EEG",
      intro: "The same approach applied to intracranial recordings and MEG.",
      items: [
        {
          name: "BrainBERT",
          by: "Wang et al. · ICLR · 2023",
          text: "A reusable transformer for intracranial recordings that generalizes to new subjects with electrodes in new positions.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2302.14367",
            },
          ],
        },
        {
          name: "Brant",
          by: "Zhang et al. · NeurIPS · 2023",
          text: "A foundation model for intracranial signals, pretrained on a corpus collected by the authors.",
          links: [
            {
              label: "Paper",
              href: "https://proceedings.neurips.cc/paper_files/paper/2023/hash/535915d26859036410b0533804cee788-Abstract.html",
            },
          ],
        },
        {
          name: "Population Transformer",
          by: "Chau et al. · ICLR · 2025",
          text: "Learns population-level codes for arbitrary ensembles of neural recordings.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2406.03044",
            },
            {
              label: "Code",
              href: "https://github.com/czlwang/PopulationTransformer",
            },
          ],
        },
        {
          name: "BrainOmni",
          by: "Xiao et al. · NeurIPS · 2025",
          text: "Pretrained on 1,997 hours of EEG and 656 hours of MEG; the authors present it as the first foundation model to support both signals.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2505.18185",
            },
          ],
        },
        {
          name: "MEG-XL",
          by: "Jayalath, Parker Jones · ICML · 2026",
          text: "Long-context pretraining, with 2.5 minutes of MEG per sample, for brain-to-text decoding.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2602.02494",
            },
          ],
        },
      ],
    },
    {
      title: "Do they beat the small models?",
      intro: "Eight evaluations from 2025 and 2026. Findings are paraphrased from the authors' abstracts.",
      items: [
        {
          name: "Are EEG Foundation Models Worth It?",
          by: "Yang, Sun, Li, Van Hulle · ICLR · 2026",
          text: "Foundation models do well in data-rich, population-level settings, but often fail to clearly outperform compact networks, or even classical decoders, when data are scarce. Linear probing stays weak and no clear scaling law appears.",
          links: [
            {
              label: "ICLR page",
              href: "https://iclr.cc/virtual/2026/poster/10011450",
            },
          ],
        },
        {
          name: "NeuralBench",
          by: "Banville et al., Meta · arXiv · 2026",
          text: "36 EEG tasks, 14 architectures and 94 datasets. First finding: current foundation models only marginally outperform task-specific models. Second finding: many tasks remain highly challenging for every model.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2605.08495",
            },
            {
              label: "Code",
              href: "https://github.com/facebookresearch/neuroai",
            },
          ],
        },
        {
          name: "EEG-FM-Bench",
          by: "Xiong et al. · ICML · 2026",
          text: "14 datasets across 10 paradigms. Model or data scale alone does not explain transfer performance; the authors point to a conflict between the reconstruction objective and downstream tasks.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2508.17742",
            },
          ],
        },
        {
          name: "EEG-Bench",
          by: "Kastrati et al. · arXiv · 2025",
          text: "11 diagnostic tasks across 14 public datasets, including epilepsy, schizophrenia and Parkinson's disease. Simpler models often remain competitive, particularly under clinical distribution shifts.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2512.08959",
            },
          ],
        },
        {
          name: "EEG-FM-Compass",
          by: "Liu et al. · arXiv · 2026",
          text: "12 open-source foundation models and specialist baselines across 13 datasets. Linear probing is frequently insufficient, specialist models trained from scratch remain competitive on many tasks, and larger models do not necessarily generalize better.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2601.17883",
            },
          ],
        },
        {
          name: "EEG-FM-Audit",
          by: "Wang, Yang, Coyle · arXiv · 2026",
          text: "Four foundation models and five supervised models, tuned with equal care, on four datasets. Well-tuned supervised baselines can match or outperform foundation models in some cases, but pretraining proves indispensable when task data are scarce.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2605.26910",
            },
          ],
        },
        {
          name: "A low-resource evaluation",
          by: "Kommineni et al. · arXiv · 2026",
          text: "LaBraM, CSBrain and CBraMod on 6 datasets. Foundation models give consistent gains on long-context tasks such as sleep staging; on short-window brain-computer interface tasks, much smaller supervised models do comparably.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2605.28563",
            },
          ],
        },
        {
          name: "OmniEEG-Bench",
          by: "Lu et al. · arXiv · 2026",
          text: "The counterpoint: 54 datasets and 10 foundation models. The authors report that pretraining dataset diversity and model size are both associated with performance.",
          links: [
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2606.00815",
            },
          ],
        },
      ],
    },
    {
      title: "Community benchmarks and a challenge",
      intro: "Open tools for running the comparisons yourself.",
      items: [
        {
          name: "OpenEEGBench",
          by: "Guetschel, Aristimunha et al. · version 0.6.0",
          text: "A BSD-licensed Python package that benchmarks a foundation model with one function call: 12 datasets, 6 built-in backbones (BIOT, LaBraM, BENDR, CBraMod, SignalJEPA, REVE) and several fine-tuning strategies. It is hosted by the braindecode project.",
          links: [
            {
              label: "GitHub",
              href: "https://github.com/braindecode/OpenEEGBench",
            },
            {
              label: "PyPI",
              href: "https://pypi.org/project/open-eeg-bench/",
            },
            {
              label: "Leaderboard",
              href: "https://huggingface.co/spaces/braindecode/OpenEEGBench",
            },
          ],
        },
        {
          name: "MOABB",
          by: "Mother of all BCI Benchmarks",
          text: "The reproducible benchmark for EEG-based brain-computer interfaces: 158 open datasets and more than 3,500 subjects. It compares pipelines of every kind, not only foundation models. The project is hosted in the NeuroTechX GitHub organization.",
          links: [
            {
              label: "Documentation",
              href: "https://moabb.neurotechx.com/docs/index.html",
            },
            {
              label: "GitHub",
              href: "https://github.com/NeuroTechX/moabb",
            },
          ],
        },
        {
          name: "EEG Foundation Challenge",
          by: "NeurIPS competition · 2025",
          text: "Two challenges on the HBN-EEG dataset, recorded with 128 channels from more than 3,000 children and young adults: cross-task transfer and predicting a psychopathology factor. The organizers count 1,183 teams or participants and more than 8,000 submissions. Team KUL_EEG won the first challenge and team JLShen the second.",
          links: [
            {
              label: "Challenge site",
              href: "https://eeg2025.github.io/",
            },
            {
              label: "Leaderboard",
              href: "https://eeg2025.github.io/leaderboard/",
            },
            {
              label: "Paper",
              href: "https://arxiv.org/abs/2506.19141",
            },
          ],
        },
      ],
    },
    {
      title: "Six people to follow",
      intro: "Affiliations checked on their personal or institutional page in December 2026.",
      items: [
        {
          name: "Bruno Aristimunha",
          by: "Yneuro and UC San Diego",
          text: "Research scientist at Yneuro and research associate at UC San Diego; contributor to braindecode and MOABB, and a coordinator of the EEG Foundation Challenge.",
          links: [
            {
              label: "Personal page",
              href: "https://bruaristimunha.github.io/",
            },
          ],
        },
        {
          name: "Pierre Guetschel",
          by: "Radboud University, Donders Institute",
          text: "First author of OpenEEGBench and a coordinator of the EEG Foundation Challenge.",
          links: [
            {
              label: "Personal page",
              href: "https://pierregtch.github.io/",
            },
          ],
        },
        {
          name: "Arnaud Delorme",
          by: "UC San Diego",
          text: "Research scientist and co-director of the Swartz Center for Computational Neuroscience; co-author of OpenEEGBench and a coordinator of the challenge.",
          links: [
            {
              label: "SCCN",
              href: "https://sccn.ucsd.edu/people/",
            },
          ],
        },
        {
          name: "Karim Jerbi",
          by: "Université de Montréal and Mila",
          text: "Full professor at Université de Montréal; co-author of REVE and Neuro-GPT.",
          links: [
            {
              label: "Mila",
              href: "https://mila.quebec/en/directory/karim-jerbi",
            },
          ],
        },
        {
          name: "Hubert Banville",
          by: "Meta AI",
          text: "Research scientist in the Brain & AI group and first author of NeuralBench; previously at InteraXon.",
          links: [
            {
              label: "Personal page",
              href: "https://hubertjb.github.io/",
            },
          ],
        },
        {
          name: "Yassine El Ouahidi",
          by: "IMT Atlantique",
          text: "First author of REVE. The affiliation is the one on the 2025 paper.",
          links: [
            {
              label: "REVE page",
              href: "https://brain.bzh/reve/",
            },
          ],
        },
      ],
    },
    {
      title: "Meetings in 2027",
      intro: "Conferences with published dates where this topic belongs. NeurIPS 2027 dates were not announced as of December 2026.",
      items: [
        {
          name: "ICLR 2027",
          by: "April 26 to 30, 2027 · California",
          text: "The conference where LaBraM, CBraMod and \"Are EEG Foundation Models Worth It?\" appeared.",
          links: [
            {
              label: "ICLR 2027",
              href: "https://iclr.cc/Conferences/2027",
            },
          ],
        },
        {
          name: "12th International BCI Meeting",
          by: "June 7 to 10, 2027 · Šibenik, Croatia",
          text: "The BCI Society's meeting.",
          links: [
            {
              label: "BCI Society",
              href: "https://bcisociety.org/",
            },
          ],
        },
        {
          name: "OHBM 2027",
          by: "June 26 to 30, 2027 · Toronto",
          text: "The annual meeting of the Organization for Human Brain Mapping, at the Metro Toronto Convention Centre.",
          links: [
            {
              label: "OHBM 2027",
              href: "https://humanbrainmapping.org/ohbm-2027/",
            },
          ],
        },
        {
          name: "IEEE EMBC 2027",
          by: "July 11 to 15, 2027 · Singapore",
          text: "The annual conference of the IEEE Engineering in Medicine and Biology Society.",
          links: [
            {
              label: "EMBC 2027",
              href: "https://embc.embs.org/2027/",
            },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Open data and tools",
      intro: "What you need to pretrain, fine-tune and evaluate.",
      items: [
        {
          name: "braindecode",
          href: "https://braindecode.org/stable/index.html",
          text: "The PyTorch toolbox for neural decoding. Its home page lists 103 architectures and 48 foundation models, including several on this page.",
        },
        {
          name: "braindecode on Hugging Face",
          href: "https://huggingface.co/braindecode",
          text: "The project's pretrained weights and prepared datasets.",
        },
        {
          name: "TUH EEG Corpus",
          href: "https://isip.piconepress.com/projects/nedc/html/tuh_eeg/",
          text: "The Temple University Hospital clinical corpus, the pretraining source for many models. Version 2.0.2 is described as an archive of 26,846 recordings collected from 2002 to 2017.",
        },
        {
          name: "HBN-EEG",
          href: "https://neuromechanist.github.io/data/hbn/",
          text: "High-density EEG from more than 3,000 participants aged 5 to 21, in BIDS format; the dataset of the 2025 challenge.",
        },
        {
          name: "NEMAR",
          href: "https://nemar.org/",
          text: "An open-access data, tools and compute resource for EEG, MEG and intracranial EEG.",
        },
        {
          name: "MNE-Python",
          href: "https://mne.tools/stable/index.html",
          text: "The open-source Python library for exploring, visualizing and analyzing human neurophysiological data.",
        },
        {
          name: "neuroai (Meta)",
          href: "https://github.com/facebookresearch/neuroai",
          text: "The MIT-licensed repository that contains NeuralBench and its companion tools.",
        },
      ],
    },
    {
      title: "Companies",
      intro: "What each company says on its own site. These are company statements, not peer-reviewed results.",
      items: [
        {
          name: "Zyphra",
          href: "https://www.zyphra.com/our-work/zuna",
          text: "Has released ZUNA and ZUNA1.1 with weights under Apache 2.0. The company presents ZUNA as a step toward thought-to-text; that is an aim, not a demonstrated capability.",
        },
        {
          name: "Piramidal",
          href: "https://piramidal.ai/",
          text: "Says it has pretrained a model on 4 million hours of EEG. We found no paper or weights on its site. Its EEG agent, Marcy, is described there as pending a 510(k) submission and not available for sale in the US.",
        },
        {
          name: "Synchron",
          href: "https://synchron.com/news",
          text: "An implanted-interface company, not an EEG one. In March 2025 it announced Chiral, which it presents as a brain foundation model; we found no published paper or weights.",
        },
      ],
    },
    {
      title: "In Canada",
      intro: "What we could verify. Our search was not exhaustive: write to us if a lab is missing.",
      items: [
        {
          name: "Université de Montréal and Mila",
          href: "https://mila.quebec/en/directory/karim-jerbi",
          text: "Karim Jerbi and Philipp Thölke are co-authors of REVE, a France-Quebec collaboration led from IMT Atlantique, and of Neuro-GPT.",
        },
        {
          name: "BENDR, born in Toronto",
          href: "https://www.dal.ca/faculty/computerscience/faculty-staff/Frank-Rudzicz.html",
          text: "The 2021 model came from the University of Toronto and the Vector Institute. Frank Rudzicz, its last author, is now a professor at Dalhousie University.",
        },
        {
          name: "McGill and the 2025 challenge",
          href: "https://eeg2025.github.io/",
          text: "Alan Evans of McGill University is among the organizers of the EEG Foundation Challenge and the co-authors of its paper.",
        },
        {
          name: "OHBM 2027 in Toronto",
          href: "https://humanbrainmapping.org/ohbm-2027/",
          text: "The meeting is in Canada from June 26 to 30, 2027.",
        },
      ],
    },
    {
      title: "From NeuroTechX",
      intro: "Where to go next on this site.",
      items: [
        {
          name: "Primer, chapter 2",
          href: "/learn/primer/eeg",
          text: "The self-check for the EEG chapter.",
        },
        {
          name: "NeuroAI",
          href: "/neuroai",
          text: "The wider picture of AI and neuroscience.",
        },
        {
          name: "Compute for research",
          href: "/compute",
          text: "Where to find compute for training and evaluating models.",
        },
        {
          name: "Wearable MEG (OPM-MEG)",
          href: "/opm-meg",
          text: "The other signal that EEG and MEG models target.",
        },
      ],
    },
  ],
  missing: "Something missing? Write to",
},
);
