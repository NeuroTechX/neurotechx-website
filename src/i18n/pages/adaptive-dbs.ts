import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against FDA premarket approval records, PubMed and each organization's own site
// in December 2026. Claims found only in press coverage are left out.
export default bilingual<TopicText>(
{
  title: "Stimulation cérébrale profonde adaptative",
  description: "La stimulation cérébrale profonde adaptative et en boucle fermée en bref : ce qui est autorisé, les rencontres, les articles clés, les fabricants, et les outils et données ouverts.",
  eyebrow: "Apprendre",
  subtitle: "La stimulation cérébrale profonde (SCP, ou DBS en anglais) envoie des impulsions électriques par des électrodes implantées dans le cerveau. La version classique stimule en continu, avec des réglages fixes. La version adaptative, dite en boucle fermée, mesure un signal du cerveau et ajuste la stimulation d'elle-même. Cette page rassemble ce qui est autorisé, les rencontres, les articles et les outils ouverts du domaine.",
  overview: {
    title: "De la stimulation continue à la boucle fermée",
    body: [
      "Le principe. Dans la maladie de Parkinson, l'activité bêta (de 13 à 30 Hz) enregistrée dans le noyau sous-thalamique suit l'état moteur. Un stimulateur adaptatif module l'amplitude de la stimulation en temps réel à partir de ce signal.",
      "Ce qui est autorisé pour la maladie de Parkinson. La FDA a approuvé la fonction BrainSense Adaptive DBS de Medtronic le 20 février 2025; le marquage CE avait été annoncé en janvier 2025. AlphaDBS, de Newronika, porte le marquage CE et reste expérimental aux États-Unis.",
      "Ce qui existe pour l'épilepsie. Le système RNS de NeuroPace, approuvé par la FDA en novembre 2013, détecte l'activité anormale et y répond par une stimulation, chez des adultes atteints de crises focales réfractaires aux médicaments.",
    ],
    links: [
      { label: "Primer, chapitre 10 : autoévaluation", href: "/learn/primer/dbs" },
      { label: "Dossier de la FDA : Medtronic", href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P960009S478" },
      { label: "Dossier de la FDA : NeuroPace", href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P100026" },
      { label: "Nouvelles de Newronika", href: "https://www.newronika.com/news" },
    ],
  },
  entrySections: [
    {
      title: "Les rencontres du domaine",
      intro: "",
      items: [
        {
          name: "NANS 2027",
          by: "North American Neuromodulation Society · 21 au 24 janvier 2027 · Las Vegas",
          text: "La rencontre annuelle de la North American Neuromodulation Society, sur le thème « Neuromodulation Without Boundaries ». La période de soumission des résumés est close.",
          links: [{ label: "NANS 2027", href: "https://www.nans.org/overview/" }],
        },
        {
          name: "7th International Brain Stimulation Conference",
          by: "Elsevier · 21 au 24 février 2027 · Lyon",
          text: "La conférence de la revue Brain Stimulation, qui couvre la stimulation invasive et non invasive. La période de soumission est close.",
          links: [{ label: "Brain Stimulation Conference", href: "https://www.elsevier.com/events/conferences/all/international-brain-stimulation-conference" }],
        },
        {
          name: "DBS Think Tank",
          by: "Norman Fixel Institute, University of Florida · annuel",
          text: "Une rencontre annuelle de travail sur la stimulation cérébrale profonde, dont les actes sont publiés chaque année. La 14e édition a eu lieu du 16 au 18 septembre 2026 à Gainesville.",
          links: [
            { label: "DBS Think Tank XIV", href: "https://fixel.ufhealth.org/think-tanks/deep-brain-stimulation-think-tank/deep-brain-stimulation-think-tank-xiv/" },
            { label: "Actes de la 13e édition", href: "https://doi.org/10.3389/fnhum.2026.1770451" },
          ],
        },
        {
          name: "INS World Congress",
          by: "International Neuromodulation Society · 21 au 25 mai 2028 · Dublin",
          text: "Le 18e congrès mondial de l'International Neuromodulation Society aura lieu à Dublin en 2028. Il n'y a pas de congrès mondial en 2027.",
          links: [{ label: "Congrès de l'INS", href: "https://www.neuromodulation.com/ins-congress" }],
        },
      ],
    },
    {
      title: "Sept articles à lire",
      intro: "Quatre sur la maladie de Parkinson, un sur la dépression, un sur l'épilepsie et un sur l'imagerie qui guide la programmation.",
      items: [
        {
          name: "Adaptive deep brain stimulation in advanced Parkinson disease",
          by: "Little et coll., 2013, Annals of Neurology",
          text: "La preuve de concept : chez 8 patients, une stimulation déclenchée par l'activité bêta a amélioré les scores moteurs davantage que la stimulation continue, en stimulant 56 % moins longtemps.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1002/ana.23951" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/23852650/" },
          ],
        },
        {
          name: "Long-Term Personalized Adaptive Deep Brain Stimulation in Parkinson Disease (ADAPT-PD)",
          by: "Bronte-Stewart et coll., 2025, JAMA Neurology",
          text: "L'essai non randomisé de Medtronic, avec 68 participants : la stimulation adaptative à domicile, sur le long terme, s'est montrée tolérable, efficace et sûre chez des personnes déjà stables sous stimulation continue.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1001/jamaneurol.2025.2781" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/40982287/" },
          ],
        },
        {
          name: "Chronic adaptive deep brain stimulation versus conventional stimulation in Parkinson's disease",
          by: "Oehrn et coll., 2024, Nature Medicine",
          text: "Un essai de faisabilité randomisé à l'insu chez 4 patients : une stimulation pilotée par l'activité gamma a amélioré les symptômes moteurs et la qualité de vie par rapport à une stimulation classique optimisée.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1038/s41591-024-03196-z" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/39160351/" },
          ],
        },
        {
          name: "Adaptive deep brain stimulation in Parkinson's disease",
          by: "de Neeling et coll., 2026, The Lancet",
          text: "Une synthèse récente : la justification, les données, les limites et le degré de préparation à l'usage clinique.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1016/S0140-6736(25)02274-3" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/41722605/" },
          ],
        },
        {
          name: "Closed-loop neuromodulation in an individual with treatment-resistant depression",
          by: "Scangos et coll., 2021, Nature Medicine",
          text: "Une étude chez une seule personne : une stimulation déclenchée par un biomarqueur a produit une amélioration rapide et durable.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1038/s41591-021-01480-w" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/34608328/" },
          ],
        },
        {
          name: "Nine-year prospective efficacy and safety of brain-responsive neurostimulation for focal epilepsy",
          by: "Nair et coll., 2020, Neurology",
          text: "Le suivi à long terme du système RNS : une réduction médiane des crises de 75 % à 9 ans.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1212/WNL.0000000000010154" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/32690786/" },
          ],
        },
        {
          name: "Automated Segmentation of Deep Brain Stimulation Targets: Implications for Image-Guided Programming",
          by: "Wu et coll., 2026, Neuromodulation",
          text: "Chez 40 patients, la segmentation automatique des plateformes commerciales de programmation guidée par l'image localisait bien le centre des cibles, mais donnait un noyau sous-thalamique 62 % plus petit que celui tracé par un expert. Les auteurs recommandent qu'un expert vérifie systématiquement ces segmentations.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1016/j.neurom.2026.11.006" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/43222019/" },
          ],
        },
      ],
    },
    {
      title: "Cinq chercheurs à suivre",
      intro: "",
      items: [
        {
          name: "Andreas Horn",
          by: "Institute for Network Stimulation, Hôpital universitaire de Cologne",
          text: "Professeur de neurologie computationnelle, il dirige le groupe qui coordonne le développement de Lead-DBS et anime le balado Stimulating Brains, dont plusieurs épisodes récents portent sur la stimulation adaptative.",
          links: [
            { label: "Institute for Network Stimulation", href: "https://www.netstim.org/" },
            { label: "Lead-DBS", href: "https://www.lead-dbs.org/" },
            { label: "Stimulating Brains", href: "https://podcasts.apple.com/us/podcast/stimulating-brains/id1515006419" },
          ],
        },
        {
          name: "Helen Bronte-Stewart",
          by: "Stanford University",
          text: "Première auteure de l'essai ADAPT-PD. Son laboratoire travaille à rétablir le mouvement dans la maladie de Parkinson au moyen de stimulateurs en boucle fermée, qui stimulent à la demande.",
          links: [{ label: "Bronte-Stewart Lab", href: "https://med.stanford.edu/bronte-stewart-lab.html" }],
        },
        {
          name: "Philip Starr",
          by: "University of California, San Francisco",
          text: "Son laboratoire cherche si une commande par rétroaction peut améliorer l'efficacité de la stimulation et réduire ses effets indésirables, et si des signaux corticaux peuvent la piloter.",
          links: [{ label: "Starr Lab", href: "https://starrlab.ucsf.edu/research" }],
        },
        {
          name: "Simon Little",
          by: "University of California, San Francisco",
          text: "Premier auteur de la preuve de concept de 2013. Son laboratoire enregistre des signaux du cerveau au moyen de stimulateurs capables de mesurer et de stimuler en boucle fermée.",
          links: [{ label: "Little Lab", href: "https://littlelab.ucsf.edu/" }],
        },
        {
          name: "Tim Denison",
          by: "University of Oxford",
          text: "Son groupe met au point des dispositifs médicaux instrumentés qui permettent de prototyper des algorithmes adaptatifs sur des échelles de temps allant de la milliseconde à plusieurs jours. Ancien Technical Fellow de Medtronic, il est aussi cofondateur et ingénieur en chef d'Amber Therapeutics.",
          links: [
            { label: "Denison Group", href: "https://www.bndu.ox.ac.uk/groups/denison-group" },
            { label: "Amber Therapeutics", href: "https://amber-tx.com/" },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Outils et données ouverts",
      intro: "",
      items: [
        { name: "Lead-DBS", href: "https://github.com/netstim/leaddbs", text: "Une boîte à outils MATLAB pour localiser les électrodes de stimulation et relier leur position à la connectivité du cerveau." },
        { name: "py_neuromodulation", href: "https://github.com/neuromodulation/py_neuromodulation", text: "L'analyse en temps réel d'enregistrements neurophysiologiques intracrâniens, en Python." },
        { name: "perceive", href: "https://github.com/neuromodulation/perceive", text: "Du code MATLAB pour extraire les données enregistrées par le stimulateur Percept de Medtronic." },
        { name: "OSS-DBS v2", href: "https://github.com/SFB-ELAINE/OSS-DBSv2", text: "Une plateforme ouverte de simulation de la stimulation cérébrale profonde." },
        { name: "Open Mind", href: "https://github.com/openmind-consortium", text: "Les outils d'un consortium de laboratoires pour analyser les données du stimulateur de recherche Summit RC+S." },
        { name: "Enregistrements du noyau sous-thalamique", href: "https://data.mrc.ox.ac.uk/stn-lfp-on-off-and-dbs", text: "Wiest et coll., 2022 : des potentiels de champ locaux avec et sans médication, et pendant une stimulation à 130 Hz, sous licence CC BY-SA 4.0." },
        { name: "MEG et noyau sous-thalamique", href: "https://openneuro.org/datasets/ds004998", text: "Un jeu de données OpenNeuro qui combine la MEG et des enregistrements du noyau sous-thalamique dans la maladie de Parkinson." },
      ],
    },
    {
      title: "Qui fabrique les stimulateurs",
      intro: "",
      items: [
        { name: "Medtronic", href: "https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/deep-brain-stimulation/dbs-technologies/brainsense-technology.html", text: "BrainSense Adaptive DBS ajuste automatiquement le niveau de stimulation à partir des données neurophysiologiques du patient, en temps réel." },
        { name: "NeuroPace", href: "https://www.neuropace.com/providers/rns-system/", text: "Le système RNS reconnaît les schémas d'activité propres à chaque patient et y répond pour arrêter les crises avant qu'elles ne commencent." },
        { name: "Newronika", href: "https://www.newronika.com/", text: "Une entreprise italienne qui fabrique AlphaDBS, un stimulateur adaptatif portant le marquage CE et expérimental aux États-Unis." },
        { name: "Boston Scientific", href: "https://www.bostonscientific.com/en-US/products/deep-brain-stimulation-systems/vercise-genus-dbs-system.html", text: "Fabricant du système Vercise Genus. Nous n'avons trouvé aucune autorisation de stimulation adaptative pour ce système." },
        { name: "Abbott", href: "https://www.abbott.com/en-us/corpnewsroom/products-and-innovation/liberta-rc-dbs-system-is-fda-approved-3-things-to-know", text: "Fabricant du système rechargeable Liberta RC. Nous n'avons trouvé aucune autorisation de stimulation adaptative pour ce système." },
        { name: "Amber Therapeutics", href: "https://amber-tx.com/", text: "La boucle fermée hors du cerveau : fondée en 2021, notamment par Tim Denison, l'entreprise met au point Picostim, un implant qui stimule le nerf pudendal et mesure la réponse du corps, pour traiter l'incontinence urinaire mixte chez la femme." },
        { name: "INBRAIN Neuroelectronics", href: "https://inbrain.tech/", text: "Une entreprise de Barcelone qui met au point des interfaces neuronales en graphène, encore expérimentales." },
      ],
    },
    {
      title: "Qui écouter et lire",
      intro: "",
      items: [
        { name: "Stimulating Brains", href: "https://podcasts.apple.com/us/podcast/stimulating-brains/id1515006419", text: "Andreas Horn s'entretient avec des spécialistes de la stimulation cérébrale profonde, de la neuromodulation non invasive, de l'imagerie fonctionnelle et de la neuroanatomie. Plus de 80 épisodes, dont des entretiens récents avec Doris Wang et Eduardo Moraud sur la stimulation adaptative." },
        { name: "Approches computationnelles de la stimulation en boucle fermée", href: "https://medium.com/@ym1942/computational-approaches-to-updating-stimulation-parameters-in-closed-loop-brain-stimulation-eca799c8ba0a", text: "Une série de quatre billets de blogue de Yuki Minai, en anglais, sur la façon de choisir les paramètres de stimulation : vue d'ensemble, méthodes sans modèle, méthodes fondées sur un modèle et apprentissage par renforcement. Le dernier billet prend pour exemple le choix d'un contact de SCP pour réduire la puissance bêta." },
      ],
    },
    {
      title: "Au Canada",
      intro: "",
      items: [
        { name: "Krembil Brain Institute", href: "https://www.uhn.ca/Krembil/Clinics/Deep_Brain_Stimulation_Clinic", text: "La clinique de stimulation cérébrale profonde du Toronto Western Hospital traite la maladie de Parkinson, la dystonie et le tremblement." },
        { name: "Laboratoire d'Andres Lozano", href: "https://www.uhnresearch.ca/researcher/andres-lozano", text: "À Toronto, un laboratoire qui étudie la cartographie du cerveau, la stimulation cérébrale profonde et les ultrasons focalisés." },
        { name: "Harquail Centre for Neuromodulation", href: "https://research.sunnybrook.ca/research/centres/harquail-centre-for-neuromodulation/", text: "Le centre de neuromodulation de Sunnybrook, à Toronto, où une première personne au Canada a reçu une stimulation cérébrale profonde pour un trouble de stress post-traumatique." },
      ],
    },
    {
      title: "Du côté de NeuroTechX",
      intro: "",
      items: [
        { name: "Labo de neuromodulation", href: "/learn/labs/neuromodulation", text: "Comparez les techniques de stimulation non invasives dans un modèle de tête réel." },
        { name: "Primer, chapitre 10", href: "/learn/primer/dbs", text: "Le chapitre du Neurotech Primer sur la stimulation cérébrale profonde, avec une autoévaluation." },
        { name: "ICM implantées", href: "/implanted-bci", text: "La page voisine : les implants qui enregistrent pour décoder, plutôt que pour stimuler." },
        { name: "Ultrasons focalisés", href: "/focused-ultrasound", text: "Atteindre des cibles profondes sans chirurgie." },
      ],
    },
  ],
  missing: "Il manque quelque chose? Écrivez à",
},
{
  title: "Adaptive deep brain stimulation",
  description: "Adaptive and closed-loop deep brain stimulation at a glance: what is authorized, the meetings, the key papers, the makers, and open tools and data.",
  eyebrow: "Learn",
  subtitle: "Deep brain stimulation (DBS) delivers electrical pulses through electrodes implanted in the brain. The conventional kind stimulates continuously, with fixed settings. The adaptive kind, also called closed-loop, senses a brain signal and adjusts the stimulation by itself. This page collects what is authorized, the meetings, the papers and the open tools.",
  overview: {
    title: "From continuous stimulation to closed loop",
    body: [
      "The idea. In Parkinson's disease, beta activity (13 to 30 Hz) recorded in the subthalamic nucleus tracks the motor state. An adaptive stimulator changes the stimulation amplitude in real time based on that signal.",
      "What is authorized for Parkinson's disease. The FDA approved Medtronic's BrainSense Adaptive DBS feature on February 20, 2025; its CE mark was announced in January 2025. Newronika's AlphaDBS is CE-marked and remains investigational in the United States.",
      "What exists for epilepsy. NeuroPace's RNS System, approved by the FDA in November 2013, detects abnormal activity and responds with stimulation, in adults with focal seizures that medication does not control.",
    ],
    links: [
      { label: "Primer chapter 10: self-check", href: "/learn/primer/dbs" },
      { label: "FDA record: Medtronic", href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P960009S478" },
      { label: "FDA record: NeuroPace", href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P100026" },
      { label: "Newronika news", href: "https://www.newronika.com/news" },
    ],
  },
  entrySections: [
    {
      title: "Where the field meets",
      intro: "",
      items: [
        {
          name: "NANS 2027",
          by: "North American Neuromodulation Society · January 21–24, 2027 · Las Vegas",
          text: "The annual meeting of the North American Neuromodulation Society, on the theme \"Neuromodulation Without Boundaries\". Abstract submission is closed.",
          links: [{ label: "NANS 2027", href: "https://www.nans.org/overview/" }],
        },
        {
          name: "7th International Brain Stimulation Conference",
          by: "Elsevier · February 21–24, 2027 · Lyon",
          text: "The conference of the journal Brain Stimulation, covering invasive and non-invasive stimulation. Submission is closed.",
          links: [{ label: "Brain Stimulation Conference", href: "https://www.elsevier.com/events/conferences/all/international-brain-stimulation-conference" }],
        },
        {
          name: "DBS Think Tank",
          by: "Norman Fixel Institute, University of Florida · annual",
          text: "An annual working meeting on deep brain stimulation, with proceedings published each year. The 14th was held September 16–18, 2026 in Gainesville.",
          links: [
            { label: "DBS Think Tank XIV", href: "https://fixel.ufhealth.org/think-tanks/deep-brain-stimulation-think-tank/deep-brain-stimulation-think-tank-xiv/" },
            { label: "Proceedings of the 13th", href: "https://doi.org/10.3389/fnhum.2026.1770451" },
          ],
        },
        {
          name: "INS World Congress",
          by: "International Neuromodulation Society · May 21–25, 2028 · Dublin",
          text: "The 18th world congress of the International Neuromodulation Society will be held in Dublin in 2028. There is no world congress in 2027.",
          links: [{ label: "INS congress", href: "https://www.neuromodulation.com/ins-congress" }],
        },
      ],
    },
    {
      title: "Seven papers to read",
      intro: "Four on Parkinson's disease, one on depression, one on epilepsy and one on the imaging that guides programming.",
      items: [
        {
          name: "Adaptive deep brain stimulation in advanced Parkinson disease",
          by: "Little et al., 2013, Annals of Neurology",
          text: "The proof of concept: in 8 patients, stimulation triggered by beta activity improved motor scores more than continuous stimulation, while stimulating 56% less of the time.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1002/ana.23951" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/23852650/" },
          ],
        },
        {
          name: "Long-Term Personalized Adaptive Deep Brain Stimulation in Parkinson Disease (ADAPT-PD)",
          by: "Bronte-Stewart et al., 2025, JAMA Neurology",
          text: "Medtronic's 68-participant nonrandomized trial: long-term adaptive stimulation at home was tolerable, effective and safe in people already stable on continuous stimulation.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1001/jamaneurol.2025.2781" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/40982287/" },
          ],
        },
        {
          name: "Chronic adaptive deep brain stimulation versus conventional stimulation in Parkinson's disease",
          by: "Oehrn et al., 2024, Nature Medicine",
          text: "A blinded randomized feasibility trial in 4 patients: stimulation driven by gamma activity improved motor symptoms and quality of life compared with optimized conventional stimulation.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1038/s41591-024-03196-z" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/39160351/" },
          ],
        },
        {
          name: "Adaptive deep brain stimulation in Parkinson's disease",
          by: "de Neeling et al., 2026, The Lancet",
          text: "A recent review: the rationale, the evidence, the limitations and how ready the approach is for clinical use.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1016/S0140-6736(25)02274-3" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/41722605/" },
          ],
        },
        {
          name: "Closed-loop neuromodulation in an individual with treatment-resistant depression",
          by: "Scangos et al., 2021, Nature Medicine",
          text: "A study in one person: stimulation triggered by a biomarker produced rapid, sustained improvement.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1038/s41591-021-01480-w" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/34608328/" },
          ],
        },
        {
          name: "Nine-year prospective efficacy and safety of brain-responsive neurostimulation for focal epilepsy",
          by: "Nair et al., 2020, Neurology",
          text: "The long-term follow-up of the RNS System: a median 75% reduction in seizures at 9 years.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1212/WNL.0000000000010154" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/32690786/" },
          ],
        },
        {
          name: "Automated Segmentation of Deep Brain Stimulation Targets: Implications for Image-Guided Programming",
          by: "Wu et al., 2026, Neuromodulation",
          text: "In 40 patients, the automated segmentation used in commercial image-guided programming platforms located the centre of the targets well, but drew a subthalamic nucleus 62% smaller than an expert's manual segmentation. The authors recommend routine expert review of these segmentations.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1016/j.neurom.2026.11.006" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/43222019/" },
          ],
        },
      ],
    },
    {
      title: "Five researchers to follow",
      intro: "",
      items: [
        {
          name: "Andreas Horn",
          by: "Institute for Network Stimulation, University Hospital Cologne",
          text: "A professor of computational neurology who leads the group that coordinates the development of Lead-DBS, and the host of the Stimulating Brains podcast, where several recent episodes cover adaptive stimulation.",
          links: [
            { label: "Institute for Network Stimulation", href: "https://www.netstim.org/" },
            { label: "Lead-DBS", href: "https://www.lead-dbs.org/" },
            { label: "Stimulating Brains", href: "https://podcasts.apple.com/us/podcast/stimulating-brains/id1515006419" },
          ],
        },
        {
          name: "Helen Bronte-Stewart",
          by: "Stanford University",
          text: "First author of the ADAPT-PD trial. Her lab works to restore movement in Parkinson's disease with closed-loop stimulators that stimulate on demand.",
          links: [{ label: "Bronte-Stewart Lab", href: "https://med.stanford.edu/bronte-stewart-lab.html" }],
        },
        {
          name: "Philip Starr",
          by: "University of California, San Francisco",
          text: "His lab asks whether feedback control can improve the efficacy of stimulation and reduce its adverse effects, and whether cortical signals can drive it.",
          links: [{ label: "Starr Lab", href: "https://starrlab.ucsf.edu/research" }],
        },
        {
          name: "Simon Little",
          by: "University of California, San Francisco",
          text: "First author of the 2013 proof of concept. His lab records brain signals with stimulators that can sense and stimulate in closed loop.",
          links: [{ label: "Little Lab", href: "https://littlelab.ucsf.edu/" }],
        },
        {
          name: "Tim Denison",
          by: "University of Oxford",
          text: "His group develops instrumented medical devices for prototyping adaptive algorithms across timescales from milliseconds to days. A former Technical Fellow at Medtronic, he is also co-founder and Chief Engineer of Amber Therapeutics.",
          links: [
            { label: "Denison Group", href: "https://www.bndu.ox.ac.uk/groups/denison-group" },
            { label: "Amber Therapeutics", href: "https://amber-tx.com/" },
          ],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Open tools and data",
      intro: "",
      items: [
        { name: "Lead-DBS", href: "https://github.com/netstim/leaddbs", text: "A MATLAB toolbox for locating stimulation electrodes and relating their position to brain connectivity." },
        { name: "py_neuromodulation", href: "https://github.com/neuromodulation/py_neuromodulation", text: "Real-time analysis of intracranial neurophysiology recordings, in Python." },
        { name: "perceive", href: "https://github.com/neuromodulation/perceive", text: "MATLAB code to extract the data recorded by Medtronic's Percept stimulator." },
        { name: "OSS-DBS v2", href: "https://github.com/SFB-ELAINE/OSS-DBSv2", text: "An open-source platform for simulating deep brain stimulation." },
        { name: "Open Mind", href: "https://github.com/openmind-consortium", text: "Tools from a consortium of labs for analysing data from the Summit RC+S research stimulator." },
        { name: "Subthalamic nucleus recordings", href: "https://data.mrc.ox.ac.uk/stn-lfp-on-off-and-dbs", text: "Wiest et al., 2022: local field potentials on and off medication, and during 130 Hz stimulation, under a CC BY-SA 4.0 licence." },
        { name: "MEG with subthalamic recordings", href: "https://openneuro.org/datasets/ds004998", text: "An OpenNeuro dataset combining MEG with subthalamic nucleus recordings in Parkinson's disease." },
      ],
    },
    {
      title: "Who makes the stimulators",
      intro: "",
      items: [
        { name: "Medtronic", href: "https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/deep-brain-stimulation/dbs-technologies/brainsense-technology.html", text: "BrainSense Adaptive DBS automatically adjusts the level of stimulation based on the patient's neurophysiology data, in real time." },
        { name: "NeuroPace", href: "https://www.neuropace.com/providers/rns-system/", text: "The RNS System recognizes each patient's brain patterns and responds to stop seizures before they start." },
        { name: "Newronika", href: "https://www.newronika.com/", text: "An Italian company that makes AlphaDBS, an adaptive stimulator that is CE-marked and investigational in the United States." },
        { name: "Boston Scientific", href: "https://www.bostonscientific.com/en-US/products/deep-brain-stimulation-systems/vercise-genus-dbs-system.html", text: "Maker of the Vercise Genus system. We found no authorization for adaptive stimulation with it." },
        { name: "Abbott", href: "https://www.abbott.com/en-us/corpnewsroom/products-and-innovation/liberta-rc-dbs-system-is-fda-approved-3-things-to-know", text: "Maker of the rechargeable Liberta RC system. We found no authorization for adaptive stimulation with it." },
        { name: "Amber Therapeutics", href: "https://amber-tx.com/", text: "Closed loop outside the brain: founded in 2021 by a group that includes Tim Denison, the company is developing Picostim, an implant that stimulates the pudendal nerve and senses the body's response, to treat mixed urinary incontinence in women." },
        { name: "INBRAIN Neuroelectronics", href: "https://inbrain.tech/", text: "A Barcelona company developing graphene neural interfaces, still investigational." },
      ],
    },
    {
      title: "Who to listen to and read",
      intro: "",
      items: [
        { name: "Stimulating Brains", href: "https://podcasts.apple.com/us/podcast/stimulating-brains/id1515006419", text: "Andreas Horn interviews experts in deep brain stimulation, non-invasive neuromodulation, functional brain imaging and neuroanatomy. More than 80 episodes, including recent conversations with Doris Wang and Eduardo Moraud on adaptive stimulation." },
        { name: "Computational approaches for closed-loop brain stimulation", href: "https://medium.com/@ym1942/computational-approaches-to-updating-stimulation-parameters-in-closed-loop-brain-stimulation-eca799c8ba0a", text: "A four-part blog series by Yuki Minai on how to choose stimulation parameters: an overview, model-free methods, model-based methods and reinforcement learning. The last post uses choosing a DBS contact to lower beta power as its example." },
      ],
    },
    {
      title: "In Canada",
      intro: "",
      items: [
        { name: "Krembil Brain Institute", href: "https://www.uhn.ca/Krembil/Clinics/Deep_Brain_Stimulation_Clinic", text: "The Deep Brain Stimulation Clinic at Toronto Western Hospital treats Parkinson's disease, dystonia and tremor." },
        { name: "Andres Lozano's lab", href: "https://www.uhnresearch.ca/researcher/andres-lozano", text: "A Toronto lab that studies brain mapping, deep brain stimulation and focused ultrasound." },
        { name: "Harquail Centre for Neuromodulation", href: "https://research.sunnybrook.ca/research/centres/harquail-centre-for-neuromodulation/", text: "Sunnybrook's neuromodulation centre in Toronto, where the first patient in Canada received deep brain stimulation for PTSD." },
      ],
    },
    {
      title: "From NeuroTechX",
      intro: "",
      items: [
        { name: "Neuromodulation lab", href: "/learn/labs/neuromodulation", text: "Compare non-invasive stimulation techniques in a real head model." },
        { name: "Primer chapter 10", href: "/learn/primer/dbs", text: "The Neurotech Primer chapter on deep brain stimulation, with a self-check." },
        { name: "Implanted BCI", href: "/implanted-bci", text: "The neighbouring page: implants that record in order to decode, not to stimulate." },
        { name: "Focused ultrasound", href: "/focused-ultrasound", text: "Reaching deep targets without surgery." },
      ],
    },
  ],
  missing: "Something missing? Write to",
},
);
