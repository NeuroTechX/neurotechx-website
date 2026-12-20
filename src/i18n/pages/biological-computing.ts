import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against PubMed abstracts, journal pages and each organization's own site in
// December 2026. Company figures are the companies' own statements.
export default bilingual<TopicText>(
{
  title: "Organoïdes et calcul biologique",
  description: "Le calcul avec des neurones vivants en bref : les articles clés et leur critique, les plateformes accessibles, les outils et données ouverts, l'éthique, les rencontres de 2027 et le Canada.",
  eyebrow: "Apprendre",
  subtitle: "Des neurones cultivés sur une matrice d'électrodes peuvent être stimulés et enregistrés en boucle fermée, puis branchés à une tâche. On parle d'intelligence organoïde, d'intelligence biologique synthétique ou de calcul biologique. Le domaine est jeune, ses résultats sont modestes et ses mots sont contestés. Cette page rassemble les sources.",
  overview: {
    title: "Ce qu'il faut savoir",
    body: [
      "Deux préparations. Les cultures planes sont des neurones étalés sur une matrice de microélectrodes (MEA). Les organoïdes sont des amas en trois dimensions, issus de cellules souches, qui reproduisent des étapes du développement du cerveau; Lancaster et ses collègues ont décrit les organoïdes cérébraux en 2013.",
      "La boucle fermée. L'activité enregistrée commande une tâche simulée, et le résultat revient sous forme de stimulation. En 2022, l'équipe de Cortical Labs a rapporté un apprentissage apparent en cinq minutes de jeu de Pong, absent dans les conditions témoins.",
      "Des résultats modestes. Dans une étude de 2026 sur des organoïdes corticaux de souris, les gains obtenus à une tâche d'équilibre ne persistaient pas après 45 minutes de repos. Une autre rapporte 61 % d'exactitude pour reconnaître des lettres en braille avec un organoïde, et 83 % avec trois.",
      "Des mots contestés. Le titre de l'article de 2022 parlait de « sentience »; trente chercheurs ont répondu dans la même revue en 2023. Les lignes directrices de l'ISSCR indiquent qu'il n'existe actuellement aucune preuve biologique d'un problème tel que la conscience ou la perception de la douleur dans les organoïdes.",
    ],
    links: [
      {
        label: "Sécurité et éthique",
        href: "/safety-and-ethics",
      },
      {
        label: "NeuroIA sur ce site",
        href: "/neuroai",
      },
      {
        label: "Lignes directrices de l'ISSCR",
        href: "https://www.isscr.org/guidelines",
      },
    ],
  },
  entrySections: [
    {
      title: "Huit articles pour commencer",
      intro: "Les chiffres viennent des résumés publiés.",
      items: [
        {
          name: "Les organoïdes cérébraux",
          by: "Lancaster et al. · Nature · 2013",
          text: "Un système de culture en trois dimensions à partir de cellules souches pluripotentes humaines, qui forme des régions cérébrales distinctes mais interdépendantes; utilisé pour modéliser la microcéphalie.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/23995685/",
            },
          ],
        },
        {
          name: "Des oscillations dans les organoïdes",
          by: "Trujillo et al. · Cell Stem Cell · 2019",
          text: "L'activité de réseau des organoïdes corticaux s'est complexifiée sur plusieurs mois; les événements synchrones ressemblaient à des traits de l'EEG de prématurés humains.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/31474560/",
            },
          ],
        },
        {
          name: "DishBrain",
          by: "Kagan et al. · Neuron · 2022",
          text: "Des cultures de neurones humains ou de rongeurs, sur une matrice à haute densité, reliées à un jeu de Pong simulé. Les auteurs rapportent un apprentissage apparent en cinq minutes et proposent le terme « intelligence biologique synthétique ».",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/36228614/",
            },
          ],
        },
        {
          name: "La réponse critique",
          by: "Balci et al. · Neuron · 2023",
          text: "Une lettre de trente signataires, intitulée « A response to claims of emergent intelligence and sentience in a dish ». Son premier auteur est à l'Université du Manitoba.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/36863319/",
            },
          ],
        },
        {
          name: "L'intelligence organoïde",
          by: "Smirnova et al. · Frontiers in Science · 2023",
          text: "L'article qui nomme le domaine et en trace le programme. C'est une vision, pas un résultat expérimental.",
          links: [
            {
              label: "Article",
              href: "https://www.frontiersin.org/journals/science/articles/10.3389/fsci.2023.1017235/full",
            },
          ],
        },
        {
          name: "Brainoware",
          by: "Cai et al. · Nature Electronics · 2023",
          text: "Un organoïde sur une matrice à haute densité, utilisé comme réservoir de calcul pour la reconnaissance de la parole et la prédiction d'équations non linéaires.",
          links: [
            {
              label: "Article",
              href: "https://www.nature.com/articles/s41928-023-01069-w",
            },
          ],
        },
        {
          name: "Neuroplatform",
          by: "Jordan et al. · Frontiers in Artificial Intelligence · 2024",
          text: "La plateforme à distance de FinalSpark : des organoïdes qui vivent plus de 100 jours, plus de 1 000 organoïdes utilisés en trois ans et plus de 18 téraoctets de données.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/38756757/",
            },
          ],
        },
        {
          name: "L'apprentissage dirigé vers un but",
          by: "Robbins et al. · Cell Reports · 2026",
          text: "À l'UC Santa Cruz, des organoïdes corticaux de souris reliés à une tâche d'équilibre d'un pendule. Les signaux d'entraînement choisis par apprentissage par renforcement ont fait mieux que des signaux aléatoires ou absents, mais les gains ne persistaient pas après 45 minutes de repos.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41720084/",
            },
          ],
        },
      ],
    },
    {
      title: "Résultats récents",
      intro: "Six publications de 2025 et de 2026.",
      items: [
        {
          name: "Des médicaments et le jeu",
          by: "Watmuff et al. · Communications Biology · 2025",
          text: "Trois anticonvulsivants testés sur DishBrain : tous ont modifié l'activité spontanée, et la carbamazépine à 200 µM a nettement amélioré les mesures de jeu.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40527961/",
            },
          ],
        },
        {
          name: "Cultures contre apprentissage profond",
          by: "Khajehnejad et al. · Cyborg and Bionic Systems · 2025",
          text: "Quand le nombre d'essais est limité à ce qu'une culture voit en temps réel, les cultures ont dépassé des algorithmes d'apprentissage par renforcement profond sur plusieurs mesures du jeu.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40762022/",
            },
          ],
        },
        {
          name: "Les éléments de base de l'apprentissage",
          by: "Alam El Din et al. · Communications Biology · 2025",
          text: "À Johns Hopkins, des organoïdes neuronaux humains ont montré une connectivité fonctionnelle, de la criticalité et une plasticité synaptique en réponse à une stimulation thêta.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40819006/",
            },
          ],
        },
        {
          name: "Le braille avec des organoïdes",
          by: "Liu, Philamore, Ward-Cherrier · Frontiers in Artificial Intelligence · 2026",
          text: "Classification de lettres en braille : 61 % d'exactitude avec un organoïde, 83 % en combinant les réponses de trois.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/42964296/",
            },
          ],
        },
        {
          name: "Un cadre de comparaison",
          by: "Xing et al. · Bioactive Materials · 2027",
          text: "Le laboratoire de Feng Guo propose un cadre pour comparer les systèmes de calcul à organoïdes. Paru en ligne en novembre 2026; nous n'en donnons que le titre.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/43034668/",
            },
          ],
        },
        {
          name: "Monter un laboratoire",
          by: "Tanveer et al. · Patterns · 2025",
          text: "Un guide pratique : « Starting a synthetic biological intelligence lab from scratch ».",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40486968/",
            },
          ],
        },
      ],
    },
    {
      title: "Éthique et gouvernance",
      intro: "Les textes de référence, résumés dans leurs propres termes.",
      items: [
        {
          name: "Lignes directrices de l'ISSCR",
          by: "Version 1.2 · août 2025",
          text: "La mise à jour de 2025 ne touche que les modèles d'embryons; le reste demeure tel que publié en 2021. Sur les organoïdes : aucune preuve biologique, à ce jour, d'un problème tel que la conscience ou la perception de la douleur qui justifierait un examen de surveillance spécialisé.",
          links: [
            {
              label: "ISSCR",
              href: "https://www.isscr.org/guidelines",
            },
            {
              label: "Section sur les organoïdes",
              href: "https://www.isscr.org/guidelines-online/laboratory-based-human-embryonic-stem-cell-research-embryo-research-and-related-research-activities",
            },
          ],
        },
        {
          name: "Déclaration de Baltimore",
          by: "Hartung et al. · Frontiers in Science · 2023",
          text: "Issue du premier atelier sur l'intelligence organoïde, en février 2022. Elle appelle à explorer le domaine en restant attentif à toute possibilité que des organoïdes développent des formes ou des aspects de conscience.",
          links: [
            {
              label: "Article",
              href: "https://www.frontiersin.org/journals/science/articles/10.3389/fsci.2023.1068159/full",
            },
          ],
        },
        {
          name: "Rapport des Académies nationales des États-Unis",
          by: "National Academies Press · 2021",
          text: "« The Emerging Field of Human Neural Organoids, Transplants, and Chimeras » passe en revue l'état de la recherche, ses avantages et ses risques, les questions éthiques et les mécanismes de gouvernance.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/33844487/",
            },
          ],
        },
        {
          name: "Recommandations de l'Asie-Pacifique",
          by: "Ishida et al. · Asian Bioethics Review · 2026",
          text: "Un groupe de travail en neuroéthique recommande, entre autres, des processus de consentement éclairé robustes et des réponses proportionnées aux préoccupations sur la conscience.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/42434108/",
            },
          ],
        },
        {
          name: "Conscience et organoïdes : une revue",
          by: "Van Gyseghem et al. · AJOB Neuroscience · 2026",
          text: "Une cartographie des arguments éthiques et philosophiques : 51 sources examinées, 24 analysées.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40632929/",
            },
          ],
        },
      ],
    },
    {
      title: "Six personnes à suivre",
      intro: "Affiliations vérifiées sur la page de l'établissement ou de l'entreprise en décembre 2026.",
      items: [
        {
          name: "Brett Kagan",
          by: "Cortical Labs",
          text: "Cofondateur, chef de la direction et scientifique en chef; premier auteur de DishBrain.",
          links: [
            {
              label: "Cortical Labs",
              href: "https://corticallabs.com/company",
            },
          ],
        },
        {
          name: "Fred Jordan",
          by: "FinalSpark",
          text: "Codirigeant de FinalSpark et premier auteur de l'article sur la Neuroplatform.",
          links: [
            {
              label: "FinalSpark",
              href: "https://finalspark.com/team/",
            },
          ],
        },
        {
          name: "Feng Guo",
          by: "Université de l'Indiana à Bloomington",
          text: "Professeur agrégé de génie; dernier auteur de Brainoware.",
          links: [
            {
              label: "Page de l'université",
              href: "https://luddy.iu.edu/people/guo-feng.html",
            },
          ],
        },
        {
          name: "Alysson Muotri",
          by: "UC San Diego",
          text: "Professeur de pédiatrie; dernier auteur de l'étude de 2019 sur les oscillations.",
          links: [
            {
              label: "Profil",
              href: "https://profiles.ucsd.edu/alysson.muotri",
            },
          ],
        },
        {
          name: "Madeline Lancaster",
          by: "Laboratoire de biologie moléculaire du MRC, Cambridge",
          text: "Première auteure de l'article de 2013 sur les organoïdes cérébraux.",
          links: [
            {
              label: "MRC LMB",
              href: "https://mrclmb.ac.uk/research-leaders/madeline-lancaster/",
            },
          ],
        },
        {
          name: "Sergiu Pasca",
          by: "Université Stanford",
          text: "Professeur de psychiatrie et de sciences du comportement, connu pour ses travaux sur les organoïdes et les assembloïdes.",
          links: [
            {
              label: "Profil",
              href: "https://profiles.stanford.edu/sergiu-pasca",
            },
          ],
        },
      ],
    },
    {
      title: "Rencontres en 2027",
      intro: "Nous n'avons trouvé aucune conférence consacrée à l'intelligence organoïde dont les dates de 2027 soient publiées. Voici les rencontres voisines.",
      items: [
        {
          name: "Congrès canadien de neurosciences",
          by: "Du 6 au 9 juin 2027 · Calgary",
          text: "La 20e édition, au Telus Convention Centre.",
          links: [
            {
              label: "CAN-ACN",
              href: "https://can-acn.org/meeting-2027/",
            },
          ],
        },
        {
          name: "Congrès annuel de l'ISSCR",
          by: "Du 15 au 18 juin 2027 · San Francisco",
          text: "Le grand congrès de la recherche sur les cellules souches, au Moscone West.",
          links: [
            {
              label: "ISSCR",
              href: "https://www.isscr.org/upcoming-events",
            },
          ],
        },
        {
          name: "MEA Meeting 2027",
          by: "Du 7 au 9 juillet 2027 · Aix-la-Chapelle, Allemagne",
          text: "La rencontre internationale sur les interfaces avec les cellules neuronales et électrogènes, à l'Eurogress.",
          links: [
            {
              label: "MEA 2027",
              href: "https://www.mea2027.com/",
            },
          ],
        },
        {
          name: "Rencontres Till et McCulloch",
          by: "Du 8 au 10 novembre 2027 · Montréal",
          text: "La rencontre canadienne sur les cellules souches et la médecine régénératrice, à l'Hôtel Bonaventure.",
          links: [
            {
              label: "Réseau de cellules souches",
              href: "https://stemcellnetwork.ca/till-mcculloch-meetings/",
            },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Plateformes et matériel",
      intro: "Ce que chaque entreprise dit sur son propre site. Nous n'avons trouvé aucun prix affiché.",
      items: [
        {
          name: "Cortical Labs CL1",
          href: "https://corticallabs.com/cl1.html",
          text: "Un appareil autonome, lancé en mars 2025, dont le site dit qu'il garde les neurones en vie jusqu'à 6 mois.",
        },
        {
          name: "Cortical Cloud",
          href: "https://corticallabs.com/cloud",
          text: "L'accès à distance : déployer du code sur de vrais neurones sans laboratoire ni appareil. Selon l'entreprise, le service est ouvert au public depuis le début de 2026.",
        },
        {
          name: "FinalSpark Neuroplatform",
          href: "https://finalspark.com/neuroplatform/",
          text: "Un accès à distance en continu à des organoïdes, par une interface Python. Deux formules, partagée ou dédiée, au prix sur demande.",
        },
        {
          name: "MaxWell Biosystems",
          href: "https://www.mxwbio.com/applications/biocomputing",
          text: "Des matrices à haute densité : le MaxOne compte 26 400 électrodes. Le calcul biologique figure parmi les applications présentées.",
        },
        {
          name: "3Brain",
          href: "https://www.3brain.com/products/single-well/biocam-duplex",
          text: "Le BioCAM DupleX enregistre et stimule sur 4 096 microélectrodes.",
        },
        {
          name: "Multi Channel Systems",
          href: "https://www.multichannelsystems.com/",
          text: "Une marque de Harvard Bioscience : systèmes MEA2100, matrices CMOS et matrice en maille pour les organoïdes.",
        },
      ],
    },
    {
      title: "Outils et données ouverts",
      intro: "La licence est indiquée quand elle compte.",
      items: [
        {
          name: "Documentation de l'API CL",
          href: "https://docs.corticallabs.com/",
          text: "Le guide de l'interface de programmation du CL1, avec un simulateur pour qui n'a pas d'appareil.",
        },
        {
          name: "cl-sdk",
          href: "https://github.com/Cortical-Labs/cl-sdk",
          text: "Le simulateur de l'API CL. Sa licence CC BY-NC 4.0 interdit l'usage commercial : le code est consultable, mais ce n'est pas un logiciel libre au sens courant.",
        },
        {
          name: "Données de FinalSpark",
          href: "https://finalspark.com/neuroplatform/",
          text: "L'entreprise dit détenir plus de 30 To d'enregistrements et les offrir gratuitement aux chercheurs, pour un usage non commercial.",
        },
        {
          name: "Braingeneers",
          href: "https://braingeneers.ucsc.edu/",
          text: "Le projet de l'UC Santa Cruz sur les organoïdes cérébraux; sa bibliothèque Python braingeneerspy est sous licence MIT.",
        },
        {
          name: "SpikeInterface",
          href: "https://github.com/SpikeInterface/spikeinterface",
          text: "Le cadre commun pour le tri des potentiels d'action, sous licence MIT. Le même groupe publie MEArec, qui simule des enregistrements sur MEA.",
        },
        {
          name: "Kilosort",
          href: "https://github.com/MouseLand/Kilosort",
          text: "Un trieur de potentiels d'action très utilisé, sous licence GPL-3.0.",
        },
        {
          name: "DANDI 001603",
          href: "https://dandiarchive.org/dandiset/001603",
          text: "« Preconfigured neuronal firing sequences in human brain organoids » : environ 322 Go d'enregistrements d'organoïdes humains.",
        },
        {
          name: "DANDI 001872",
          href: "https://dandiarchive.org/dandiset/001872",
          text: "« The Statistical Analysis of Brain Organoid MEA Data » : environ 261 Go.",
        },
      ],
    },
    {
      title: "Au Canada",
      intro: "Nous avons vérifié des articles, pas des programmes, et n'avons trouvé aucune entreprise canadienne de calcul biologique. Écrivez-nous s'il manque un laboratoire.",
      items: [
        {
          name: "Polytechnique Montréal et McGill",
          href: "https://pubmed.ncbi.nlm.nih.gov/42113887/",
          text: "Ebrahimi et ses collègues (2026) décrivent des électrodes sur circuit imprimé, recouvertes de PEDOT, pour enregistrer des organoïdes cérébraux; l'impédance est ramenée à 3 à 5 kΩ à 1 kHz.",
        },
        {
          name: "Université d'Ottawa",
          href: "https://pubmed.ncbi.nlm.nih.gov/38371467/",
          text: "Ozgun et ses collègues (2024) suivent en temps réel un assembloïde relié à une matrice de microélectrodes.",
        },
        {
          name: "Un regard critique du Manitoba",
          href: "https://pubmed.ncbi.nlm.nih.gov/36863319/",
          text: "Fuat Balci, de l'Université du Manitoba, est le premier auteur de la réponse de 2023 à DishBrain.",
        },
        {
          name: "Deux rencontres en 2027",
          href: "https://can-acn.org/meeting-2027/",
          text: "Le Congrès canadien de neurosciences à Calgary en juin, et les Rencontres Till et McCulloch à Montréal en novembre.",
        },
      ],
    },
    {
      title: "Chez NeuroTechX",
      intro: "Pour aller plus loin sur ce site.",
      items: [
        {
          name: "Sécurité et éthique",
          href: "/safety-and-ethics",
          text: "Nos repères pour expérimenter de façon responsable.",
        },
        {
          name: "NeuroIA",
          href: "/neuroai",
          text: "Le portrait plus large de l'IA et des neurosciences.",
        },
        {
          name: "Neurodroits",
          href: "/neurorights",
          text: "Le droit des données neuronales.",
        },
        {
          name: "Modèles de fondation pour l'EEG",
          href: "/eeg-foundation-models",
          text: "L'autre rencontre entre apprentissage automatique et signaux cérébraux.",
        },
      ],
    },
  ],
  missing: "Il manque quelque chose? Écrivez à",
},
{
  title: "Organoid and biological computing",
  description: "Computing with living neurons in brief: the key papers and their critics, the platforms you can access, open tools and data, the ethics, the 2027 meetings and Canada.",
  eyebrow: "Learn",
  subtitle: "Neurons grown on an electrode array can be stimulated and recorded in a closed loop, then connected to a task. It goes by organoid intelligence, synthetic biological intelligence or biological computing. The field is young, its results are modest and its vocabulary is contested. This page gathers the sources.",
  overview: {
    title: "What to know",
    body: [
      "Two preparations. Flat cultures are neurons spread on a microelectrode array (MEA). Organoids are three-dimensional clusters, grown from stem cells, that reproduce steps of brain development; Lancaster and colleagues described cerebral organoids in 2013.",
      "The closed loop. Recorded activity drives a simulated task, and the outcome comes back as stimulation. In 2022 the Cortical Labs team reported apparent learning within five minutes of Pong gameplay, not observed in control conditions.",
      "Modest results. In a 2026 study of mouse cortical organoids, gains on a balancing task did not persist after a 45-minute rest. Another reports 61% accuracy at recognizing Braille letters with one organoid, and 83% with three.",
      "Contested words. The 2022 paper's title spoke of \"sentience\"; thirty researchers responded in the same journal in 2023. The ISSCR guidelines state that there is currently no biological evidence of any issue of concern, such as consciousness or pain perception, in organoids.",
    ],
    links: [
      {
        label: "Safety and ethics",
        href: "/safety-and-ethics",
      },
      {
        label: "NeuroAI on this site",
        href: "/neuroai",
      },
      {
        label: "ISSCR guidelines",
        href: "https://www.isscr.org/guidelines",
      },
    ],
  },
  entrySections: [
    {
      title: "Eight papers to start with",
      intro: "The numbers come from the published abstracts.",
      items: [
        {
          name: "Cerebral organoids",
          by: "Lancaster et al. · Nature · 2013",
          text: "A three-dimensional culture system from human pluripotent stem cells that develops discrete but interdependent brain regions; used to model microcephaly.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/23995685/",
            },
          ],
        },
        {
          name: "Oscillations in organoids",
          by: "Trujillo et al. · Cell Stem Cell · 2019",
          text: "Network activity in cortical organoids grew more complex over months; synchronous events resembled features of preterm human EEG.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/31474560/",
            },
          ],
        },
        {
          name: "DishBrain",
          by: "Kagan et al. · Neuron · 2022",
          text: "Cultures of human or rodent neurons on a high-density array, connected to a simulated game of Pong. The authors report apparent learning within five minutes and propose the term \"synthetic biological intelligence\".",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/36228614/",
            },
          ],
        },
        {
          name: "The critical response",
          by: "Balci et al. · Neuron · 2023",
          text: "A letter from thirty signatories, titled \"A response to claims of emergent intelligence and sentience in a dish\". Its first author is at the University of Manitoba.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/36863319/",
            },
          ],
        },
        {
          name: "Organoid intelligence",
          by: "Smirnova et al. · Frontiers in Science · 2023",
          text: "The paper that names the field and sets out its programme. It is a vision, not an experimental result.",
          links: [
            {
              label: "Paper",
              href: "https://www.frontiersin.org/journals/science/articles/10.3389/fsci.2023.1017235/full",
            },
          ],
        },
        {
          name: "Brainoware",
          by: "Cai et al. · Nature Electronics · 2023",
          text: "An organoid on a high-density array, used as a computing reservoir for speech recognition and nonlinear equation prediction.",
          links: [
            {
              label: "Paper",
              href: "https://www.nature.com/articles/s41928-023-01069-w",
            },
          ],
        },
        {
          name: "Neuroplatform",
          by: "Jordan et al. · Frontiers in Artificial Intelligence · 2024",
          text: "FinalSpark's remote platform: organoids living more than 100 days, over 1,000 organoids used in three years and more than 18 terabytes of data.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/38756757/",
            },
          ],
        },
        {
          name: "Goal-directed learning",
          by: "Robbins et al. · Cell Reports · 2026",
          text: "At UC Santa Cruz, mouse cortical organoids connected to a pole-balancing task. Training signals chosen by reinforcement learning did better than random or no signals, but the gains did not persist after a 45-minute rest.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41720084/",
            },
          ],
        },
      ],
    },
    {
      title: "Recent results",
      intro: "Six publications from 2025 and 2026.",
      items: [
        {
          name: "Drugs and gameplay",
          by: "Watmuff et al. · Communications Biology · 2025",
          text: "Three anti-seizure drugs tested on DishBrain: all altered spontaneous firing, and carbamazepine at 200 µM significantly improved gameplay metrics.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40527961/",
            },
          ],
        },
        {
          name: "Cultures against deep learning",
          by: "Khajehnejad et al. · Cyborg and Bionic Systems · 2025",
          text: "When the number of samples is limited to what a culture sees in real time, cultures outperformed deep reinforcement learning algorithms on several game measures.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40762022/",
            },
          ],
        },
        {
          name: "The building blocks of learning",
          by: "Alam El Din et al. · Communications Biology · 2025",
          text: "At Johns Hopkins, human neural organoids showed functional connectivity, criticality and synaptic plasticity in response to theta-burst stimulation.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40819006/",
            },
          ],
        },
        {
          name: "Braille with organoids",
          by: "Liu, Philamore, Ward-Cherrier · Frontiers in Artificial Intelligence · 2026",
          text: "Braille letter classification: 61% accuracy with one organoid, 83% when combining the responses of three.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/42964296/",
            },
          ],
        },
        {
          name: "A benchmarking framework",
          by: "Xing et al. · Bioactive Materials · 2027",
          text: "Feng Guo's lab proposes a framework for benchmarking organoid computing systems. Online in November 2026; we give only its title.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/43034668/",
            },
          ],
        },
        {
          name: "Starting a lab",
          by: "Tanveer et al. · Patterns · 2025",
          text: "A practical guide: \"Starting a synthetic biological intelligence lab from scratch\".",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40486968/",
            },
          ],
        },
      ],
    },
    {
      title: "Ethics and governance",
      intro: "The reference texts, summarized in their own terms.",
      items: [
        {
          name: "ISSCR guidelines",
          by: "Version 1.2 · August 2025",
          text: "The 2025 update covers embryo models only; the rest remains as published in 2021. On organoids: no biological evidence, at this time, of an issue such as consciousness or pain perception that would warrant specialized oversight review.",
          links: [
            {
              label: "ISSCR",
              href: "https://www.isscr.org/guidelines",
            },
            {
              label: "Organoid section",
              href: "https://www.isscr.org/guidelines-online/laboratory-based-human-embryonic-stem-cell-research-embryo-research-and-related-research-activities",
            },
          ],
        },
        {
          name: "Baltimore declaration",
          by: "Hartung et al. · Frontiers in Science · 2023",
          text: "From the first organoid intelligence workshop, in February 2022. It calls for exploring the field while staying alert to any possibility that organoids could develop forms or aspects of consciousness.",
          links: [
            {
              label: "Paper",
              href: "https://www.frontiersin.org/journals/science/articles/10.3389/fsci.2023.1068159/full",
            },
          ],
        },
        {
          name: "US National Academies report",
          by: "National Academies Press · 2021",
          text: "\"The Emerging Field of Human Neural Organoids, Transplants, and Chimeras\" reviews the status of research, its benefits and risks, the ethical issues and governance mechanisms.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/33844487/",
            },
          ],
        },
        {
          name: "Asia Pacific recommendations",
          by: "Ishida et al. · Asian Bioethics Review · 2026",
          text: "A neuroethics working group recommends, among other things, robust informed consent processes and proportionate responses to consciousness concerns.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/42434108/",
            },
          ],
        },
        {
          name: "Consciousness and organoids: a review",
          by: "Van Gyseghem et al. · AJOB Neuroscience · 2026",
          text: "A mapping of the ethical and philosophical arguments: 51 sources screened, 24 analysed.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40632929/",
            },
          ],
        },
      ],
    },
    {
      title: "Six people to follow",
      intro: "Affiliations checked on the institution's or company's page in December 2026.",
      items: [
        {
          name: "Brett Kagan",
          by: "Cortical Labs",
          text: "Co-founder, CEO and chief scientist; first author of DishBrain.",
          links: [
            {
              label: "Cortical Labs",
              href: "https://corticallabs.com/company",
            },
          ],
        },
        {
          name: "Fred Jordan",
          by: "FinalSpark",
          text: "Co-CEO of FinalSpark and first author of the Neuroplatform paper.",
          links: [
            {
              label: "FinalSpark",
              href: "https://finalspark.com/team/",
            },
          ],
        },
        {
          name: "Feng Guo",
          by: "Indiana University Bloomington",
          text: "Associate professor of engineering; senior author of Brainoware.",
          links: [
            {
              label: "University page",
              href: "https://luddy.iu.edu/people/guo-feng.html",
            },
          ],
        },
        {
          name: "Alysson Muotri",
          by: "UC San Diego",
          text: "Professor of pediatrics; senior author of the 2019 oscillations study.",
          links: [
            {
              label: "Profile",
              href: "https://profiles.ucsd.edu/alysson.muotri",
            },
          ],
        },
        {
          name: "Madeline Lancaster",
          by: "MRC Laboratory of Molecular Biology, Cambridge",
          text: "First author of the 2013 cerebral organoids paper.",
          links: [
            {
              label: "MRC LMB",
              href: "https://mrclmb.ac.uk/research-leaders/madeline-lancaster/",
            },
          ],
        },
        {
          name: "Sergiu Pasca",
          by: "Stanford University",
          text: "Professor of psychiatry and behavioral sciences, known for work on organoids and assembloids.",
          links: [
            {
              label: "Profile",
              href: "https://profiles.stanford.edu/sergiu-pasca",
            },
          ],
        },
      ],
    },
    {
      title: "Meetings in 2027",
      intro: "We found no conference dedicated to organoid intelligence with published 2027 dates. These are the neighbouring meetings.",
      items: [
        {
          name: "Canadian Neuroscience Meeting",
          by: "June 6 to 9, 2027 · Calgary",
          text: "The 20th edition, at the Telus Convention Centre.",
          links: [
            {
              label: "CAN-ACN",
              href: "https://can-acn.org/meeting-2027/",
            },
          ],
        },
        {
          name: "ISSCR Annual Meeting",
          by: "June 15 to 18, 2027 · San Francisco",
          text: "The main stem cell research meeting, at Moscone West.",
          links: [
            {
              label: "ISSCR",
              href: "https://www.isscr.org/upcoming-events",
            },
          ],
        },
        {
          name: "MEA Meeting 2027",
          by: "July 7 to 9, 2027 · Aachen, Germany",
          text: "The international meeting on neural and electrogenic cell interfacing, at the Eurogress.",
          links: [
            {
              label: "MEA 2027",
              href: "https://www.mea2027.com/",
            },
          ],
        },
        {
          name: "Till & McCulloch Meetings",
          by: "November 8 to 10, 2027 · Montréal",
          text: "Canada's stem cell and regenerative medicine meeting, at Hôtel Bonaventure.",
          links: [
            {
              label: "Stem Cell Network",
              href: "https://stemcellnetwork.ca/till-mcculloch-meetings/",
            },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Platforms and hardware",
      intro: "What each company says on its own site. We found no posted prices.",
      items: [
        {
          name: "Cortical Labs CL1",
          href: "https://corticallabs.com/cl1.html",
          text: "A self-contained device, launched in March 2025, which the site says keeps neurons alive for up to 6 months.",
        },
        {
          name: "Cortical Cloud",
          href: "https://corticallabs.com/cloud",
          text: "Remote access: deploy code to real neurons with no lab or device. According to the company, the service has been open to the public since early 2026.",
        },
        {
          name: "FinalSpark Neuroplatform",
          href: "https://finalspark.com/neuroplatform/",
          text: "Round-the-clock remote access to organoids through a Python interface. Two plans, shared or dedicated, priced on request.",
        },
        {
          name: "MaxWell Biosystems",
          href: "https://www.mxwbio.com/applications/biocomputing",
          text: "High-density arrays: the MaxOne has 26,400 electrodes. Biocomputing is among the applications presented.",
        },
        {
          name: "3Brain",
          href: "https://www.3brain.com/products/single-well/biocam-duplex",
          text: "The BioCAM DupleX records and stimulates across 4,096 microelectrodes.",
        },
        {
          name: "Multi Channel Systems",
          href: "https://www.multichannelsystems.com/",
          text: "A Harvard Bioscience brand: MEA2100 systems, CMOS arrays and a mesh array for organoids.",
        },
      ],
    },
    {
      title: "Open tools and data",
      intro: "The licence is noted where it matters.",
      items: [
        {
          name: "CL API documentation",
          href: "https://docs.corticallabs.com/",
          text: "The guide to the CL1's programming interface, with a simulator for those without a device.",
        },
        {
          name: "cl-sdk",
          href: "https://github.com/Cortical-Labs/cl-sdk",
          text: "The CL API simulator. Its CC BY-NC 4.0 licence bars commercial use: the source is available, but it is not open source in the usual sense.",
        },
        {
          name: "FinalSpark data",
          href: "https://finalspark.com/neuroplatform/",
          text: "The company says it holds over 30 TB of recordings and offers them free to researchers, for non-commercial use.",
        },
        {
          name: "Braingeneers",
          href: "https://braingeneers.ucsc.edu/",
          text: "UC Santa Cruz's cerebral organoid project; its Python library braingeneerspy is MIT-licensed.",
        },
        {
          name: "SpikeInterface",
          href: "https://github.com/SpikeInterface/spikeinterface",
          text: "The common framework for spike sorting, MIT-licensed. The same group publishes MEArec, which simulates MEA recordings.",
        },
        {
          name: "Kilosort",
          href: "https://github.com/MouseLand/Kilosort",
          text: "A widely used spike sorter, under GPL-3.0.",
        },
        {
          name: "DANDI 001603",
          href: "https://dandiarchive.org/dandiset/001603",
          text: "\"Preconfigured neuronal firing sequences in human brain organoids\": about 322 GB of human organoid recordings.",
        },
        {
          name: "DANDI 001872",
          href: "https://dandiarchive.org/dandiset/001872",
          text: "\"The Statistical Analysis of Brain Organoid MEA Data\": about 261 GB.",
        },
      ],
    },
    {
      title: "In Canada",
      intro: "We verified papers, not programs, and found no Canadian biological computing company. Write to us if a lab is missing.",
      items: [
        {
          name: "Polytechnique Montréal and McGill",
          href: "https://pubmed.ncbi.nlm.nih.gov/42113887/",
          text: "Ebrahimi and colleagues (2026) describe PEDOT-coated printed circuit board electrodes for recording brain organoids; impedance is brought down to 3 to 5 kΩ at 1 kHz.",
        },
        {
          name: "University of Ottawa",
          href: "https://pubmed.ncbi.nlm.nih.gov/38371467/",
          text: "Ozgun and colleagues (2024) monitor in real time an assembloid coupled to a microelectrode array.",
        },
        {
          name: "A critical voice from Manitoba",
          href: "https://pubmed.ncbi.nlm.nih.gov/36863319/",
          text: "Fuat Balci of the University of Manitoba is the first author of the 2023 response to DishBrain.",
        },
        {
          name: "Two meetings in 2027",
          href: "https://can-acn.org/meeting-2027/",
          text: "The Canadian Neuroscience Meeting in Calgary in June, and the Till & McCulloch Meetings in Montréal in November.",
        },
      ],
    },
    {
      title: "From NeuroTechX",
      intro: "Where to go next on this site.",
      items: [
        {
          name: "Safety and ethics",
          href: "/safety-and-ethics",
          text: "Our guidance for experimenting responsibly.",
        },
        {
          name: "NeuroAI",
          href: "/neuroai",
          text: "The wider picture of AI and neuroscience.",
        },
        {
          name: "Neurorights",
          href: "/neurorights",
          text: "The law of neural data.",
        },
        {
          name: "EEG foundation models",
          href: "/eeg-foundation-models",
          text: "The other meeting point of machine learning and brain signals.",
        },
      ],
    },
  ],
  missing: "Something missing? Write to",
},
);
