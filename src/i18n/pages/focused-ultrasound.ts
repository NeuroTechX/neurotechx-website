import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against each organization's own site, PubMed records and project repositories
// in December 2026. Licences and hosts are left out where the sources disagree.
export default bilingual<TopicText>(
{
  title: 'Ultrasons focalisés',
  description: "Les ultrasons focalisés transcrâniens en bref : trois usages, la conférence FUN27, les articles de consensus d'ITRUSST, et les outils ouverts pour planifier et simuler la stimulation.",
  eyebrow: 'Apprendre',
  subtitle: "Les ultrasons focalisés traversent le crâne et se concentrent sur une petite cible dans le cerveau, sans chirurgie. À faible intensité, ils servent à moduler l'activité neuronale : on parle de stimulation transcrânienne par ultrasons (TUS) ou de neuromodulation par ultrasons focalisés (FUN). Cette page rassemble les rencontres, les articles de consensus, les outils ouverts et les balados du domaine.",
  overview: {
    title: 'Une technologie, trois usages',
    body: [
      "Ablation thermique. À forte intensité, le faisceau chauffe et détruit une petite cible. La FDA a approuvé le système Exablate d'Insightec, guidé par IRM, en juillet 2016 pour le tremblement essentiel.",
      "Ouverture de la barrière hémato-encéphalique. Combinés à des microbulles injectées par voie intraveineuse, les ultrasons ouvrent temporairement la barrière pour laisser passer des médicaments. Cet usage est en évaluation clinique, notamment pour la maladie d'Alzheimer, la SLA et les tumeurs cérébrales.",
      "Neuromodulation. À faible intensité, les ultrasons modifient l'activité des neurones sans les détruire. Cet usage reste au stade de la recherche : nous n'avons trouvé aucun appareil de neuromodulation à faible intensité autorisé par la FDA.",
    ],
    links: [
      { label: 'Primer, chapitre 11 : autoévaluation', href: '/learn/primer/fus' },
      { label: 'Focused Ultrasound Foundation', href: 'https://www.fusfoundation.org/' },
      { label: "Annonce de l'approbation de 2016", href: 'https://www.fusfoundation.org/posts/fda-approves-first-mri-guided-focused-ultrasound-device-to-treat-essential-tremor/' },
    ],
  },
  entrySections: [
    {
      title: 'Les rencontres du domaine',
      intro: '',
      items: [
        {
          name: 'FUN27 : Focused Ultrasound Neuromodulation Conference',
          by: 'ITRUSST · 25 au 28 mai 2027 · Washington University in St. Louis',
          text: "La rencontre annuelle sur la neuromodulation par ultrasons, organisée par ITRUSST, le consortium international qui coordonne le domaine et dont les groupes de travail produisent les articles de consensus ci-dessous. Les résumés réguliers sont attendus le 15 janvier 2027; les résumés de dernière heure, le 15 mars.",
          links: [
            { label: 'FUN27', href: 'https://itrusst.org/fun27' },
            { label: 'ITRUSST', href: 'https://itrusst.org/' },
            { label: 'Groupes de travail', href: 'https://itrusst.org/working-group' },
          ],
        },
        {
          name: 'ISTU : International Symposium on Therapeutic Ultrasound',
          by: 'International Society for Therapeutic Ultrasound · annuel',
          text: "Le symposium annuel sur les ultrasons thérapeutiques dans leur ensemble : ablation, administration de médicaments et neuromodulation. La 25e édition a eu lieu du 15 au 18 juin 2026 à la NTNU, à Trondheim, en Norvège.",
          links: [
            { label: 'ISTU', href: 'https://istu.org/' },
            { label: 'ISTU 2026', href: 'https://istu.org/istu-2026-trondheim/' },
          ],
        },
      ],
    },
    {
      title: 'À San Francisco : tFUS Society et NeuroTechX SF',
      intro: "La tFUS Society est un groupe de San Francisco qui veut accélérer la neuromodulation par ultrasons focalisés transcrâniens en partageant informations, ressources et idées. En 2024, elle a tenu ses rencontres avec NeuroTechX SF.",
      items: [
        {
          name: 'Mechanisms of Action',
          by: '19 juin 2024 · San Francisco',
          text: "La 2e rencontre : une présentation et une discussion guidée autour d'une question, pourquoi les ultrasons modifient-ils l'activité des neurones?",
          links: [{ label: "Page de l'événement", href: 'https://luma.com/1zp6j9h1' }],
        },
        {
          name: 'tFUS Society avec Keith Murphy',
          by: '25 septembre 2024 · San Francisco',
          text: "Le cofondateur d'Attune Neurosciences sur la neuromodulation par ultrasons, ses applications possibles et les avancées de son entreprise.",
          links: [{ label: "Page de l'événement", href: 'https://luma.com/iv5rl1tl' }],
        },
        {
          name: 'The State of Research & Development',
          by: '6 novembre 2024 · Studio 55, San Francisco',
          text: "L'état des travaux du groupe et sa feuille de route sur six mois, dont Project Sonus : la simulation et la reproduction ouvertes d'un article sur l'inversion de forme d'onde complète par ultrasons pour imager le cerveau humain.",
          links: [{ label: "Page de l'événement", href: 'https://luma.com/e5kwzyvq' }],
        },
        {
          name: 'Neurotech GTM and Product',
          by: '4 décembre 2024 · Studio 55, San Francisco',
          text: "Une discussion sur le marché de la neurotech, hier et aujourd'hui : ce qui a fait le succès de produits et d'entreprises, et ce que cela implique pour la mise en marché des ultrasons.",
          links: [
            { label: "Page de l'événement", href: 'https://luma.com/0up7tkrk' },
            { label: 'Calendrier de la tFUS Society', href: 'https://luma.com/tfussociety' },
          ],
        },
      ],
    },
    {
      title: 'Quatre articles à lire',
      intro: "Les trois premiers viennent d'ITRUSST; le quatrième porte sur l'usage auprès de patients.",
      items: [
        {
          name: 'ITRUSST consensus on biophysical safety for transcranial ultrasound stimulation',
          by: 'Aubry et coll., 2025, Brain Stimulation',
          text: "Propose des niveaux d'exposition (indice mécanique, élévation de température, dose thermique) sous lesquels le consortium juge le risque non significatif, en précisant qu'il ne s'agit pas de limites de sécurité à proprement parler. L'article ne couvre pas l'usage avec microbulles.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1016/j.brs.2025.10.007' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/41072763/' },
          ],
        },
        {
          name: 'ITRUSST consensus on standardised reporting for transcranial ultrasound stimulation',
          by: 'Martin et coll., 2024, Brain Stimulation',
          text: "Une liste de vérification de ce qu'une étude doit rapporter : le transducteur et son système de pilotage, les réglages, les paramètres acoustiques en champ libre, la séquence des impulsions et les estimations d'exposition dans le cerveau.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1016/j.brs.2024.04.013' },
            { label: 'Prépublication en libre accès', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10896372/' },
          ],
        },
        {
          name: 'A practical guide to transcranial ultrasonic stimulation from the IFCN-endorsed ITRUSST consortium',
          by: 'Murphy et coll., 2025, Clinical Neurophysiology',
          text: "Des recommandations de bonnes pratiques pour la stimulation chez l'humain : physique, équipement, plan expérimental et conditions contrôles, planification, et combinaison avec l'imagerie.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1016/j.clinph.2025.01.004' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39933226/' },
          ],
        },
        {
          name: 'Clinical recommendations for non-invasive ultrasound neuromodulation',
          by: 'Beisteiner et coll., 2024, Brain Stimulation',
          text: 'Des recommandations sur la sécurité méthodologique et clinique de la neuromodulation par ultrasons auprès de patients.',
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1016/j.brs.2024.07.013' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39084519/' },
          ],
        },
      ],
    },
    {
      title: 'Quatre chercheurs à suivre',
      intro: '',
      items: [
        {
          name: 'Sophie Morse',
          by: 'Imperial College London et UK Dementia Research Institute',
          text: "Professeure adjointe en bio-ingénierie, elle dirige le Morse Lab. Ses travaux montrent que les ultrasons focalisés peuvent moduler l'activité des cellules gliales de façon non invasive. Elle en parle dans l'épisode 65 du balado Curing with Sound, sur les tumeurs cérébrales et la démence.",
          links: [
            { label: 'Morse Lab', href: 'https://www.morselab.org/' },
            { label: 'UK DRI', href: 'https://ukdri.ac.uk/labs/morse-lab' },
            { label: "Écouter l'épisode", href: 'https://www.fusfoundation.org/posts/curing-with-sound-podcast-ep65-focused-ultrasound-for-brain-tumors-and-dementia-with-sophie-morse-phd/' },
          ],
        },
        {
          name: 'Lennart Verhagen',
          by: 'Donders Institute, Radboud University',
          text: "Président d'ITRUSST. Son laboratoire met au point des techniques de neuromodulation par ultrasons pour agir sur des régions du cerveau avec une grande précision.",
          links: [{ label: 'Verhagen Lab', href: 'https://www.verhagenlab.com/' }],
        },
        {
          name: 'Kim Butts Pauly',
          by: 'Stanford University, département de radiologie',
          text: "Son laboratoire étudie les mécanismes de la neuromodulation par ultrasons chez la souris et d'autres modèles animaux, en vue d'un passage à la clinique.",
          links: [{ label: 'Butts Pauly Lab', href: 'https://kbplab.stanford.edu/' }],
        },
        {
          name: 'Elsa Fouragnan',
          by: 'University of Plymouth',
          text: "Professeure de neurosciences et directrice générale du Brain Research and Imaging Centre. Elle étudie comment la neuromodulation transcrânienne par ultrasons modifie de façon transitoire l'activité de régions précises du cerveau.",
          links: [{ label: 'Page à Plymouth', href: 'https://www.plymouth.ac.uk/staff/elsa-fouragnan' }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: 'Outils ouverts de simulation et de planification',
      intro: "Le crâne déforme et atténue le faisceau. Avant de stimuler, on simule donc la propagation des ultrasons dans la tête du participant.",
      items: [
        { name: 'k-Wave', href: 'http://www.k-wave.org/', text: "Une boîte à outils d'acoustique à code source ouvert pour MATLAB et C++, développée à UCL et à l'Université de technologie de Brno. La référence pour simuler la propagation des ultrasons." },
        { name: 'k-wave-python', href: 'https://github.com/waltsims/k-wave-python', text: 'Une interface Python pour les binaires de k-Wave accélérés par GPU.' },
        { name: 'BabelBrain', href: 'https://github.com/ProteusMRIgHIFU/BabelBrain', text: "Une application de modélisation des ultrasons transcrâniens pour la neuromodulation, de Samuel Pichardo à l'Université de Calgary." },
        { name: 'PRESTUS', href: 'https://github.com/Donders-Institute/PRESTUS', text: 'Prétraitement et simulations pour la stimulation transcrânienne par ultrasons, du Donders Institute.' },
        { name: 'Open-LIFU', href: 'https://github.com/OpenwaterHealth', text: "La plateforme ouverte d'Openwater pour planifier et délivrer la neuromodulation par ultrasons en recherche : logiciel, micrologiciel et matériel. Réservée à la recherche en laboratoire." },
        { name: 'j-Wave', href: 'https://github.com/ucl-bug/jwave', text: 'Des simulations acoustiques différentiables et parallélisables écrites avec JAX, par le groupe de UCL derrière k-Wave.' },
      ],
    },
    {
      title: 'Qui construit les appareils',
      intro: '',
      items: [
        { name: 'Insightec', href: 'https://insightec.com/', text: "Fabricant d'Exablate Neuro, la plateforme d'ultrasons focalisés guidée par IRM utilisée pour l'ablation." },
        { name: 'Brainbox', href: 'https://brainbox-neuro.com/', text: 'Systèmes de stimulation cérébrale non invasive pour la recherche, dont la gamme NeuroFUS et le logiciel de planification k-Plan.' },
        { name: 'Sonic Concepts', href: 'https://sonicconcepts.com/', text: "Transducteurs et systèmes d'ultrasons thérapeutiques, dont un système clés en main pour la neuromodulation." },
        { name: 'Openwater', href: 'https://www.openwater.health/', text: 'Du matériel à faible coût et à code source ouvert, avec les gammes Open-LIFU et Open-Motion.' },
        { name: 'Arbor Neuroscience', href: 'http://www.arborneuroscience.org/', text: "L'ancien Forest Neurotech : un organisme de recherche sans but lucratif dont la plateforme à ultrasons est le point de départ." },
        { name: 'Nudge', href: 'https://www.nudge.com/blog/about', text: "Une entreprise qui met au point un appareil non invasif à ultrasons pour stimuler et imager le cerveau en profondeur et à haute résolution." },
      ],
    },
    {
      title: "Centres d'excellence",
      intro: "Le programme de la Focused Ultrasound Foundation reconnaît des établissements pour l'excellence de leur recherche translationnelle et clinique, de leur formation et de leurs soins aux patients.",
      items: [
        { name: 'Virginia Tech', href: 'https://www.fusfoundation.org/posts/the-focused-ultrasound-foundation-designates-virginia-tech-as-a-center-of-excellence/', text: "Désigné en juin 2024. Le programme s'étend de Roanoke à Blacksburg et à Washington et comprend le Fralin Biomedical Research Institute at VTC; il vise notamment les troubles du cerveau et du comportement, comme la dépendance." },
        { name: 'Sunnybrook Health Sciences Centre', href: 'https://research.sunnybrook.ca/research/centres/centre-of-excellence-in-focused-ultrasound/', text: "À Toronto, le premier centre d'excellence en ultrasons focalisés au Canada, désigné en 2016." },
        { name: 'Tous les centres', href: 'https://www.fusfoundation.org/the-foundation/programs/centers-of-excellence/', text: "La liste complète de la fondation, dont Stanford, Imperial College London et Washington University in St. Louis, l'hôte de FUN27." },
      ],
    },
    {
      title: 'Qui écouter',
      intro: '',
      items: [
        { name: 'fus Forward', href: 'https://podcasts.apple.com/us/podcast/fus-forward/id1857021050', text: "Des conversations sur la stimulation cérébrale non invasive par ultrasons focalisés, animées par Charles Caskey (Vanderbilt) et Keith Murphy (Attune Neurosciences)." },
        { name: 'Curing with Sound', href: 'https://www.fusfoundation.org/the-foundation/curing-with-sound/', text: "Le balado de la Focused Ultrasound Foundation : des entrevues sur l'ensemble des usages médicaux des ultrasons focalisés, avec plus de 60 épisodes." },
      ],
    },
    {
      title: 'Du côté de NeuroTechX',
      intro: '',
      items: [
        { name: 'Labo de neuromodulation', href: '/learn/labs/neuromodulation', text: "Visez une cible dans un modèle de tête réel et comparez les ultrasons focalisés à la TMS, à la tES et à l'interférence temporelle." },
        { name: 'Primer, chapitre 11', href: '/learn/primer/fus', text: 'Le chapitre du Neurotech Primer sur les ultrasons focalisés, avec une autoévaluation.' },
        { name: 'Événements', href: '/events', text: 'FUN27 et les autres rencontres à venir en neurotechnologie.' },
        { name: 'Glossaire', href: '/glossary', text: 'tFUS, LIFU et les autres sigles de la stimulation cérébrale, expliqués en une phrase.' },
        { name: "Veille de l'industrie", href: '/reports', text: "Les rapports, les infolettres et les balados que nous suivons sur l'industrie." },
      ],
    },
  ],
  missing: 'Il manque quelque chose? Écrivez à',
},
{
  title: 'Focused ultrasound',
  description: 'Transcranial focused ultrasound at a glance: three uses, the FUN27 conference, the ITRUSST consensus papers, and the open tools for planning and simulating stimulation.',
  eyebrow: 'Learn',
  subtitle: 'Focused ultrasound passes through the skull and converges on a small target in the brain, without surgery. At low intensity it is used to modulate neural activity, known as transcranial ultrasound stimulation (TUS) or focused ultrasound neuromodulation (FUN). This page collects the field\'s meetings, consensus papers, open tools and podcasts.',
  overview: {
    title: 'One technology, three uses',
    body: [
      'Thermal ablation. At high intensity the beam heats and destroys a small target. The FDA approved Insightec\'s MRI-guided Exablate system in July 2016 for essential tremor.',
      'Opening the blood-brain barrier. Combined with microbubbles given intravenously, ultrasound opens the barrier temporarily so that drugs can pass. This use is under clinical evaluation, including for Alzheimer\'s disease, ALS and brain tumors.',
      'Neuromodulation. At low intensity, ultrasound changes the activity of neurons without destroying them. This use is still at the research stage: we found no low-intensity neuromodulation device cleared by the FDA.',
    ],
    links: [
      { label: 'Primer chapter 11: self-check', href: '/learn/primer/fus' },
      { label: 'Focused Ultrasound Foundation', href: 'https://www.fusfoundation.org/' },
      { label: 'The 2016 approval announcement', href: 'https://www.fusfoundation.org/posts/fda-approves-first-mri-guided-focused-ultrasound-device-to-treat-essential-tremor/' },
    ],
  },
  entrySections: [
    {
      title: 'Where the field meets',
      intro: '',
      items: [
        {
          name: 'FUN27: Focused Ultrasound Neuromodulation Conference',
          by: 'ITRUSST · May 25–28, 2027 · Washington University in St. Louis',
          text: 'The annual meeting on ultrasound neuromodulation, organised by ITRUSST, the international consortium that coordinates the field and whose working groups write the consensus papers below. Regular abstracts are due January 15, 2027; late-breaking abstracts March 15.',
          links: [
            { label: 'FUN27', href: 'https://itrusst.org/fun27' },
            { label: 'ITRUSST', href: 'https://itrusst.org/' },
            { label: 'Working groups', href: 'https://itrusst.org/working-group' },
          ],
        },
        {
          name: 'ISTU: International Symposium on Therapeutic Ultrasound',
          by: 'International Society for Therapeutic Ultrasound · annual',
          text: 'The annual symposium on therapeutic ultrasound as a whole: ablation, drug delivery and neuromodulation. The 25th edition was held June 15–18, 2026 at NTNU in Trondheim, Norway.',
          links: [
            { label: 'ISTU', href: 'https://istu.org/' },
            { label: 'ISTU 2026', href: 'https://istu.org/istu-2026-trondheim/' },
          ],
        },
      ],
    },
    {
      title: 'In San Francisco: tFUS Society and NeuroTechX SF',
      intro: 'The tFUS Society is a San Francisco group that aims to accelerate transcranial focused ultrasound neuromodulation by sharing information, resources and ideas. In 2024 it held its meetings with NeuroTechX SF.',
      items: [
        {
          name: 'Mechanisms of Action',
          by: 'June 19, 2024 · San Francisco',
          text: 'The second meeting: a presentation and guided discussion around one question, why does ultrasound affect neuronal activity?',
          links: [{ label: 'Event page', href: 'https://luma.com/1zp6j9h1' }],
        },
        {
          name: 'tFUS Society with Keith Murphy',
          by: 'September 25, 2024 · San Francisco',
          text: 'The co-founder of Attune Neurosciences on ultrasound neuromodulation, its potential applications and his company\'s advances.',
          links: [{ label: 'Event page', href: 'https://luma.com/iv5rl1tl' }],
        },
        {
          name: 'The State of Research & Development',
          by: 'November 6, 2024 · Studio 55, San Francisco',
          text: 'Where the group\'s work stood and its six-month roadmap, including Project Sonus: an open-source simulation and replication of a paper on ultrasonic full waveform inversion for imaging the human brain.',
          links: [{ label: 'Event page', href: 'https://luma.com/e5kwzyvq' }],
        },
        {
          name: 'Neurotech GTM and Product',
          by: 'December 4, 2024 · Studio 55, San Francisco',
          text: 'A discussion of the neurotech market, past and present: what made products and companies succeed, and what that means for bringing ultrasound to market.',
          links: [
            { label: 'Event page', href: 'https://luma.com/0up7tkrk' },
            { label: 'tFUS Society calendar', href: 'https://luma.com/tfussociety' },
          ],
        },
      ],
    },
    {
      title: 'Four papers to read',
      intro: 'The first three come from ITRUSST; the fourth covers use with patients.',
      items: [
        {
          name: 'ITRUSST consensus on biophysical safety for transcranial ultrasound stimulation',
          by: 'Aubry et al., 2025, Brain Stimulation',
          text: 'Sets out exposure levels (mechanical index, temperature rise, thermal dose) below which the consortium considers the risk non-significant, and notes that these are not safety limits as such. The paper does not cover use with microbubbles.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1016/j.brs.2025.10.007' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/41072763/' },
          ],
        },
        {
          name: 'ITRUSST consensus on standardised reporting for transcranial ultrasound stimulation',
          by: 'Martin et al., 2024, Brain Stimulation',
          text: 'A checklist of what a study should report: the transducer and drive system, drive settings, free-field acoustic parameters, pulse timing, and estimates of exposure in the brain.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1016/j.brs.2024.04.013' },
            { label: 'Open-access preprint', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10896372/' },
          ],
        },
        {
          name: 'A practical guide to transcranial ultrasonic stimulation from the IFCN-endorsed ITRUSST consortium',
          by: 'Murphy et al., 2025, Clinical Neurophysiology',
          text: 'Best-practice recommendations for stimulation in humans: physics, equipment, experimental design and controls, planning, and combination with imaging.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1016/j.clinph.2025.01.004' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39933226/' },
          ],
        },
        {
          name: 'Clinical recommendations for non-invasive ultrasound neuromodulation',
          by: 'Beisteiner et al., 2024, Brain Stimulation',
          text: 'Recommendations on the methodological and clinical safety of ultrasound neuromodulation with patients.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1016/j.brs.2024.07.013' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39084519/' },
          ],
        },
      ],
    },
    {
      title: 'Four researchers to follow',
      intro: '',
      items: [
        {
          name: 'Sophie Morse',
          by: 'Imperial College London and UK Dementia Research Institute',
          text: 'An assistant professor in bioengineering who leads the Morse Lab. Her research has found that focused ultrasound can modulate the activity of glial cells non-invasively. She discusses it in episode 65 of the Curing with Sound podcast, on brain tumors and dementia.',
          links: [
            { label: 'Morse Lab', href: 'https://www.morselab.org/' },
            { label: 'UK DRI', href: 'https://ukdri.ac.uk/labs/morse-lab' },
            { label: 'Listen to the episode', href: 'https://www.fusfoundation.org/posts/curing-with-sound-podcast-ep65-focused-ultrasound-for-brain-tumors-and-dementia-with-sophie-morse-phd/' },
          ],
        },
        {
          name: 'Lennart Verhagen',
          by: 'Donders Institute, Radboud University',
          text: 'President of ITRUSST. His lab develops ultrasound neuromodulation techniques to act on brain areas with high precision.',
          links: [{ label: 'Verhagen Lab', href: 'https://www.verhagenlab.com/' }],
        },
        {
          name: 'Kim Butts Pauly',
          by: 'Stanford University, Department of Radiology',
          text: 'Her lab studies the mechanisms of ultrasound neuromodulation in mice and other animal models, with clinical translation as the goal.',
          links: [{ label: 'Butts Pauly Lab', href: 'https://kbplab.stanford.edu/' }],
        },
        {
          name: 'Elsa Fouragnan',
          by: 'University of Plymouth',
          text: 'Professor of neuroscience and executive director of the Brain Research and Imaging Centre. She studies how transcranial ultrasound neuromodulation transiently changes neural activity in precise parts of the brain.',
          links: [{ label: 'Plymouth profile', href: 'https://www.plymouth.ac.uk/staff/elsa-fouragnan' }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: 'Open tools for simulation and planning',
      intro: 'The skull distorts and weakens the beam, so before stimulating, researchers simulate how ultrasound travels through the participant\'s head.',
      items: [
        { name: 'k-Wave', href: 'http://www.k-wave.org/', text: 'An open-source acoustics toolbox for MATLAB and C++, developed at UCL and Brno University of Technology. The reference for simulating ultrasound propagation.' },
        { name: 'k-wave-python', href: 'https://github.com/waltsims/k-wave-python', text: 'A Python interface to the GPU-accelerated k-Wave binaries.' },
        { name: 'BabelBrain', href: 'https://github.com/ProteusMRIgHIFU/BabelBrain', text: 'An application for modelling transcranial ultrasound for neuromodulation, by Samuel Pichardo at the University of Calgary.' },
        { name: 'PRESTUS', href: 'https://github.com/Donders-Institute/PRESTUS', text: 'Preprocessing and simulations for transcranial ultrasound stimulation, from the Donders Institute.' },
        { name: 'Open-LIFU', href: 'https://github.com/OpenwaterHealth', text: 'Openwater\'s open platform for planning and delivering ultrasound neuromodulation in research: software, firmware and hardware. For laboratory research only.' },
        { name: 'j-Wave', href: 'https://github.com/ucl-bug/jwave', text: 'Differentiable, parallelizable acoustic simulations written in JAX, from the UCL group behind k-Wave.' },
      ],
    },
    {
      title: 'Who builds the devices',
      intro: '',
      items: [
        { name: 'Insightec', href: 'https://insightec.com/', text: 'Maker of Exablate Neuro, the MRI-guided focused ultrasound platform used for ablation.' },
        { name: 'Brainbox', href: 'https://brainbox-neuro.com/', text: 'Non-invasive brain stimulation systems for research, including the NeuroFUS range and the k-Plan planning software.' },
        { name: 'Sonic Concepts', href: 'https://sonicconcepts.com/', text: 'Therapeutic ultrasound transducers and systems, including a turnkey system for neuromodulation.' },
        { name: 'Openwater', href: 'https://www.openwater.health/', text: 'Low-cost, open-source hardware, with the Open-LIFU and Open-Motion product lines.' },
        { name: 'Arbor Neuroscience', href: 'http://www.arborneuroscience.org/', text: 'Formerly Forest Neurotech: a nonprofit research organization whose ultrasound platform is its starting point.' },
        { name: 'Nudge', href: 'https://www.nudge.com/blog/about', text: 'A company developing a non-invasive, ultrasound-based device to stimulate and image the brain at high resolution and depth.' },
      ],
    },
    {
      title: 'Centers of Excellence',
      intro: "The Focused Ultrasound Foundation's program recognizes sites for excellence in translational and clinical research, training and patient care.",
      items: [
        { name: 'Virginia Tech', href: 'https://www.fusfoundation.org/posts/the-focused-ultrasound-foundation-designates-virginia-tech-as-a-center-of-excellence/', text: 'Designated in June 2024. The program spans Roanoke, Blacksburg and Washington, DC and includes the Fralin Biomedical Research Institute at VTC; its aims include brain and behavioral disorders such as addiction.' },
        { name: 'Sunnybrook Health Sciences Centre', href: 'https://research.sunnybrook.ca/research/centres/centre-of-excellence-in-focused-ultrasound/', text: "In Toronto, Canada's first focused ultrasound Centre of Excellence, designated in 2016." },
        { name: 'All centers', href: 'https://www.fusfoundation.org/the-foundation/programs/centers-of-excellence/', text: "The Foundation's full list, including Stanford, Imperial College London and Washington University in St. Louis, the host of FUN27." },
      ],
    },
    {
      title: 'Who to listen to',
      intro: '',
      items: [
        { name: 'fus Forward', href: 'https://podcasts.apple.com/us/podcast/fus-forward/id1857021050', text: 'Conversations about non-invasive focused ultrasound brain stimulation, hosted by Charles Caskey (Vanderbilt) and Keith Murphy (Attune Neurosciences).' },
        { name: 'Curing with Sound', href: 'https://www.fusfoundation.org/the-foundation/curing-with-sound/', text: 'The Focused Ultrasound Foundation\'s podcast: interviews across the medical uses of focused ultrasound, with more than 60 episodes.' },
      ],
    },
    {
      title: 'From NeuroTechX',
      intro: '',
      items: [
        { name: 'Neuromodulation lab', href: '/learn/labs/neuromodulation', text: 'Aim at a target in a real head model and compare focused ultrasound with TMS, tES and temporal interference.' },
        { name: 'Primer chapter 11', href: '/learn/primer/fus', text: 'The Neurotech Primer chapter on focused ultrasound, with a self-check.' },
        { name: 'Events', href: '/events', text: 'FUN27 and the other upcoming neurotechnology meetings.' },
        { name: 'Glossary', href: '/glossary', text: 'tFUS, LIFU and the other brain stimulation acronyms, each explained in a sentence.' },
        { name: 'Industry intelligence', href: '/reports', text: 'The reports, newsletters and podcasts we follow on the industry.' },
      ],
    },
  ],
  missing: 'Something missing? Write to',
},
);
