import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against PubMed abstracts, US FDA device records and each organization's own site in
// December 2026. This page describes research and regulation; it is not medical advice.
export default bilingual<TopicText>(
{
  title: "Stimulation magnétique transcrânienne (SMT) et ses variantes",
  description: "La SMT en bref : les protocoles, ce que la FDA a autorisé, la thérapie par convulsions magnétiques, la SMT-EEG, le couplage coeur-cerveau, les nouvelles entreprises, les outils ouverts et le Canada.",
  eyebrow: "Apprendre",
  subtitle: "Une bobine posée sur le cuir chevelu, de brèves impulsions magnétiques et un courant induit dans le cortex. Depuis 1985, cette idée a donné des traitements autorisés pour la dépression, une thérapie par convulsions encore à l'étude et une façon de sonder le cerveau avec l'EEG. Cette page décrit la recherche et la réglementation; elle ne constitue pas un avis médical.",
  overview: {
    title: "Une bobine, plusieurs protocoles",
    body: [
      "Le principe. Barker et ses collègues ont décrit en 1985 la stimulation magnétique non invasive du cortex moteur humain. La SMT répétitive (SMTr) applique des trains d'impulsions; selon le NIMH, une séance dure de 3 à 40 minutes et un traitement courant compte une séance par jour, 5 jours par semaine, pendant 4 à 6 semaines.",
      "Les variantes. La stimulation thêta intermittente (iTBS) se donne en 3 minutes, contre 37,5 minutes pour une séance standard à 10 Hz. La SMT profonde utilise une bobine en H logée dans un casque. Les protocoles accélérés regroupent plusieurs séances par jour : le protocole de Stanford, mis au point par l'équipe de Nolan Williams (décédé en octobre 2025), donne 10 séances par jour pendant 5 jours avec un ciblage guidé par l'IRM fonctionnelle.",
      "Les convulsions magnétiques. La thérapie par convulsions magnétiques (MST) utilise une stimulation magnétique de forte puissance pour provoquer une convulsion sous anesthésie. Le but, selon le NIMH, est de garder l'efficacité des électrochocs en réduisant le risque d'effets cognitifs. Aux États-Unis, elle n'est offerte que dans le cadre d'essais cliniques.",
      "La SMT-EEG. Enregistrer l'EEG pendant la SMT donne une mesure directe de la réactivité du cortex et des connexions entre aires. On peut aussi déclencher l'impulsion selon la phase d'un rythme cérébral en temps réel. Jusqu'ici, les essais sur la dépression n'ont pas montré que cette synchronisation fait mieux que la SMTr habituelle.",
    ],
    links: [
      {
        label: "Primer, chapitre 9 : autoévaluation",
        href: "/learn/primer/tms",
      },
      {
        label: "Leçon : sécurité de la stimulation cérébrale",
        href: "/learn/brain-stimulation-safety",
      },
      {
        label: "Thérapies de stimulation cérébrale (NIMH)",
        href: "https://www.nimh.nih.gov/health/topics/brain-stimulation-therapies/brain-stimulation-therapies",
      },
    ],
  },
  entrySections: [
    {
      title: "Ce que la FDA a autorisé",
      intro: "Les dates sont celles des dossiers de la FDA des États-Unis. Nous n'avons pas vérifié les registres d'autres pays, ni les autorisations pour la migraine.",
      items: [
        {
          name: "NeuroStar (Neuronetics)",
          by: "Dépression · 7 octobre 2008",
          text: "Le premier système de SMT autorisé, par la voie De Novo (DEN070003). Le 22 mars 2024, l'indication a été étendue, comme traitement d'appoint, aux adolescents de 15 à 21 ans.",
          links: [
            {
              label: "Dossier de la FDA",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN070003",
            },
            {
              label: "Résumé de 2024",
              href: "https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231926.pdf",
            },
          ],
        },
        {
          name: "SMT profonde (BrainsWay)",
          by: "Dépression · 7 janvier 2013; trouble obsessionnel-compulsif · 17 août 2018",
          text: "Le système à bobine en H a été autorisé pour la dépression (K122288), puis pour le trouble obsessionnel-compulsif par la voie De Novo (DEN170078).",
          links: [
            {
              label: "Dossier de 2013",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K122288",
            },
            {
              label: "Dossier de 2018",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN170078",
            },
          ],
        },
        {
          name: "Stimulation thêta (MagVenture)",
          by: "14 août 2018",
          text: "Le système MagVita avec stimulation thêta a été autorisé (K173620), quelques mois après l'essai THREE-D.",
          links: [
            {
              label: "Dossier de la FDA",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K173620",
            },
          ],
        },
        {
          name: "SAINT (Magnus Medical)",
          by: "1er septembre 2022",
          text: "Le premier protocole accéléré autorisé (K220177) : le protocole de Stanford, vendu par Magnus Medical.",
          links: [
            {
              label: "Dossier de la FDA",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K220177",
            },
          ],
        },
        {
          name: "SMT accélérée (MagVenture)",
          by: "22 mai 2026",
          text: "Un deuxième système accéléré pour la dépression (K260189), autorisé en prenant le système de Magnus Medical comme dispositif de référence principal.",
          links: [
            {
              label: "Résumé de la FDA",
              href: "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260189.pdf",
            },
          ],
        },
        {
          name: "MeRT (Wave Neuroscience)",
          by: "3 juin 2026",
          text: "Un système qui règle la stimulation à partir de l'EEG au repos, autorisé (K260402) comme traitement d'appoint du trouble de stress post-traumatique chez l'adulte. L'autorisation ne couvre que cette indication.",
          links: [
            {
              label: "Résumé de la FDA",
              href: "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260402.pdf",
            },
          ],
        },
      ],
    },
    {
      title: "Thérapie par convulsions magnétiques",
      intro: "Holly Lisanby a mené cette approche du développement de l'appareil jusqu'aux premiers essais chez l'humain. Vingt-cinq ans plus tard, un essai de confirmation la compare aux électrochocs.",
      items: [
        {
          name: "La première comparaison randomisée",
          by: "Lisanby et al. · Neuropsychopharmacology · 2003",
          text: "Dix patients hospitalisés ont reçu la MST et les électrochocs. La MST a provoqué des convulsions tonico-cloniques chez tous, avec de meilleurs résultats que les électrochocs pour l'attention, l'amnésie rétrograde et la fluidité catégorielle.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/12865903/",
            },
          ],
        },
        {
          name: "L'étude ouverte de Toronto",
          by: "Daskalakis et al. · Neuropsychopharmacology · 2020",
          text: "Au CAMH, la MST à haute fréquence (100 Hz) a donné le taux de rémission le plus élevé, soit 33,3 %.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/31486777/",
            },
          ],
        },
        {
          name: "CREST-MST",
          by: "Blumberger et al. · Lancet Psychiatry · 2026",
          text: "239 personnes réparties au hasard dans trois centres universitaires au Canada et aux États-Unis. Rémission : 22,5 % avec la MST contre 27,8 % avec les électrochocs unilatéraux droits ultrabrefs, ce qui établit la non-infériorité de la MST. La mémoire autobiographique s'est détériorée chez 2,7 % des participants avec la MST contre 17,3 % avec les électrochocs. Le recrutement s'est terminé avant d'atteindre l'effectif prévu.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41997695/",
            },
            {
              label: "ClinicalTrials.gov",
              href: "https://clinicaltrials.gov/study/NCT03191058",
            },
          ],
        },
      ],
    },
    {
      title: "Sept articles pour commencer",
      intro: "Les chiffres viennent des résumés publiés.",
      items: [
        {
          name: "La première démonstration",
          by: "Barker, Jalinous, Freeston · Lancet · 1985",
          text: "La lettre qui décrit la stimulation magnétique non invasive du cortex moteur humain.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/2860322/",
            },
          ],
        },
        {
          name: "L'essai derrière la première autorisation",
          by: "O'Reardon et al. · Biological Psychiatry · 2007",
          text: "Un essai multicentrique sur la dépression majeure : la SMT active a fait mieux que la SMT simulée à la semaine 4, après une correction a posteriori, et les taux de rémission étaient environ deux fois plus élevés à la semaine 6.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/17573044/",
            },
          ],
        },
        {
          name: "OPT-TMS",
          by: "George et al. · Archives of General Psychiatry · 2010",
          text: "Un essai contrôlé par stimulation simulée : 14,1 % de rémission avec la SMTr active contre 5,1 % avec la stimulation simulée.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/20439832/",
            },
          ],
        },
        {
          name: "THREE-D",
          by: "Blumberger et al. · Lancet · 2018",
          text: "Mené à Toronto et à Vancouver : la stimulation thêta de 3 minutes s'est montrée non inférieure à la SMTr à 10 Hz de 37,5 minutes.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/29726344/",
            },
          ],
        },
        {
          name: "SMT profonde et trouble obsessionnel-compulsif",
          by: "Carmi et al. · American Journal of Psychiatry · 2019",
          text: "Taux de réponse de 38,1 % avec la stimulation active contre 11,1 % avec la stimulation simulée.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/31109199/",
            },
          ],
        },
        {
          name: "Le protocole de Stanford",
          by: "Cole et al. · American Journal of Psychiatry · 2022",
          text: "Un petit essai à double insu (14 personnes sous traitement actif, 15 sous traitement simulé) : quatre semaines après, le score MADRS avait baissé en moyenne de 52,5 % dans le groupe actif contre 11,1 % dans le groupe simulé.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/34711062/",
            },
          ],
        },
        {
          name: "La réplication",
          by: "Kratter et al. · World Psychiatry · 2026",
          text: "48 personnes : à un mois, 50,0 % de rémission dans le groupe actif contre 20,8 % dans le groupe simulé.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41536095/",
            },
          ],
        },
      ],
    },
    {
      title: "SMT-EEG",
      intro: "De la première mesure aux essais en boucle fermée. Les potentiels évoqués par la SMT contiennent aussi la réponse au clic et au contact de la bobine : c'est la principale difficulté de la méthode.",
      items: [
        {
          name: "La première mesure",
          by: "Ilmoniemi et al. · NeuroReport · 1997",
          text: "L'activation s'est propagée aux aires motrices voisines en 5 à 10 ms et aux régions homologues de l'autre hémisphère en 20 ms.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/9427322/",
            },
          ],
        },
        {
          name: "Le sommeil",
          by: "Massimini et al. · Science · 2005",
          text: "En sommeil lent, la réponse initiale est plus forte, mais elle s'éteint vite et ne se propage pas au-delà du site stimulé.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/16195466/",
            },
          ],
        },
        {
          name: "Un indice de la conscience",
          by: "Casali et al. · Science Translational Medicine · 2013",
          text: "L'indice de complexité perturbationnelle : on perturbe le cortex par SMT, puis on mesure la complexité de la réponse. Il a distingué le niveau de conscience chez des individus pendant l'éveil, le sommeil et l'anesthésie.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/23946194/",
            },
          ],
        },
        {
          name: "Stimuler au bon moment",
          by: "Zrenner et al. · Brain Stimulation · 2018",
          text: "Une SMTr déclenchée en temps réel dans l'état de forte excitabilité du rythme du cortex moteur a produit un effet de type potentialisation à long terme; dans l'état de faible excitabilité, aucun changement.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/29191438/",
            },
          ],
        },
        {
          name: "La mise en garde",
          by: "Conde et al. · NeuroImage · 2019",
          text: "Les potentiels évoqués par la vraie SMT ressemblaient de près à ceux d'une stimulation simulée réaliste, pour les composantes précoces comme tardives.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/30347282/",
            },
          ],
        },
        {
          name: "Les recommandations",
          by: "Hernandez-Pavon et al. · Brain Stimulation · 2023",
          text: "Un groupe d'experts fait le point sur la collecte et l'analyse des données de SMT-EEG et sur les questions ouvertes.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/36828303/",
            },
          ],
        },
        {
          name: "Un essai en boucle fermée",
          by: "George et al. · Brain Stimulation · 2023",
          text: "Dans la dépression résistante, la SMT synchronisée à l'EEG et la SMT non synchronisée ont toutes deux amélioré les patients, sans différence significative entre les groupes.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/38043646/",
            },
            {
              label: "Revue de 2026",
              href: "https://pubmed.ncbi.nlm.nih.gov/41764060/",
            },
          ],
        },
      ],
    },
    {
      title: "Le coeur comme témoin : le couplage coeur-cerveau",
      intro: "La SMT du cortex moteur fait bouger le pouce; la SMT préfrontale n'a pas de signe aussi simple. Le groupe de Martijn Arns à la fondation Brainclinics, à Nimègue, propose d'utiliser la fréquence cardiaque : une stimulation qui atteint la voie fronto-vagale fait suivre au coeur le cycle marche-arrêt de la stimulation. La méthode sert à choisir le site et l'intensité; elle reste un outil de recherche. Une entité issue de Brainclinics distribue un logiciel pour la mesurer.",
      items: [
        {
          name: "Les premiers résultats",
          by: "Iseger et al. · Brain Stimulation · 2017",
          text: "Dix sujets en bonne santé, sept sites de stimulation : F3 et F4 ont donné le plus fort ralentissement du coeur, mais chez 20 à 40 % des sujets le meilleur site était FC3 ou FC4. Les auteurs ont nommé la méthode SMT guidée par la réponse neurocardiaque (NCG-TMS).",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/28545770/",
            },
            {
              label: "L'explication de Brainclinics",
              href: "https://brainclinics.com/research/articles/tms-induced-heart-brain-coupling-hbc",
            },
          ],
        },
        {
          name: "Le couplage au rythme du protocole",
          by: "Dijkstra et al. · Biological Psychiatry Global Open Science · 2023",
          text: "À partir du seul électrocardiogramme, analysé à l'insu, les auteurs ont distingué les séances de stimulation thêta réelles des séances simulées (exactitude de 83 % et de 89,5 % dans deux études) et observé un effet dose-réponse propre au site. Ils qualifient ces résultats de préliminaires.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/37881544/",
            },
          ],
        },
        {
          name: "Une vérification indépendante",
          by: "Feng et al. · Translational Psychiatry · 2026",
          text: "Une équipe de Leipzig a mesuré le couplage sur trois séances chez des participants en bonne santé : il dépend du site et de l'intensité, avec les effets les plus constants au site F3 latéral, au-delà de l'influence de la douleur et des autres effets secondaires.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41654496/",
            },
          ],
        },
        {
          name: "Le lien avec la réponse clinique",
          by: "Dijkstra et al. · Brain Stimulation · 2025",
          text: "Une courte communication, sans résumé sur PubMed, dont le titre rapporte une association entre le couplage coeur-cerveau induit par la SMT et la réponse clinique précoce dans la dépression.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40976281/",
            },
            {
              label: "Heart-Brain Connect Live",
              href: "https://brainclinics.com/solutions/heart-brain-connect-live",
            },
          ],
        },
      ],
    },
    {
      title: "Six personnes à suivre",
      intro: "Les postes sont ceux qu'affichent leurs établissements en décembre 2026.",
      items: [
        {
          name: "Holly Lisanby",
          by: "Université d'État de l'Arizona",
          text: "Doyenne fondatrice de la John Shufeldt School of Medicine and Medical Engineering. Elle a quitté le NIMH en 2025, où elle dirigeait la Division de la recherche translationnelle et avait fondé l'unité de neuromodulation non invasive. Elle est connue pour avoir lancé la thérapie par convulsions magnétiques.",
          links: [
            {
              label: "Page de l'ASU",
              href: "https://search.asu.edu/profile/5421401",
            },
          ],
        },
        {
          name: "Daniel Blumberger",
          by: "CAMH · Université de Toronto",
          text: "Directeur scientifique du Temerty Centre for Therapeutic Brain Intervention, premier auteur de THREE-D et de CREST-MST.",
          links: [
            {
              label: "Page du CAMH",
              href: "https://www.camh.ca/en/science-and-research/science-and-research-staff-directory/danielblumberger",
            },
          ],
        },
        {
          name: "Jeff Daskalakis",
          by: "UC San Diego · UC Davis",
          text: "Directeur du département de psychiatrie de l'UC San Diego et auteur principal de CREST-MST. Il a été nommé doyen de l'école de médecine de l'UC Davis, poste qu'il occupera à compter du 4 janvier 2027.",
          links: [
            {
              label: "Annonce de l'UC Davis",
              href: "https://health.ucdavis.edu/news/headlines/zafiris-jeff-daskalakis-named-uc-davis-school-of-medicine-dean-/2026/11",
            },
          ],
        },
        {
          name: "Ulf Ziemann",
          by: "Université de Tübingen",
          text: "Dirige le groupe de recherche Brain Networks & Plasticity et est l'un des chercheurs principaux du projet ConnectToBrain du Conseil européen de la recherche; auteur principal de l'étude de 2018 sur la SMT déclenchée par l'EEG.",
          links: [
            {
              label: "Page de Tübingen",
              href: "https://www.medizin.uni-tuebingen.de/en-de/das-klinikum/mitarbeiter/1601",
            },
          ],
        },
        {
          name: "Christoph Zrenner",
          by: "Université de Toronto",
          text: "Professeur adjoint au département de psychiatrie; premier auteur de l'étude de 2018 sur la SMT déclenchée par l'EEG en temps réel.",
          links: [
            {
              label: "Page de l'Université de Toronto",
              href: "https://neuroscience.utoronto.ca/chrisoph-zrenner",
            },
          ],
        },
        {
          name: "Risto Ilmoniemi",
          by: "Université Aalto",
          text: "Conseiller principal au département de neurosciences et de génie biomédical. Il a travaillé sur la SMT naviguée, la SMT-EEG et la SMT multi-locus, et il a fondé Nexstim.",
          links: [
            {
              label: "Page d'Aalto",
              href: "https://www.aalto.fi/en/people/risto-ilmoniemi",
            },
          ],
        },
      ],
    },
    {
      title: "Rencontres en 2027",
      intro: "Dates et lieux tels qu'affichés par les organisateurs.",
      items: [
        {
          name: "7e International Brain Stimulation Conference",
          by: "Lyon · 21 au 24 février 2027",
          text: "Le grand congrès de la stimulation cérébrale, toutes techniques confondues.",
          links: [
            {
              label: "Site du congrès",
              href: "https://www.elsevier.com/events/conferences/all/international-brain-stimulation-conference",
            },
          ],
        },
        {
          name: "Masterclass SMT et psychédéliques de Brainclinics",
          by: "Nimègue, Pays-Bas · 17 au 19 mars 2027",
          text: "Trois jours organisés par la fondation Brainclinics, avec un cours de certification en SMT.",
          links: [
            {
              label: "Brainclinics",
              href: "https://brainclinics.com/masterclass/masterclass-2027",
            },
          ],
        },
        {
          name: "Congrès annuel de l'ISEN",
          by: "New York · 30 avril et 1er mai 2027",
          text: "L'International Society for ECT and Neurostimulation : le lieu où suivre les électrochocs et la thérapie par convulsions magnétiques.",
          links: [
            {
              label: "ISEN",
              href: "https://www.isen-ect.org/programs---events",
            },
          ],
        },
        {
          name: "13e Science Factory : école d'été et atelier de SMT-EEG",
          by: "Espoo, Finlande · 1er au 6 juin 2027",
          text: "Organisée par l'Université Aalto pour les chercheurs qui débutent en SMT-EEG.",
          links: [
            {
              label: "Aalto",
              href: "https://www.aalto.fi/en/events/13th-science-factory-tms-eeg-summer-school-and-workshop",
            },
          ],
        },
        {
          name: "Congrès annuel de la Clinical TMS Society",
          by: "Chicago · 24 au 26 juin 2027",
          text: "Le congrès des cliniciens, précédé du cours PULSES les 23 et 24 juin.",
          links: [
            {
              label: "Clinical TMS Society",
              href: "https://clinicaltmssociety.org/annual-meeting",
            },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "De nouvelles entreprises",
      intro: "Des entreprises qui changent la façon de donner la stimulation magnétique. Leur présence ici n'est pas une recommandation.",
      items: [
        {
          name: "Ampa",
          href: "https://www.ampahealth.com",
          text: "Un système portable guidé par caméra, l'Ampa One, autorisé par la FDA pour la dépression le 13 février 2025 (K243319). Jonathan Downar, auteur principal de THREE-D, en est cofondateur. L'entreprise présente son programme d'une journée comme de la recherche.",
        },
        {
          name: "Magnetic Tides",
          href: "https://www.magnetictides.com",
          text: "Une entreprise issue de l'UC Berkeley, fondée en 2019 par Ludovica Labruna, Daniel Sheltraw et Richard Ivry. Sa méthode, la perturbation magnétique transcrânienne à l'échelle du kilohertz (kTMP), induit des champs électriques sous le seuil, sans sensation perceptible. Elle vise la récupération après un AVC et a reçu de la FDA la désignation de dispositif novateur (Breakthrough Device); elle n'est pas autorisée à la vente.",
        },
        {
          name: "Magnus Medical",
          href: "https://www.magnusmedical.com",
          text: "Vend le système SAINT, le protocole accéléré de Stanford, autorisé en 2022.",
        },
        {
          name: "Wave Neuroscience",
          href: "https://www.waveneuro.com",
          text: "Le système MeRT, guidé par l'EEG, autorisé en 2026 comme traitement d'appoint du trouble de stress post-traumatique chez l'adulte.",
        },
        {
          name: "sync2brain",
          href: "https://www.sync2brain.com",
          text: "SMT synchronisée à l'EEG en temps réel : le bossdevice, en versions recherche et médicale.",
        },
      ],
    },
    {
      title: "Les fabricants établis",
      intro: "Où lire les fiches techniques et les indications.",
      items: [
        {
          name: "Neuronetics",
          href: "https://neurostar.com",
          text: "NeuroStar, le premier système autorisé pour la dépression.",
        },
        {
          name: "BrainsWay",
          href: "https://www.brainsway.com",
          text: "La SMT profonde à bobine en H.",
        },
        {
          name: "MagVenture",
          href: "https://magventure.com",
          text: "Stimulateurs conçus et fabriqués au Danemark, pour la clinique et la recherche.",
        },
        {
          name: "Magstim",
          href: "https://www.magstim.com",
          text: "Fabricant britannique de stimulateurs, membre du groupe Welcony.",
        },
        {
          name: "Nexstim",
          href: "https://www.nexstim.com",
          text: "SMT naviguée à partir de l'imagerie 3D, d'Helsinki.",
        },
        {
          name: "Axilum Robotics",
          href: "https://www.axilumrobotics.com",
          text: "Des robots conçus pour positionner la bobine de SMT.",
        },
      ],
    },
    {
      title: "Outils et données ouverts",
      intro: "De quoi simuler, piloter et analyser sans rien acheter.",
      items: [
        {
          name: "SimNIBS",
          href: "https://simnibs.github.io/simnibs/",
          text: "Logiciel libre de simulation des champs électriques de la stimulation non invasive.",
        },
        {
          name: "TESA",
          href: "https://nigelrogasch.github.io/TESA/",
          text: "Extension libre d'EEGLAB pour nettoyer et analyser les données de SMT-EEG.",
        },
        {
          name: "Tutoriel SMT-EEG de FieldTrip",
          href: "https://www.fieldtriptoolbox.org/tutorial/tms/tms-eeg/",
          text: "Un tutoriel pas à pas sur le traitement des jeux de données de SMT-EEG.",
        },
        {
          name: "MagPy",
          href: "https://github.com/nicolasmcnair/magpy",
          text: "Bibliothèque Python pour piloter les stimulateurs Magstim par liaison série.",
        },
        {
          name: "OpenNeuro ds002094",
          href: "https://openneuro.org/datasets/ds002094",
          text: "Un jeu de données de SMT-EEG à impulsion unique en boucle ouverte, 20 sujets.",
        },
        {
          name: "OpenNeuro ds005779",
          href: "https://openneuro.org/datasets/ds005779",
          text: "SMT en temps réel selon l'état cérébral chez des adultes en bonne santé, 19 sujets.",
        },
      ],
    },
    {
      title: "Au Canada",
      intro: "Deux des essais ci-dessus, THREE-D et CREST-MST, ont été menés en partie ici.",
      items: [
        {
          name: "Temerty Centre, CAMH",
          href: "https://www.camh.ca/en/science-and-research/institutes-and-centres/temerty-centre-for-therapeutic-brain-intervention",
          text: "À Toronto, le centre de Daniel Blumberger, d'où viennent THREE-D et les travaux canadiens sur la MST.",
        },
        {
          name: "Laboratoire NINET, UBC",
          href: "https://centreforbrainhealth.ca/vila-rodriguez-fidel",
          text: "À Vancouver, le laboratoire de Fidel Vila-Rodriguez, qui se décrit comme le seul centre au Canada à offrir la SMT et la stimulation transcrânienne à courant continu pendant l'IRM fonctionnelle.",
        },
        {
          name: "Programme provincial de l'Ontario",
          href: "https://ontariohealth.ca/clinical/mental-health-addictions/neurostimulation-program",
          text: "En Ontario, les adultes atteints de dépression résistante au traitement ont accès à la SMTr financée par l'État, par l'entremise de 10 réseaux. Nous n'avons pas vérifié les autres provinces.",
        },
        {
          name: "Rogue Research",
          href: "https://www.rogue-research.com",
          text: "À Montréal, le fabricant du système de neuronavigation Brainsight.",
        },
      ],
    },
    {
      title: "Chez NeuroTechX",
      intro: "Pour aller plus loin sur ce site.",
      items: [
        {
          name: "Primer, chapitre 9",
          href: "/learn/primer/tms",
          text: "L'autoévaluation du chapitre sur la SMT.",
        },
        {
          name: "Interférence temporelle",
          href: "/temporal-interference",
          text: "Une autre voie non invasive vers les structures profondes, par courants électriques.",
        },
        {
          name: "Ultrasons focalisés",
          href: "/focused-ultrasound",
          text: "La neuromodulation par ultrasons et ses outils.",
        },
        {
          name: "Sécurité de la stimulation cérébrale",
          href: "/learn/brain-stimulation-safety",
          text: "Ce qu'il faut savoir avant d'expérimenter.",
        },
      ],
    },
  ],
  missing: "Il manque quelque chose? Écrivez à",
},
{
  title: "Transcranial magnetic stimulation (TMS) and its variants",
  description: "TMS in brief: the protocols, what the FDA has cleared, magnetic seizure therapy, TMS-EEG, heart-brain coupling, the newer companies, open tools and Canada.",
  eyebrow: "Learn",
  subtitle: "A coil on the scalp, brief magnetic pulses and a current induced in the cortex. Since 1985 that idea has produced cleared treatments for depression, a seizure therapy still under study and a way to probe the brain with EEG. This page describes research and regulation; it is not medical advice.",
  overview: {
    title: "One coil, many protocols",
    body: [
      "The principle. Barker and colleagues described non-invasive magnetic stimulation of the human motor cortex in 1985. Repetitive TMS (rTMS) delivers trains of pulses; according to NIMH, a session lasts 3 to 40 minutes and a typical course is one session a day, 5 days a week, for 4 to 6 weeks.",
      "The variants. Intermittent theta burst stimulation (iTBS) is delivered in 3 minutes, against 37.5 minutes for a standard 10 Hz session. Deep TMS uses an H-coil housed in a helmet. Accelerated protocols pack several sessions into a day: the Stanford protocol, developed by the team of Nolan Williams (who died in October 2025), gives 10 sessions a day for 5 days with targeting guided by functional MRI.",
      "Magnetic seizures. Magnetic seizure therapy (MST) uses high-powered magnetic stimulation to induce a seizure under anesthesia. The goal, according to NIMH, is to keep the effectiveness of electroconvulsive therapy (ECT) while reducing the risk of cognitive side effects. In the United States it is available only in clinical trials.",
      "TMS-EEG. Recording EEG during TMS gives a direct measure of cortical reactivity and of connections between areas. The pulse can also be triggered on the phase of a brain rhythm in real time. So far, depression trials have not shown that this synchronization does better than ordinary rTMS.",
    ],
    links: [
      {
        label: "Primer, chapter 9: self-check",
        href: "/learn/primer/tms",
      },
      {
        label: "Lesson: brain stimulation safety",
        href: "/learn/brain-stimulation-safety",
      },
      {
        label: "Brain stimulation therapies (NIMH)",
        href: "https://www.nimh.nih.gov/health/topics/brain-stimulation-therapies/brain-stimulation-therapies",
      },
    ],
  },
  entrySections: [
    {
      title: "What the FDA has cleared",
      intro: "Dates are from the US FDA's own records. We did not check other countries' registers, or the migraine clearances.",
      items: [
        {
          name: "NeuroStar (Neuronetics)",
          by: "Depression · October 7, 2008",
          text: "The first TMS system authorized, through the De Novo route (DEN070003). On March 22, 2024 the indication was extended, as an adjunct, to adolescents aged 15 to 21.",
          links: [
            {
              label: "FDA record",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN070003",
            },
            {
              label: "2024 summary",
              href: "https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231926.pdf",
            },
          ],
        },
        {
          name: "Deep TMS (BrainsWay)",
          by: "Depression · January 7, 2013; obsessive-compulsive disorder · August 17, 2018",
          text: "The H-coil system was cleared for depression (K122288), then authorized for obsessive-compulsive disorder through the De Novo route (DEN170078).",
          links: [
            {
              label: "2013 record",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K122288",
            },
            {
              label: "2018 record",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN170078",
            },
          ],
        },
        {
          name: "Theta burst (MagVenture)",
          by: "August 14, 2018",
          text: "The MagVita system with theta burst stimulation was cleared (K173620), a few months after the THREE-D trial.",
          links: [
            {
              label: "FDA record",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K173620",
            },
          ],
        },
        {
          name: "SAINT (Magnus Medical)",
          by: "September 1, 2022",
          text: "The first accelerated protocol cleared (K220177): the Stanford protocol, sold by Magnus Medical.",
          links: [
            {
              label: "FDA record",
              href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K220177",
            },
          ],
        },
        {
          name: "Accelerated TMS (MagVenture)",
          by: "May 22, 2026",
          text: "A second accelerated system for depression (K260189), cleared with the Magnus Medical system as its primary predicate device.",
          links: [
            {
              label: "FDA summary",
              href: "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260189.pdf",
            },
          ],
        },
        {
          name: "MeRT (Wave Neuroscience)",
          by: "June 3, 2026",
          text: "A system that sets stimulation from resting EEG, cleared (K260402) as an adjunct treatment for post-traumatic stress disorder in adults. The clearance covers that indication only.",
          links: [
            {
              label: "FDA summary",
              href: "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260402.pdf",
            },
          ],
        },
      ],
    },
    {
      title: "Magnetic seizure therapy",
      intro: "Holly Lisanby took this approach from device development to the first trials in humans. Twenty-five years later, a confirmatory trial compares it with ECT.",
      items: [
        {
          name: "The first randomized comparison",
          by: "Lisanby et al. · Neuropsychopharmacology · 2003",
          text: "Ten inpatients received both MST and ECT. MST elicited tonic-clonic seizures in all of them, and was superior to ECT on measures of attention, retrograde amnesia and category fluency.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/12865903/",
            },
          ],
        },
        {
          name: "The Toronto open-label study",
          by: "Daskalakis et al. · Neuropsychopharmacology · 2020",
          text: "At CAMH, high-frequency (100 Hz) MST produced the highest remission rate, 33.3%.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/31486777/",
            },
          ],
        },
        {
          name: "CREST-MST",
          by: "Blumberger et al. · Lancet Psychiatry · 2026",
          text: "239 people randomly assigned at three academic centres in Canada and the USA. Remission: 22.5% with MST against 27.8% with right unilateral ultra-brief ECT, establishing non-inferiority of MST. Autobiographical memory worsened in 2.7% of participants with MST against 17.3% with ECT. Enrolment ended before reaching the intended sample size.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41997695/",
            },
            {
              label: "ClinicalTrials.gov",
              href: "https://clinicaltrials.gov/study/NCT03191058",
            },
          ],
        },
      ],
    },
    {
      title: "Seven papers to start with",
      intro: "The numbers come from the published abstracts.",
      items: [
        {
          name: "The first demonstration",
          by: "Barker, Jalinous, Freeston · Lancet · 1985",
          text: "The letter describing non-invasive magnetic stimulation of the human motor cortex.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/2860322/",
            },
          ],
        },
        {
          name: "The trial behind the first authorization",
          by: "O'Reardon et al. · Biological Psychiatry · 2007",
          text: "A multisite trial in major depression: active TMS was superior to sham at week 4, after a post hoc correction, and remission rates were approximately twofold higher at week 6.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/17573044/",
            },
          ],
        },
        {
          name: "OPT-TMS",
          by: "George et al. · Archives of General Psychiatry · 2010",
          text: "A sham-controlled trial: 14.1% remission with active rTMS against 5.1% with sham.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/20439832/",
            },
          ],
        },
        {
          name: "THREE-D",
          by: "Blumberger et al. · Lancet · 2018",
          text: "Run in Toronto and Vancouver: 3-minute theta burst stimulation was non-inferior to 37.5-minute 10 Hz rTMS.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/29726344/",
            },
          ],
        },
        {
          name: "Deep TMS for obsessive-compulsive disorder",
          by: "Carmi et al. · American Journal of Psychiatry · 2019",
          text: "Response rates of 38.1% with active stimulation against 11.1% with sham.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/31109199/",
            },
          ],
        },
        {
          name: "The Stanford protocol",
          by: "Cole et al. · American Journal of Psychiatry · 2022",
          text: "A small double-blind trial (14 people on active treatment, 15 on sham): four weeks later the MADRS score had fallen by a mean of 52.5% in the active group against 11.1% in the sham group.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/34711062/",
            },
          ],
        },
        {
          name: "The replication",
          by: "Kratter et al. · World Psychiatry · 2026",
          text: "48 people: at one month, remission in 50.0% of the active group against 20.8% of the sham group.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41536095/",
            },
          ],
        },
      ],
    },
    {
      title: "TMS-EEG",
      intro: "From the first measurement to closed-loop trials. TMS-evoked potentials also contain the response to the coil's click and touch: that is the method's main difficulty.",
      items: [
        {
          name: "The first measurement",
          by: "Ilmoniemi et al. · NeuroReport · 1997",
          text: "Activation spread to adjacent motor areas within 5 to 10 ms and to homologous regions of the opposite hemisphere within 20 ms.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/9427322/",
            },
          ],
        },
        {
          name: "Sleep",
          by: "Massimini et al. · Science · 2005",
          text: "In non-REM sleep the initial response is stronger, but it is rapidly extinguished and does not propagate beyond the stimulation site.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/16195466/",
            },
          ],
        },
        {
          name: "An index of consciousness",
          by: "Casali et al. · Science Translational Medicine · 2013",
          text: "The perturbational complexity index: perturb the cortex with TMS, then measure the complexity of the response. It discriminated the level of consciousness in single individuals during wakefulness, sleep and anesthesia.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/23946194/",
            },
          ],
        },
        {
          name: "Stimulating at the right moment",
          by: "Zrenner et al. · Brain Stimulation · 2018",
          text: "rTMS triggered in real time at the high-excitability state of the motor cortex rhythm produced a long-term-potentiation-like effect; at the low-excitability state, no change.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/29191438/",
            },
          ],
        },
        {
          name: "The caution",
          by: "Conde et al. · NeuroImage · 2019",
          text: "Potentials evoked by real TMS closely resembled those evoked by realistic sham TMS, for early and late components alike.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/30347282/",
            },
          ],
        },
        {
          name: "The recommendations",
          by: "Hernandez-Pavon et al. · Brain Stimulation · 2023",
          text: "An expert group sets out recommendations and open issues for collecting and analyzing TMS-EEG data.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/36828303/",
            },
          ],
        },
        {
          name: "A closed-loop trial",
          by: "George et al. · Brain Stimulation · 2023",
          text: "In treatment-resistant depression, EEG-synchronized and unsynchronized TMS both improved patients, with no significant between-group differences.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/38043646/",
            },
            {
              label: "2026 review",
              href: "https://pubmed.ncbi.nlm.nih.gov/41764060/",
            },
          ],
        },
      ],
    },
    {
      title: "The heart as a read-out: heart-brain coupling",
      intro: "Motor TMS makes the thumb twitch; prefrontal TMS has no sign that simple. Martijn Arns's group at the Brainclinics Foundation in Nijmegen proposes using heart rate: stimulation that reaches the frontal-vagal pathway makes the heart follow the on/off cycle of the stimulation. The method is meant for choosing the site and the intensity; it remains a research tool. A Brainclinics spin-off distributes software to measure it.",
      items: [
        {
          name: "The first results",
          by: "Iseger et al. · Brain Stimulation · 2017",
          text: "Ten healthy subjects, seven stimulation sites: F3 and F4 gave the largest heart rate deceleration, but in 20 to 40% of subjects the best site was FC3 or FC4. The authors named the method neuro-cardiac-guided TMS (NCG-TMS).",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/28545770/",
            },
            {
              label: "Brainclinics explainer",
              href: "https://brainclinics.com/research/articles/tms-induced-heart-brain-coupling-hbc",
            },
          ],
        },
        {
          name: "Coupling at the rhythm of the protocol",
          by: "Dijkstra et al. · Biological Psychiatry Global Open Science · 2023",
          text: "From the electrocardiogram alone, analyzed blind, the authors told real theta burst sessions from sham ones (accuracy 83% and 89.5% in two studies) and saw a site-specific dose-response effect. They call these results preliminary.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/37881544/",
            },
          ],
        },
        {
          name: "An independent check",
          by: "Feng et al. · Translational Psychiatry · 2026",
          text: "A Leipzig team measured the coupling over three sessions in healthy participants: it depends on site and intensity, with the most consistent effects at the F3 lateral site, beyond the influence of pain and other side effects.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/41654496/",
            },
          ],
        },
        {
          name: "The link with clinical response",
          by: "Dijkstra et al. · Brain Stimulation · 2025",
          text: "A short report, with no abstract on PubMed, whose title reports an association between TMS-induced heart-brain coupling and early clinical response in depression.",
          links: [
            {
              label: "PubMed",
              href: "https://pubmed.ncbi.nlm.nih.gov/40976281/",
            },
            {
              label: "Heart-Brain Connect Live",
              href: "https://brainclinics.com/solutions/heart-brain-connect-live",
            },
          ],
        },
      ],
    },
    {
      title: "Six people to follow",
      intro: "Positions are those shown by their institutions in December 2026.",
      items: [
        {
          name: "Holly Lisanby",
          by: "Arizona State University",
          text: "Founding Dean of the John Shufeldt School of Medicine and Medical Engineering. She left NIMH in 2025, where she directed the Division of Translational Research and founded the Noninvasive Neuromodulation Unit. She is known for pioneering magnetic seizure therapy.",
          links: [
            {
              label: "ASU page",
              href: "https://search.asu.edu/profile/5421401",
            },
          ],
        },
        {
          name: "Daniel Blumberger",
          by: "CAMH · University of Toronto",
          text: "Scientific director of the Temerty Centre for Therapeutic Brain Intervention, first author of THREE-D and CREST-MST.",
          links: [
            {
              label: "CAMH page",
              href: "https://www.camh.ca/en/science-and-research/science-and-research-staff-directory/danielblumberger",
            },
          ],
        },
        {
          name: "Jeff Daskalakis",
          by: "UC San Diego · UC Davis",
          text: "Chair of psychiatry at UC San Diego and senior author of CREST-MST. He has been named dean of the UC Davis School of Medicine, starting January 4, 2027.",
          links: [
            {
              label: "UC Davis announcement",
              href: "https://health.ucdavis.edu/news/headlines/zafiris-jeff-daskalakis-named-uc-davis-school-of-medicine-dean-/2026/11",
            },
          ],
        },
        {
          name: "Ulf Ziemann",
          by: "University of Tübingen",
          text: "Heads the Brain Networks & Plasticity research group and is a principal investigator of the European Research Council's ConnectToBrain project; senior author of the 2018 study on EEG-triggered TMS.",
          links: [
            {
              label: "Tübingen page",
              href: "https://www.medizin.uni-tuebingen.de/en-de/das-klinikum/mitarbeiter/1601",
            },
          ],
        },
        {
          name: "Christoph Zrenner",
          by: "University of Toronto",
          text: "Assistant professor in the Department of Psychiatry; first author of the 2018 study on real-time EEG-triggered TMS.",
          links: [
            {
              label: "University of Toronto page",
              href: "https://neuroscience.utoronto.ca/chrisoph-zrenner",
            },
          ],
        },
        {
          name: "Risto Ilmoniemi",
          by: "Aalto University",
          text: "Senior Advisor in the Department of Neuroscience and Biomedical Engineering. He has worked on navigated TMS, TMS-EEG and multi-locus TMS, and founded Nexstim.",
          links: [
            {
              label: "Aalto page",
              href: "https://www.aalto.fi/en/people/risto-ilmoniemi",
            },
          ],
        },
      ],
    },
    {
      title: "Meetings in 2027",
      intro: "Dates and places as posted by the organizers.",
      items: [
        {
          name: "7th International Brain Stimulation Conference",
          by: "Lyon · February 21 to 24, 2027",
          text: "The large brain stimulation congress, across all techniques.",
          links: [
            {
              label: "Conference site",
              href: "https://www.elsevier.com/events/conferences/all/international-brain-stimulation-conference",
            },
          ],
        },
        {
          name: "Brainclinics TMS & Psychedelic Masterclass",
          by: "Nijmegen, the Netherlands · March 17 to 19, 2027",
          text: "Three days organized by the Brainclinics Foundation, with a TMS certification course.",
          links: [
            {
              label: "Brainclinics",
              href: "https://brainclinics.com/masterclass/masterclass-2027",
            },
          ],
        },
        {
          name: "ISEN annual meeting",
          by: "New York · April 30 and May 1, 2027",
          text: "The International Society for ECT and Neurostimulation: the place to follow ECT and magnetic seizure therapy.",
          links: [
            {
              label: "ISEN",
              href: "https://www.isen-ect.org/programs---events",
            },
          ],
        },
        {
          name: "13th Science Factory: TMS-EEG Summer School and Workshop",
          by: "Espoo, Finland · June 1 to 6, 2027",
          text: "Organized by Aalto University for researchers starting out in TMS-EEG.",
          links: [
            {
              label: "Aalto",
              href: "https://www.aalto.fi/en/events/13th-science-factory-tms-eeg-summer-school-and-workshop",
            },
          ],
        },
        {
          name: "Clinical TMS Society annual meeting",
          by: "Chicago · June 24 to 26, 2027",
          text: "The clinicians' meeting, preceded by the PULSES course on June 23 and 24.",
          links: [
            {
              label: "Clinical TMS Society",
              href: "https://clinicaltmssociety.org/annual-meeting",
            },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Newer companies",
      intro: "Companies changing how magnetic stimulation is delivered. A listing here is not an endorsement.",
      items: [
        {
          name: "Ampa",
          href: "https://www.ampahealth.com",
          text: "A portable, camera-guided system, the Ampa One, cleared by the FDA for depression on February 13, 2025 (K243319). Jonathan Downar, senior author of THREE-D, is a co-founder. The company presents its one-day program as research.",
        },
        {
          name: "Magnetic Tides",
          href: "https://www.magnetictides.com",
          text: "A UC Berkeley spin-out founded in 2019 by Ludovica Labruna, Daniel Sheltraw and Richard Ivry. Its method, kilohertz transcranial magnetic perturbation (kTMP), induces subthreshold electric fields with no perceptible sensation. It targets recovery after stroke and has FDA Breakthrough Device designation; it is not cleared for sale.",
        },
        {
          name: "Magnus Medical",
          href: "https://www.magnusmedical.com",
          text: "Sells the SAINT system, the accelerated Stanford protocol, cleared in 2022.",
        },
        {
          name: "Wave Neuroscience",
          href: "https://www.waveneuro.com",
          text: "The EEG-guided MeRT system, cleared in 2026 as an adjunct treatment for post-traumatic stress disorder in adults.",
        },
        {
          name: "sync2brain",
          href: "https://www.sync2brain.com",
          text: "Real-time EEG-synchronized TMS: the bossdevice, in research and medical versions.",
        },
      ],
    },
    {
      title: "Established makers",
      intro: "Where to read the specifications and indications.",
      items: [
        {
          name: "Neuronetics",
          href: "https://neurostar.com",
          text: "NeuroStar, the first system authorized for depression.",
        },
        {
          name: "BrainsWay",
          href: "https://www.brainsway.com",
          text: "Deep TMS with the H-coil.",
        },
        {
          name: "MagVenture",
          href: "https://magventure.com",
          text: "Stimulators designed and produced in Denmark, for clinic and research.",
        },
        {
          name: "Magstim",
          href: "https://www.magstim.com",
          text: "A British stimulator maker, part of the Welcony group.",
        },
        {
          name: "Nexstim",
          href: "https://www.nexstim.com",
          text: "Navigated TMS based on 3D imaging, from Helsinki.",
        },
        {
          name: "Axilum Robotics",
          href: "https://www.axilumrobotics.com",
          text: "Robots designed to position the TMS coil.",
        },
      ],
    },
    {
      title: "Open tools and data",
      intro: "Enough to simulate, control and analyze without buying anything.",
      items: [
        {
          name: "SimNIBS",
          href: "https://simnibs.github.io/simnibs/",
          text: "Open-source software for simulating the electric fields of non-invasive brain stimulation.",
        },
        {
          name: "TESA",
          href: "https://nigelrogasch.github.io/TESA/",
          text: "An open-source EEGLAB extension for cleaning and analyzing TMS-EEG data.",
        },
        {
          name: "FieldTrip TMS-EEG tutorial",
          href: "https://www.fieldtriptoolbox.org/tutorial/tms/tms-eeg/",
          text: "A step-by-step tutorial on dealing with TMS-EEG datasets.",
        },
        {
          name: "MagPy",
          href: "https://github.com/nicolasmcnair/magpy",
          text: "A Python toolbox for controlling Magstim stimulators over a serial connection.",
        },
        {
          name: "OpenNeuro ds002094",
          href: "https://openneuro.org/datasets/ds002094",
          text: "A single-pulse open-loop TMS-EEG dataset, 20 subjects.",
        },
        {
          name: "OpenNeuro ds005779",
          href: "https://openneuro.org/datasets/ds005779",
          text: "Real-time brain state-dependent TMS in healthy adults, 19 subjects.",
        },
      ],
    },
    {
      title: "In Canada",
      intro: "Two of the trials above, THREE-D and CREST-MST, were run partly here.",
      items: [
        {
          name: "Temerty Centre, CAMH",
          href: "https://www.camh.ca/en/science-and-research/institutes-and-centres/temerty-centre-for-therapeutic-brain-intervention",
          text: "In Toronto, Daniel Blumberger's centre, home of THREE-D and the Canadian MST work.",
        },
        {
          name: "NINET Lab, UBC",
          href: "https://centreforbrainhealth.ca/vila-rodriguez-fidel",
          text: "In Vancouver, Fidel Vila-Rodriguez's lab, which describes itself as the only centre in Canada with both simultaneous TMS-fMRI and tDCS-fMRI.",
        },
        {
          name: "Ontario's provincial program",
          href: "https://ontariohealth.ca/clinical/mental-health-addictions/neurostimulation-program",
          text: "In Ontario, adults with treatment-resistant depression can access publicly funded rTMS through 10 networks. We did not check the other provinces.",
        },
        {
          name: "Rogue Research",
          href: "https://www.rogue-research.com",
          text: "In Montréal, the maker of the Brainsight neuronavigation system.",
        },
      ],
    },
    {
      title: "From NeuroTechX",
      intro: "Where to go next on this site.",
      items: [
        {
          name: "Primer, chapter 9",
          href: "/learn/primer/tms",
          text: "The self-check for the TMS chapter.",
        },
        {
          name: "Temporal interference",
          href: "/temporal-interference",
          text: "Another non-invasive route to deep structures, using electric currents.",
        },
        {
          name: "Focused ultrasound",
          href: "/focused-ultrasound",
          text: "Neuromodulation with ultrasound and its tools.",
        },
        {
          name: "Brain stimulation safety",
          href: "/learn/brain-stimulation-safety",
          text: "What to know before experimenting.",
        },
      ],
    },
  ],
  missing: "Something missing? Write to",
},
);
