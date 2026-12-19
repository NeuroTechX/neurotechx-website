import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against FDA records, ClinicalTrials.gov, PubMed and each organization's own site
// in December 2026. Company claims that only trade press reports are left out.
export default bilingual<TopicText>(
{
  title: 'Interfaces cerveau-machine implantées',
  description: "Les ICM implantées en bref : trois façons d'atteindre le cerveau, l'état de la réglementation, les rencontres, les articles clés, les essais chez l'humain et les données ouvertes pour s'exercer au décodage.",
  eyebrow: 'Apprendre',
  subtitle: "Une interface cerveau-machine (ICM) implantée enregistre l'activité neuronale directement dans le cerveau ou à sa surface, puis la décode pour permettre à une personne paralysée de contrôler un ordinateur ou de retrouver la parole. Cette page rassemble les rencontres, les articles, les essais cliniques et les jeux de données ouverts du domaine.",
  overview: {
    title: "Trois façons d'atteindre le cerveau",
    body: [
      "Les matrices intracorticales pénètrent dans le cortex et enregistrent les potentiels d'action de neurones individuels. Les matrices de surface (ECoG) reposent sur le cortex sans y pénétrer. Les électrodes endovasculaires, montées sur un stent, sont amenées par cathéter dans une veine qui longe le cortex, sans ouvrir le crâne.",
      "Où en est la réglementation. En décembre 2026, nous n'avons trouvé aucune autorisation de mise en marché de la FDA pour une ICM implantée à long terme destinée à la communication ou au mouvement. La FDA a autorisé en mars 2025 l'électrode corticale Layer 7-T de Precision Neuroscience, pour un usage temporaire de moins de 30 jours. En novembre 2026, Neuralink a annoncé le feu vert de la FDA pour lancer une étude pivot.",
      "Hors des États-Unis. En mars 2026, selon l'agence Xinhua, l'autorité chinoise des produits médicaux (NMPA) a approuvé un système implantable qui compense la fonction motrice de la main chez des personnes tétraplégiques à la suite d'une lésion de la moelle cervicale.",
    ],
    links: [
      { label: 'Primer, chapitre 7 : autoévaluation', href: '/learn/primer/ieeg' },
      { label: 'Dossier 510(k) de la FDA', href: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K242618' },
      { label: 'Annonce de Neuralink', href: 'https://neuralink.com/updates/neuralink-receives-fda-approval-to-launch-link-pivotal-study/' },
      { label: 'Dépêche de Xinhua (en chinois)', href: 'https://www.news.cn/health/20260316/51633f2682b04b168c54e976eb4330be/c.html' },
    ],
  },
  entrySections: [
    {
      title: 'Les rencontres du domaine',
      intro: '',
      items: [
        {
          name: '12th International BCI Meeting',
          by: 'BCI Society · 7 au 10 juin 2027 · Šibenik, Croatie',
          text: "La rencontre de la BCI Society. Les résumés sont attendus le 15 janvier 2027. Le site précise que les dates exactes peuvent encore changer.",
          links: [
            { label: 'BCI Meeting', href: 'https://bcisociety.org/bci-meeting/' },
            { label: 'BCI Society', href: 'https://bcisociety.org/' },
          ],
        },
        {
          name: 'Neural Interfaces 2027',
          by: 'North American Neuromodulation Society · 20 au 22 mai 2027 · Arlington (Virginie)',
          text: "Une conférence bisannuelle sur les prothèses neuronales et les interfaces neuronales, issue du Neural Prosthesis Workshop des NIH. Les résumés sont attendus le 17 février 2027.",
          links: [{ label: 'Neural Interfaces', href: 'https://www.nans.org/neural-interfaces/' }],
        },
        {
          name: 'IEEE EMBS Conference on Neural Engineering (NER 2027)',
          by: 'IEEE EMBS · 7 au 10 septembre 2027 · Politecnico di Milano, Milan',
          text: "La 13e édition de la conférence de génie neuronal de l'IEEE Engineering in Medicine and Biology Society.",
          links: [{ label: 'NER 2027', href: 'https://neuro.embs.org/2027/' }],
        },
        {
          name: 'Rencontre annuelle de la iBCI-CC',
          by: 'iBCI Collaborative Community · annuelle',
          text: "La iBCI-CC est une communauté collaborative sur les ICM implantables, réunie par Mass General Brigham et lancée en 2024. Ses groupes de travail portent entre autres sur les critères d'évaluation des essais cliniques. Sa 3e rencontre annuelle a eu lieu le 16 octobre 2026 à Washington.",
          links: [
            { label: 'iBCI-CC', href: 'https://www.ibci-cc.org/' },
            { label: 'Événements', href: 'https://www.ibci-cc.org/events' },
          ],
        },
      ],
    },
    {
      title: 'Six articles à lire',
      intro: 'Trois résultats sur la parole, deux études de sécurité et une synthèse.',
      items: [
        {
          name: 'A high-performance speech neuroprosthesis',
          by: 'Willett et coll., 2023, Nature',
          text: "Des matrices intracorticales chez une personne atteinte de SLA : 62 mots par minute, avec un taux d'erreur de 23,8 % sur un vocabulaire de 125 000 mots.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1038/s41586-023-06377-x' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37612500/' },
          ],
        },
        {
          name: 'A high-performance neuroprosthesis for speech decoding and avatar control',
          by: 'Metzger et coll., 2023, Nature',
          text: "Des enregistrements de surface à haute densité du cortex de la parole, décodés en texte à une médiane de 78 mots par minute avec 25 % d'erreur, ainsi qu'en voix de synthèse et en avatar du visage.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1038/s41586-023-06443-4' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37612505/' },
          ],
        },
        {
          name: 'An Accurate and Rapidly Calibrating Speech Neuroprosthesis',
          by: 'Card et coll., 2024, New England Journal of Medicine',
          text: "Chez un homme atteint de SLA, une exactitude de 97,5 % maintenue pendant 8,4 mois, à environ 32 mots par minute, après un bref étalonnage.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1056/NEJMoa2314132' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39141853/' },
          ],
        },
        {
          name: 'Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System',
          by: 'Rubin et coll., 2023, Neurology',
          text: "Quatorze participants et 12 203 jours d'implantation : 6 événements indésirables graves liés au dispositif, aucune infection intracrânienne, aucune explantation pour raison de sécurité et aucun décès lié au dispositif.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1212/WNL.0000000000201707' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/36639237/' },
          ],
        },
        {
          name: 'Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients (SWITCH)',
          by: 'Mitchell et coll., 2023, JAMA Neurology',
          text: "Quatre patients suivis 12 mois avec le Stentrode : aucun événement indésirable grave, aucune occlusion du vaisseau ni migration du dispositif, et tous ont contrôlé un ordinateur.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1001/jamaneurol.2022.4847' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/36622685/' },
          ],
        },
        {
          name: 'Restoring Speech Using Brain-Computer Interfaces',
          by: 'Stavisky, 2025, Annual Review of Biomedical Engineering',
          text: "Une synthèse sur les ICM de la parole : le besoin clinique, les progrès du décodage, les mesures de performance et les défis qui restent.",
          links: [
            { label: "Lire l'article", href: 'https://doi.org/10.1146/annurev-bioeng-110122-012818' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39745941/' },
          ],
        },
      ],
    },
    {
      title: 'Quatre chercheurs à suivre',
      intro: '',
      items: [
        {
          name: 'Leigh Hochberg',
          by: 'Brown University, Massachusetts General Hospital et VA Providence',
          text: "Directeur du consortium BrainGate et de ses essais cliniques, il est le chercheur clinicien principal des essais pilotes du système BrainGate2.",
          links: [{ label: 'BrainGate', href: 'https://www.braingate.org/team/leigh-hochberg-m-d-ph-d/' }],
        },
        {
          name: 'Chethan Pandarinath',
          by: 'Emory University et Georgia Tech',
          text: "Son laboratoire vise des ICM performantes et robustes pour les personnes paralysées, et maintient les bancs d'essai FALCON et Neural Latents.",
          links: [{ label: 'Systems Neural Engineering Lab', href: 'https://snel.ai/' }],
        },
        {
          name: 'Jennifer Collinger',
          by: 'University of Pittsburgh',
          text: 'Elle met au point des ICM intracorticales pour les personnes tétraplégiques.',
          links: [{ label: 'Page à Pittsburgh', href: 'https://www.rehabmedicine.pitt.edu/people/jennifer-collinger-phd' }],
        },
        {
          name: 'Edward Chang',
          by: 'University of California, San Francisco',
          text: "Son laboratoire mène l'étude BRAVO, qui met au point un dispositif traduisant les signaux du cerveau en texte et en parole.",
          links: [{ label: 'Chang Lab', href: 'https://changlab.ucsf.edu/speech-neuroprosthesis' }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: 'Données, bancs d\'essai et outils ouverts',
      intro: "Pas besoin d'un implant pour travailler sur le décodage : des enregistrements de participants sont publiés avec du code de référence.",
      items: [
        { name: "Brain-to-Text '25", href: 'https://www.kaggle.com/competitions/brain-to-text-25', text: "La compétition de décodage de la parole en texte du Neuroprosthetics Lab de UC Davis, hébergée sur Kaggle, avec du code de référence." },
        { name: 'Données de Card et coll.', href: 'https://datadryad.org/dataset/doi:10.5061/dryad.dncjsxm85', text: "Le jeu de données de l'article du NEJM sur Dryad, avec les données neuronales traitées utilisées pour Brain-to-Text '25." },
        { name: 'FALCON', href: 'https://snel-repo.github.io/falcon/', text: "Un banc d'essai sur l'adaptation des décodeurs d'ICM intracorticales au fil du temps, sur cinq jeux de données humains et de primates." },
        { name: 'Neural Latents Benchmark', href: 'https://neurallatents.github.io/', text: "Un banc d'essai pour les modèles à variables latentes sur sept jeux de données de potentiels d'action. Les soumissions sont closes et les données de test sont publiées." },
        { name: 'DANDI Archive', href: 'https://www.dandiarchive.org/', text: "L'archive de la BRAIN Initiative pour publier et partager des données de neurophysiologie." },
        { name: 'Neurodata Without Borders', href: 'https://nwb.org/', text: 'Le format standard des données de neurophysiologie, utilisé par DANDI.' },
        { name: 'BRAND', href: 'https://github.com/brandbci/brand', text: "Une plateforme temps réel pour les ICM, faite de petits nœuds reliés en graphe autour de Redis." },
        { name: 'BCI2000', href: 'https://www.bci2000.org/mediawiki/index.php/Main_Page', text: 'Un système logiciel libre et polyvalent pour la recherche sur les ICM.' },
        { name: 'Open Ephys', href: 'https://open-ephys.org/', text: "Du matériel et des logiciels d'électrophysiologie à code source ouvert." },
      ],
    },
    {
      title: 'Qui mène des études chez l\'humain',
      intro: 'Les études enregistrées sur ClinicalTrials.gov, avec leur identifiant.',
      items: [
        { name: 'BrainGate', href: 'https://www.braingate.org/', text: "Un consortium de laboratoires, d'universités et d'hôpitaux. Étude BrainGate2 (NCT00912041), en recrutement." },
        { name: 'Neuralink', href: 'https://neuralink.com/updates/', text: "Fabricant de l'implant N1, posé par un robot chirurgical. Étude PRIME (NCT06429735) et étude pivot LINK (NCT07990801)." },
        { name: 'Synchron', href: 'https://synchron.com/', text: "Fabricant du Stentrode, une ICM endovasculaire. Étude COMMAND (NCT05035823). Son site précise que le dispositif n'est approuvé pour un usage commercial nulle part." },
        { name: 'Paradromics', href: 'https://www.paradromics.com/', text: "Fabricant de Connexus, une ICM entièrement implantable à haut débit de données pour la communication. Étude Connect-One (NCT07357428)." },
        { name: 'Precision Neuroscience', href: 'https://precisionneuro.io/', text: "Fabricant de l'interface corticale Layer 7, une matrice de surface à haute résolution." },
        { name: 'Blackrock Neurotech', href: 'https://blackrockneurotech.com/', text: "Fabricant de la Utah Array, l'électrode intracorticale utilisée dans de nombreuses études d'ICM chez l'humain." },
        { name: 'Axoft', href: 'https://www.axoft.us/', text: "Un implant souple inspiré des tissus du cerveau. Étude FINESSE (NCT06673264), terminée." },
        { name: 'StairMed', href: 'https://www.stairmed.com/', text: "Une entreprise chinoise qui fabrique un implant à électrodes souples de 256 canaux. Plusieurs études enregistrées, dont NCT07603752." },
        { name: 'NEO (Neuracle)', href: 'https://clinicaltrials.gov/study/NCT06990412', text: "Le système implantable de compensation de la fonction de la main approuvé en Chine en 2026. Essai NCT06990412, terminé, 32 participants." },
      ],
    },
    {
      title: 'Communautés et balados',
      intro: '',
      items: [
        { name: 'BCI Pioneers Coalition', href: 'https://bcipioneers.org/', text: "Un forum numérique dirigé par les premiers participants à la recherche sur les ICM implantables." },
        { name: 'BCI Society', href: 'https://bcisociety.org/', text: "Une société savante qui soutient la recherche menant à des technologies permettant d'interagir avec le monde par les signaux du cerveau." },
        { name: 'Neural Implant Podcast', href: 'https://podcasts.apple.com/us/podcast/neural-implant-podcast-the-people-behind-brain/id1225709429', text: 'Les entrevues de Ladan Jiracek avec les personnes derrière les interfaces cerveau-machine et les implants neuronaux.' },
      ],
    },
    {
      title: 'Du côté de NeuroTechX',
      intro: '',
      items: [
        { name: 'Leçon : ICM invasives et intracorticales', href: '/learn/invasive-bci', text: "Ce qu'enregistrent les électrodes implantées, comment les décodeurs transforment l'activité neuronale en mouvement de curseur ou en texte, et ce que l'on sait de la sécurité." },
        { name: 'Leçon : décodage moderne', href: '/learn/modern-decoding', text: "L'apprentissage profond et les modèles de fondation pour le décodage, et comment les évaluer honnêtement." },
        { name: 'Primer, chapitre 7', href: '/learn/primer/ieeg', text: "Le chapitre du Neurotech Primer sur l'EEG intracrânien, avec une autoévaluation." },
        { name: 'Événements', href: '/events', text: 'Le BCI Meeting, Neural Interfaces et les autres rencontres à venir.' },
        { name: 'Emplois', href: '/jobs', text: 'Les postes ouverts dans les entreprises de neurotechnologie.' },
        { name: 'Sécurité et éthique', href: '/safety-and-ethics', text: "Les cadres éthiques et les règles qui s'appliquent à la neurotechnologie." },
      ],
    },
  ],
  missing: 'Il manque quelque chose? Écrivez à',
},
{
  title: 'Implanted brain-computer interfaces',
  description: 'Implanted BCIs at a glance: three ways to reach the brain, where regulation stands, the meetings, the key papers, the human studies, and open data for practising decoding.',
  eyebrow: 'Learn',
  subtitle: 'An implanted brain-computer interface (BCI) records neural activity from inside the brain or on its surface, then decodes it so that a person with paralysis can control a computer or regain speech. This page collects the field\'s meetings, papers, clinical studies and open datasets.',
  overview: {
    title: 'Three ways to reach the brain',
    body: [
      'Intracortical arrays penetrate the cortex and record the spikes of individual neurons. Surface arrays (ECoG) sit on the cortex without penetrating it. Endovascular electrodes, mounted on a stent, are delivered by catheter into a vein that runs along the cortex, without opening the skull.',
      'Where regulation stands. As of December 2026 we found no FDA marketing authorization for a long-term implanted BCI for communication or movement. In March 2025 the FDA cleared Precision Neuroscience\'s Layer 7-T cortical electrode for temporary use of less than 30 days. In November 2026 Neuralink announced the FDA\'s go-ahead to start a pivotal study.',
      'Outside the United States. In March 2026, according to Xinhua, China\'s medical products regulator (NMPA) approved an implantable system that compensates for hand motor function in people with tetraplegia from cervical spinal cord injury.',
    ],
    links: [
      { label: 'Primer chapter 7: self-check', href: '/learn/primer/ieeg' },
      { label: 'FDA 510(k) record', href: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K242618' },
      { label: 'Neuralink announcement', href: 'https://neuralink.com/updates/neuralink-receives-fda-approval-to-launch-link-pivotal-study/' },
      { label: 'Xinhua report (in Chinese)', href: 'https://www.news.cn/health/20260316/51633f2682b04b168c54e976eb4330be/c.html' },
    ],
  },
  entrySections: [
    {
      title: 'Where the field meets',
      intro: '',
      items: [
        {
          name: '12th International BCI Meeting',
          by: 'BCI Society · June 7–10, 2027 · Šibenik, Croatia',
          text: 'The BCI Society\'s meeting. Abstracts are due January 15, 2027. The site notes that exact dates are subject to change.',
          links: [
            { label: 'BCI Meeting', href: 'https://bcisociety.org/bci-meeting/' },
            { label: 'BCI Society', href: 'https://bcisociety.org/' },
          ],
        },
        {
          name: 'Neural Interfaces 2027',
          by: 'North American Neuromodulation Society · May 20–22, 2027 · Arlington, VA',
          text: 'A biennial conference on neural prosthetics and neural interfaces, descended from the NIH Neural Prosthesis Workshop. Abstracts are due February 17, 2027.',
          links: [{ label: 'Neural Interfaces', href: 'https://www.nans.org/neural-interfaces/' }],
        },
        {
          name: 'IEEE EMBS Conference on Neural Engineering (NER 2027)',
          by: 'IEEE EMBS · September 7–10, 2027 · Politecnico di Milano, Milan',
          text: 'The 13th edition of the neural engineering conference of the IEEE Engineering in Medicine and Biology Society.',
          links: [{ label: 'NER 2027', href: 'https://neuro.embs.org/2027/' }],
        },
        {
          name: 'iBCI-CC annual meeting',
          by: 'iBCI Collaborative Community · annual',
          text: 'The iBCI-CC is a collaborative community on implantable BCIs, convened by Mass General Brigham and launched in 2024. Its workgroups include one on clinical study endpoints. Its third annual meeting was held October 16, 2026 in Washington, DC.',
          links: [
            { label: 'iBCI-CC', href: 'https://www.ibci-cc.org/' },
            { label: 'Events', href: 'https://www.ibci-cc.org/events' },
          ],
        },
      ],
    },
    {
      title: 'Six papers to read',
      intro: 'Three results on speech, two safety studies and one review.',
      items: [
        {
          name: 'A high-performance speech neuroprosthesis',
          by: 'Willett et al., 2023, Nature',
          text: 'Intracortical arrays in a person with ALS: 62 words per minute, with a 23.8% word error rate on a 125,000-word vocabulary.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1038/s41586-023-06377-x' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37612500/' },
          ],
        },
        {
          name: 'A high-performance neuroprosthesis for speech decoding and avatar control',
          by: 'Metzger et al., 2023, Nature',
          text: 'High-density surface recordings of the speech cortex, decoded to text at a median 78 words per minute with a 25% word error rate, and also to synthesized speech and a facial avatar.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1038/s41586-023-06443-4' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/37612505/' },
          ],
        },
        {
          name: 'An Accurate and Rapidly Calibrating Speech Neuroprosthesis',
          by: 'Card et al., 2024, New England Journal of Medicine',
          text: 'In one man with ALS, 97.5% accuracy sustained over 8.4 months, at about 32 words per minute, after brief calibration.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1056/NEJMoa2314132' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39141853/' },
          ],
        },
        {
          name: 'Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System',
          by: 'Rubin et al., 2023, Neurology',
          text: 'Fourteen participants and 12,203 implant-days: 6 device-related serious adverse events, no intracranial infections, no explantations for safety reasons and no device-related deaths.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1212/WNL.0000000000201707' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/36639237/' },
          ],
        },
        {
          name: 'Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients (SWITCH)',
          by: 'Mitchell et al., 2023, JAMA Neurology',
          text: 'Four patients followed for 12 months with the Stentrode: no serious adverse events, no vessel occlusion or device migration, and all controlled a computer.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1001/jamaneurol.2022.4847' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/36622685/' },
          ],
        },
        {
          name: 'Restoring Speech Using Brain-Computer Interfaces',
          by: 'Stavisky, 2025, Annual Review of Biomedical Engineering',
          text: 'A review of speech BCIs: the clinical need, progress in decoding, performance metrics and the challenges that remain.',
          links: [
            { label: 'Read the paper', href: 'https://doi.org/10.1146/annurev-bioeng-110122-012818' },
            { label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/39745941/' },
          ],
        },
      ],
    },
    {
      title: 'Four researchers to follow',
      intro: '',
      items: [
        {
          name: 'Leigh Hochberg',
          by: 'Brown University, Massachusetts General Hospital and VA Providence',
          text: 'Director of the BrainGate consortium and its clinical trials, and lead clinical investigator of the pilot trials of the BrainGate2 system.',
          links: [{ label: 'BrainGate', href: 'https://www.braingate.org/team/leigh-hochberg-m-d-ph-d/' }],
        },
        {
          name: 'Chethan Pandarinath',
          by: 'Emory University and Georgia Tech',
          text: 'His lab aims for high-performing, robust BCIs for people with paralysis, and maintains the FALCON and Neural Latents benchmarks.',
          links: [{ label: 'Systems Neural Engineering Lab', href: 'https://snel.ai/' }],
        },
        {
          name: 'Jennifer Collinger',
          by: 'University of Pittsburgh',
          text: 'She develops intracortical BCI technology for people with tetraplegia.',
          links: [{ label: 'Pittsburgh profile', href: 'https://www.rehabmedicine.pitt.edu/people/jennifer-collinger-phd' }],
        },
        {
          name: 'Edward Chang',
          by: 'University of California, San Francisco',
          text: 'His lab runs the BRAVO study, which is developing a device that translates brain signals into text and speech.',
          links: [{ label: 'Chang Lab', href: 'https://changlab.ucsf.edu/speech-neuroprosthesis' }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: 'Open data, benchmarks and tools',
      intro: 'You do not need an implant to work on decoding: recordings from participants are published with baseline code.',
      items: [
        { name: "Brain-to-Text '25", href: 'https://www.kaggle.com/competitions/brain-to-text-25', text: 'The speech-to-text decoding competition from the UC Davis Neuroprosthetics Lab, hosted on Kaggle, with baseline code.' },
        { name: 'Card et al. dataset', href: 'https://datadryad.org/dataset/doi:10.5061/dryad.dncjsxm85', text: "The dataset behind the NEJM paper, on Dryad, with the processed neural data used for Brain-to-Text '25." },
        { name: 'FALCON', href: 'https://snel-repo.github.io/falcon/', text: 'A benchmark for adapting intracortical BCI decoders over time, across five human and primate datasets.' },
        { name: 'Neural Latents Benchmark', href: 'https://neurallatents.github.io/', text: 'A benchmark for latent variable models on seven spiking datasets. Submissions are closed and the test data is released.' },
        { name: 'DANDI Archive', href: 'https://www.dandiarchive.org/', text: 'The BRAIN Initiative archive for publishing and sharing neurophysiology data.' },
        { name: 'Neurodata Without Borders', href: 'https://nwb.org/', text: 'The data standard for neurophysiology, used by DANDI.' },
        { name: 'BRAND', href: 'https://github.com/brandbci/brand', text: 'A real-time platform for BCIs, built from small nodes connected in a graph around Redis.' },
        { name: 'BCI2000', href: 'https://www.bci2000.org/mediawiki/index.php/Main_Page', text: 'A free, open-source, general-purpose software system for BCI research.' },
        { name: 'Open Ephys', href: 'https://open-ephys.org/', text: 'Open-source electrophysiology hardware and software.' },
      ],
    },
    {
      title: 'Who is running human studies',
      intro: 'Studies registered on ClinicalTrials.gov, with their identifier.',
      items: [
        { name: 'BrainGate', href: 'https://www.braingate.org/', text: 'A consortium of laboratories, universities and hospitals. BrainGate2 study (NCT00912041), recruiting.' },
        { name: 'Neuralink', href: 'https://neuralink.com/updates/', text: 'Maker of the N1 implant, placed by a surgical robot. PRIME study (NCT06429735) and LINK pivotal study (NCT07990801).' },
        { name: 'Synchron', href: 'https://synchron.com/', text: 'Maker of the Stentrode, an endovascular BCI. COMMAND study (NCT05035823). Its site states the device is not approved for commercial use anywhere.' },
        { name: 'Paradromics', href: 'https://www.paradromics.com/', text: 'Maker of Connexus, a fully implantable, high-data-rate BCI for communication. Connect-One study (NCT07357428).' },
        { name: 'Precision Neuroscience', href: 'https://precisionneuro.io/', text: 'Maker of the Layer 7 cortical interface, a high-resolution surface array.' },
        { name: 'Blackrock Neurotech', href: 'https://blackrockneurotech.com/', text: 'Maker of the Utah Array, the intracortical electrode used in many human BCI studies.' },
        { name: 'Axoft', href: 'https://www.axoft.us/', text: 'A soft implant inspired by brain tissue. FINESSE study (NCT06673264), completed.' },
        { name: 'StairMed', href: 'https://www.stairmed.com/', text: 'A Chinese company making a 256-channel flexible-electrode implant. Several registered studies, including NCT07603752.' },
        { name: 'NEO (Neuracle)', href: 'https://clinicaltrials.gov/study/NCT06990412', text: 'The implantable hand-function system approved in China in 2026. Trial NCT06990412, completed, 32 participants.' },
      ],
    },
    {
      title: 'Communities and podcasts',
      intro: '',
      items: [
        { name: 'BCI Pioneers Coalition', href: 'https://bcipioneers.org/', text: 'A digital forum led by the first implantable BCI research participants.' },
        { name: 'BCI Society', href: 'https://bcisociety.org/', text: 'A scientific society that fosters research leading to technologies that let people interact with the world through brain signals.' },
        { name: 'Neural Implant Podcast', href: 'https://podcasts.apple.com/us/podcast/neural-implant-podcast-the-people-behind-brain/id1225709429', text: 'Ladan Jiracek\'s interviews with the people behind brain-machine interfaces and neural implants.' },
      ],
    },
    {
      title: 'From NeuroTechX',
      intro: '',
      items: [
        { name: 'Lesson: Invasive and Intracortical BCI', href: '/learn/invasive-bci', text: 'What implanted electrodes record, how decoders turn neural activity into cursor movement or text, and what is known about safety.' },
        { name: 'Lesson: Modern EEG Decoding', href: '/learn/modern-decoding', text: 'Deep learning and foundation models for decoding, and how to evaluate them honestly.' },
        { name: 'Primer chapter 7', href: '/learn/primer/ieeg', text: 'The Neurotech Primer chapter on intracranial EEG, with a self-check.' },
        { name: 'Events', href: '/events', text: 'The BCI Meeting, Neural Interfaces and the other upcoming meetings.' },
        { name: 'Jobs', href: '/jobs', text: 'Open roles at neurotechnology companies.' },
        { name: 'Safety and ethics', href: '/safety-and-ethics', text: 'The ethical frameworks and rules that apply to neurotechnology.' },
      ],
    },
  ],
  missing: 'Something missing? Write to',
},
);
