import type { TopicText } from '@/components/TopicPage';
import { bilingual } from '../text';

// Checked against the statutes on each legislature's own site, PubMed, Crossref and each
// organization's own site in December 2026. This page describes laws; it is not legal advice.
export default bilingual<TopicText>(
{
  title: "Neurodroits et droit des données neuronales",
  description: "Les neurodroits et les données neuronales en bref : l'idée, les critiques, les lois adoptées, la situation au Canada, les textes internationaux et qui suivre.",
  eyebrow: "Apprendre",
  subtitle: "À mesure que des appareils mesurent l'activité du système nerveux hors de l'hôpital, des législateurs se demandent comment protéger ces données. Cette page rassemble l'idée des neurodroits, ses critiques, les lois adoptées et les textes internationaux. Elle décrit des lois et ne constitue pas un avis juridique.",
  overview: {
    title: "Une idée, deux approches et une critique",
    body: [
      "L'idée. En 2017, Ienca et Andorno ont proposé quatre nouveaux droits : la liberté cognitive, la vie privée mentale, l'intégrité mentale et la continuité psychologique. La même année, Yuste et ses collègues ont soutenu dans Nature que l'intelligence artificielle et les interfaces cerveau-ordinateur doivent respecter la vie privée, l'identité, l'agentivité et l'égalité des personnes.",
      "Deux approches. Le Chili a inscrit la protection de l'activité cérébrale dans sa constitution. La plupart des autres textes prennent une voie plus modeste : ils ajoutent les données neuronales à la liste des renseignements sensibles d'une loi existante sur la vie privée. La loi de la Californie, par exemple, vise l'information produite en mesurant l'activité du système nerveux central ou périphérique et qui n'est pas inférée à partir d'information non neuronale.",
      "La critique. Bublitz soutient que ces nouveaux droits ne devraient pas être adoptés tels quels, parce qu'ils gonflent le catalogue des droits et traitent le cerveau comme un cas à part, et qu'il vaut mieux développer les droits existants. Les définitions varient aussi d'une loi à l'autre : certaines couvrent le système nerveux périphérique, d'autres seulement le système nerveux central.",
    ],
    links: [
      { label: "Notre page Sécurité et éthique", href: "/safety-and-ethics" },
      { label: "Primer, chapitre 16 : autoévaluation", href: "/learn/primer/neuroethics" },
    ],
  },
  entrySections: [
    {
      title: "Les lois adoptées",
      intro: "Les textes que nous avons pu lire sur le site du législateur. La liste n'est pas exhaustive.",
      items: [
        {
          name: "Chili : loi 21.383",
          by: "Réforme constitutionnelle · promulguée le 14 octobre 2021",
          text: "Modifie la constitution pour que la loi protège spécialement l'activité cérébrale et l'information qui en provient.",
          links: [{ label: "Texte de la loi", href: "https://www.bcn.cl/leychile/navegar?idNorma=1166983" }],
        },
        {
          name: "Colorado : HB24-1058",
          by: "Signée le 17 avril 2024",
          text: "Ajoute les données biologiques, dont les données neuronales, aux données sensibles de la loi sur la vie privée du Colorado.",
          links: [{ label: "Page du projet de loi", href: "https://leg.colorado.gov/bills/hb24-1058" }],
        },
        {
          name: "Californie : SB 1223",
          by: "Approuvée le 28 septembre 2024 · chapitre 887",
          text: "Ajoute les données neuronales aux renseignements personnels sensibles de la loi californienne sur la protection des consommateurs.",
          links: [{ label: "Texte de la loi", href: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB1223" }],
        },
        {
          name: "Montana : SB 163",
          by: "Session de 2025 · chapitre 345",
          text: "Étend la loi sur la confidentialité de l'information génétique aux « données de neurotechnologie », le terme retenu par cet État.",
          links: [{ label: "Texte de la loi", href: "https://archive.legmt.gov/content/Sessions/69th/Contractor_index/CH0345.pdf" }],
        },
        {
          name: "Connecticut : SB 1295",
          by: "Public Act 25-113 · session de 2025",
          text: "Ajoute aux données sensibles les données neuronales, définies comme l'information produite en mesurant l'activité du système nerveux central.",
          links: [{ label: "Texte de la loi", href: "https://www.cga.ct.gov/2025/ACT/PA/PDF/2025PA-00113-R00SB-01295-PA.PDF" }],
        },
        {
          name: "Vermont : Act 101 et Act 145",
          by: "Signées le 18 mai et le 16 juin 2026",
          text: "La première reconnaît un droit à la confidentialité des données mentales et neuronales. La seconde, une loi générale sur la vie privée des consommateurs, classe les données neuronales parmi les données sensibles et entre en vigueur le 1er janvier 2028.",
          links: [
            { label: "Act 101", href: "https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT101/ACT101%20As%20Enacted.pdf" },
            { label: "Act 145", href: "https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT145/ACT145%20As%20Enacted.pdf" },
          ],
        },
      ],
    },
    {
      title: "Encore à l'étude",
      intro: "",
      items: [
        {
          name: "États-Unis : MIND Act (S.2925)",
          by: "Sénat · déposé le 29 septembre 2025",
          text: "Un projet de loi fédéral sur les données neuronales, renvoyé en comité. Nous n'avons trouvé aucune autre étape depuis.",
          links: [{ label: "Page du projet de loi", href: "https://www.congress.gov/bill/119th-congress/senate-bill/2925" }],
        },
        {
          name: "Brésil : PEC 29/2023",
          by: "Sénat fédéral · en cours d'examen",
          text: "Une proposition de modification constitutionnelle, toujours à l'étude au Sénat.",
          links: [{ label: "Page de la proposition", href: "https://www25.senado.leg.br/web/atividade/materias/-/materia/158095" }],
        },
        {
          name: "Nations Unies : lignes directrices",
          by: "Conseil des droits de l'homme · résolution 58/6 du 2 avril 2025",
          text: "Le Conseil a demandé à son Comité consultatif de rédiger des lignes directrices sur l'application des droits de la personne existants aux neurotechnologies.",
          links: [{ label: "Résolution 58/6", href: "https://documents.un.org/doc/undoc/gen/g25/052/53/pdf/g2505253.pdf" }],
        },
      ],
    },
    {
      title: "Au Canada",
      intro: "",
      items: [
        {
          name: "Commissariat à la protection de la vie privée du Canada",
          by: "Bulletin d'interprétation sur les renseignements sensibles",
          text: "Le Commissariat a ajouté les « données neuronales » à la liste des renseignements personnels généralement considérés comme sensibles et qui exigent un degré de protection plus élevé. Il s'agit d'une interprétation de la loi fédérale existante, pas d'une nouvelle loi.",
          links: [{ label: "Bulletin d'interprétation", href: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda-compliance-help/pipeda-interpretation-bulletins/interpretations_10_sensible/" }],
        },
        {
          name: "Principles and Priorities for Responsible Innovation in Neurotechnology for Canada",
          by: "Illes et coll., Canadian Journal of Neurological Sciences",
          text: "Des principes et des priorités proposés pour une innovation responsable en neurotechnologie au Canada.",
          links: [{ label: "Lire l'article", href: "https://doi.org/10.1017/cjn.2024.322" }],
        },
        {
          name: "Au Québec",
          by: "Commission d'accès à l'information",
          text: "Nous n'avons trouvé aucune position de la Commission portant précisément sur les données neuronales. Ses règles sur la biométrie sont le point de départ le plus proche.",
          links: [{ label: "La biométrie selon la Commission", href: "https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/biometrie" }],
        },
      ],
    },
    {
      title: "Six textes à lire",
      intro: "",
      items: [
        {
          name: "Towards new human rights in the age of neuroscience and neurotechnology",
          by: "Ienca et Andorno, 2017, Life Sciences, Society and Policy",
          text: "La proposition des quatre droits.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1186/s40504-017-0050-1" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/28444626/" },
          ],
        },
        {
          name: "Four ethical priorities for neurotechnologies and AI",
          by: "Yuste et coll., 2017, Nature",
          text: "Vie privée, identité, agentivité et égalité : les quatre priorités.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1038/551159a" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/29120438/" },
          ],
        },
        {
          name: "Novel Neurorights: From Nonsense to Substance",
          by: "Bublitz, 2022, Neuroethics",
          text: "La critique : développer les droits existants plutôt qu'en créer de nouveaux.",
          links: [{ label: "Lire l'article", href: "https://doi.org/10.1007/s12152-022-09481-3" }],
        },
        {
          name: "Minding Rights: Mapping Ethical and Legal Foundations of 'Neurorights'",
          by: "Ligthart et coll., 2023, Cambridge Quarterly of Healthcare Ethics",
          text: "Une tentative de compréhension commune et minimale des droits en cause, cosignée par des partisans et des critiques.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1017/S0963180123000245" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/37183686/" },
          ],
        },
        {
          name: "Safeguarding Brain Data: Assessing the Privacy Practices of Consumer Neurotechnology Companies",
          by: "Neurorights Foundation, 2024",
          text: "Une analyse des politiques de confidentialité de 30 entreprises de neurotechnologie grand public.",
          links: [{ label: "Rapports de la fondation", href: "https://www.neurorightsfoundation.org/research/reports" }],
        },
        {
          name: "Safeguarding Neural Data",
          by: "Young et coll., 2026, Neurology",
          text: "Un tour d'horizon récent des lois des États américains et du projet de loi fédéral.",
          links: [
            { label: "Lire l'article", href: "https://doi.org/10.1212/WNL.0000000000214942" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/42060878/" },
          ],
        },
      ],
    },
    {
      title: "Six personnes à suivre",
      intro: "",
      items: [
        {
          name: "Nita Farahany",
          by: "Duke University School of Law",
          text: "Spécialiste des enjeux éthiques, juridiques et sociaux des technologies émergentes, et auteure de The Battle for Your Brain (2023).",
          links: [
            { label: "Page à Duke", href: "https://law.duke.edu/fac/farahany" },
            { label: "Le livre", href: "https://us.macmillan.com/books/9781250272959/thebattleforyourbrain/" },
          ],
        },
        {
          name: "Diana Saville",
          by: "BrainMind",
          text: "Cofondatrice et présidente de BrainMind, dont l'initiative de neuroéthique a réuni en 2026 le sommet Asilomar for the Brain and Mind, consacré à des principes éthiques communs et à des outils pratiques pour une neuro-innovation responsable.",
          links: [
            { label: "Équipe de BrainMind", href: "https://brainmind.org/team" },
            { label: "Initiative de neuroéthique", href: "https://brainmind.org/neuroethics" },
          ],
        },
        {
          name: "Ricardo Chavarriaga",
          by: "Haute école des sciences appliquées de Zurich (ZHAW)",
          text: "Il dirige le groupe Responsible AI Innovation. Il a fait partie de la délégation suisse aux négociations de la recommandation de l'UNESCO et a présidé jusqu'en 2026 le groupe de l'IEEE Standards Association sur les neurotechnologies pour les interfaces cerveau-machine.",
          links: [
            { label: "Page à la ZHAW", href: "https://www.zhaw.ch/en/about-us/person/char" },
            { label: "La ZHAW sur son rôle", href: "https://www.zhaw.ch/en/about-us/news/news-releases/news-detail/event-news/cai-contributes-actively-to-the-development-of-recommendations-on-the-responsible-development-of-neurotechnologies" },
          ],
        },
        {
          name: "Jennifer Chandler",
          by: "Université d'Ottawa",
          text: "Titulaire de la Chaire de recherche du Canada (niveau 1) sur le droit et l'éthique des technologies du cerveau.",
          links: [{ label: "Page à l'Université d'Ottawa", href: "https://www.uottawa.ca/faculty-law/common-law/faculty/chandler-jennifer" }],
        },
        {
          name: "Eric Racine",
          by: "Institut de recherches cliniques de Montréal (IRCM)",
          text: "Chercheur en bioéthique, il dirige l'Unité de recherche en éthique pragmatique de la santé et a contribué au développement de la neuroéthique.",
          links: [{ label: "Page à l'IRCM", href: "https://www.ircm.qc.ca/en/researchers/eric-racine" }],
        },
        {
          name: "Marcello Ienca",
          by: "Université technique de Munich",
          text: "Coauteur de la proposition de 2017, il étudie le développement éthiquement durable des systèmes d'IA et des neurotechnologies.",
          links: [{ label: "Page à la TUM", href: "https://www.professoren.tum.de/en/ienca-marcello" }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "Les textes internationaux",
      intro: "Aucun n'est une loi : ce sont des recommandations, des rapports, des déclarations et des cadres volontaires.",
      items: [
        { name: "UNESCO", href: "https://www.unesco.org/en/ethics-neurotech/recommendation", text: "La Recommandation sur l'éthique des neurotechnologies, adoptée par la Conférence générale en novembre 2025." },
        { name: "OCDE", href: "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457", text: "La Recommandation du Conseil sur l'innovation responsable dans le domaine des neurotechnologies, adoptée en 2019." },
        { name: "Nations Unies", href: "https://documents.un.org/doc/undoc/gen/g24/133/28/pdf/g2413328.pdf", text: "Le rapport de 2024 du Comité consultatif du Conseil des droits de l'homme sur les neurotechnologies et les droits de la personne." },
        { name: "Comité juridique interaméricain", href: "https://www.oas.org/en/sla/iajc/docs/CJI-RES_281_CII-O-23_corr1_ENG.pdf", text: "Une déclaration de dix principes sur les neurosciences, les neurotechnologies et les droits de la personne, adoptée en mars 2023." },
        { name: "Organisation mondiale de la Santé", href: "https://www.who.int/publications/i/item/9789240109049", text: "Une analyse, publiée en juin 2025, des possibilités et des défis de la neurotechnologie pour la santé mondiale : neuro-imagerie, interfaces cerveau-ordinateur, neuromodulation et dispositifs neurologiques." },
        { name: "Forum économique mondial", href: "https://www.weforum.org/publications/earning-trust-in-neurotechnology", text: "Earning Trust in Neurotechnology présente les NeuroTrust Commitments et le NeuroTrust Index, élaborés par son conseil sur la neurotechnologie avec le Cognitive Futures Lab de Duke University." },
        { name: "Contrôleur européen de la protection des données", href: "https://www.edps.europa.eu/data-protection/our-work/publications/techdispatch/2024-06-03-techdispatch-12024-neurodata_en", text: "TechDispatch 1/2024, un dossier sur les neurodonnées publié en juin 2024." },
      ],
    },
    {
      title: "Organisations",
      intro: "",
      items: [
        { name: "International Neuroethics Society", href: "https://neuroethicssociety.org/meeting/", text: "Une association d'étudiants, de chercheurs et de professionnels. Sa prochaine rencontre annuelle a lieu à Madrid et en ligne, du 7 au 9 avril 2027." },
        { name: "BrainMind", href: "https://brainmind.org/neuroethics", text: "Une communauté privée en sciences du cerveau. Son initiative de neuroéthique offre un cours d'introduction gratuit et cinq outils éthiques pour les jeunes entreprises." },
        { name: "Neurorights Foundation", href: "https://neurorightsfoundation.org/", text: "Une organisation qui veut que les neurotechnologies servent le bien commun et soient protégées contre les abus." },
        { name: "Institute of Neuroethics", href: "https://instituteofneuroethics.org/", text: "Un groupe de réflexion et d'action consacré à la neuroéthique." },
        { name: "Centre for Neurotechnology and Law", href: "https://www.neurotechlaw.com/", text: "Un centre qui réunit des spécialistes des neurosciences et du droit." },
        { name: "Future of Privacy Forum", href: "https://fpf.org/blog/the-neural-data-goldilocks-problem-defining-neural-data-in-u-s-state-privacy-laws/", text: "Une analyse des façons dont les lois des États américains définissent les données neuronales." },
        { name: "IEEE Neuroethics Framework", href: "https://brain.ieee.org/publications/ieee-neuroethics-framework/", text: "Un cadre éthique évolutif pour les neurotechnologies, élaboré par des bénévoles." },
      ],
    },
    {
      title: "Du côté de NeuroTechX",
      intro: "",
      items: [
        { name: "Sécurité et éthique", href: "/safety-and-ethics", text: "Les bases pratiques : sécurité de l'EEG, confidentialité des données neuronales, cadres de neuroéthique et voies réglementaires." },
        { name: "Primer, chapitre 16", href: "/learn/primer/neuroethics", text: "Le chapitre du Neurotech Primer sur la neuroéthique, avec une autoévaluation." },
        { name: "ICM implantées", href: "/implanted-bci", text: "Les essais chez l'humain qui rendent ces questions concrètes." },
        { name: "Glossaire", href: "/glossary", text: "Les termes de la neurotechnologie, en clair." },
      ],
    },
  ],
  missing: "Il manque quelque chose? Écrivez à",
},
{
  title: "Neurorights and neural data law",
  description: "Neurorights and neural data at a glance: the idea, the criticism, the laws passed, where Canada stands, the international texts and who to follow.",
  eyebrow: "Learn",
  subtitle: "As devices measure nervous system activity outside the hospital, lawmakers are asking how to protect that data. This page collects the idea of neurorights, its critics, the laws passed and the international texts. It describes laws and is not legal advice.",
  overview: {
    title: "One idea, two approaches and a criticism",
    body: [
      "The idea. In 2017, Ienca and Andorno proposed four new rights: cognitive liberty, mental privacy, mental integrity and psychological continuity. The same year, Yuste and colleagues argued in Nature that artificial intelligence and brain-computer interfaces must respect people's privacy, identity, agency and equality.",
      "Two approaches. Chile wrote the protection of brain activity into its constitution. Most other texts take a more modest route: they add neural data to the list of sensitive information in an existing privacy law. California's law, for example, covers information generated by measuring the activity of the central or peripheral nervous system that is not inferred from non-neural information.",
      "The criticism. Bublitz argues that these new rights should not be adopted as proposed, because they inflate the catalogue of rights and treat the brain as a special case, and that existing rights should be developed instead. Definitions also vary from one law to the next: some cover the peripheral nervous system, others only the central nervous system.",
    ],
    links: [
      { label: "Our Safety and ethics page", href: "/safety-and-ethics" },
      { label: "Primer chapter 16: self-check", href: "/learn/primer/neuroethics" },
    ],
  },
  entrySections: [
    {
      title: "Laws passed",
      intro: "The texts we could read on the lawmaker's own site. The list is not exhaustive.",
      items: [
        {
          name: "Chile: Law 21.383",
          by: "Constitutional amendment · promulgated October 14, 2021",
          text: "Amends the constitution so that the law must especially protect brain activity and the information that comes from it.",
          links: [{ label: "Text of the law", href: "https://www.bcn.cl/leychile/navegar?idNorma=1166983" }],
        },
        {
          name: "Colorado: HB24-1058",
          by: "Signed April 17, 2024",
          text: "Adds biological data, including neural data, to the sensitive data covered by the Colorado Privacy Act.",
          links: [{ label: "Bill page", href: "https://leg.colorado.gov/bills/hb24-1058" }],
        },
        {
          name: "California: SB 1223",
          by: "Approved September 28, 2024 · Chapter 887",
          text: "Adds neural data to the sensitive personal information covered by the California Consumer Privacy Act.",
          links: [{ label: "Text of the law", href: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB1223" }],
        },
        {
          name: "Montana: SB 163",
          by: "2025 session · Chapter 345",
          text: "Extends the Genetic Information Privacy Act to \"neurotechnology data\", the term this state uses.",
          links: [{ label: "Text of the law", href: "https://archive.legmt.gov/content/Sessions/69th/Contractor_index/CH0345.pdf" }],
        },
        {
          name: "Connecticut: SB 1295",
          by: "Public Act 25-113 · 2025 session",
          text: "Adds neural data to sensitive data, defined as information generated by measuring the activity of the central nervous system.",
          links: [{ label: "Text of the law", href: "https://www.cga.ct.gov/2025/ACT/PA/PDF/2025PA-00113-R00SB-01295-PA.PDF" }],
        },
        {
          name: "Vermont: Act 101 and Act 145",
          by: "Signed May 18 and June 16, 2026",
          text: "The first recognizes a right to mental and neural data privacy. The second, a general consumer privacy law, lists neural data as sensitive data and takes effect on January 1, 2028.",
          links: [
            { label: "Act 101", href: "https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT101/ACT101%20As%20Enacted.pdf" },
            { label: "Act 145", href: "https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT145/ACT145%20As%20Enacted.pdf" },
          ],
        },
      ],
    },
    {
      title: "Still pending",
      intro: "",
      items: [
        {
          name: "United States: MIND Act (S.2925)",
          by: "Senate · introduced September 29, 2025",
          text: "A federal bill on neural data, referred to committee. We found no further action since.",
          links: [{ label: "Bill page", href: "https://www.congress.gov/bill/119th-congress/senate-bill/2925" }],
        },
        {
          name: "Brazil: PEC 29/2023",
          by: "Federal Senate · under consideration",
          text: "A proposed constitutional amendment, still before the Senate.",
          links: [{ label: "Proposal page", href: "https://www25.senado.leg.br/web/atividade/materias/-/materia/158095" }],
        },
        {
          name: "United Nations: guidelines",
          by: "Human Rights Council · resolution 58/6 of April 2, 2025",
          text: "The Council asked its Advisory Committee to draft guidelines on applying existing human rights to neurotechnologies.",
          links: [{ label: "Resolution 58/6", href: "https://documents.un.org/doc/undoc/gen/g25/052/53/pdf/g2505253.pdf" }],
        },
      ],
    },
    {
      title: "In Canada",
      intro: "",
      items: [
        {
          name: "Office of the Privacy Commissioner of Canada",
          by: "Interpretation bulletin on sensitive information",
          text: "The Office has added \"neural data\" to the list of personal information that will generally be considered sensitive and require a higher degree of protection. This is an interpretation of the existing federal law, not a new law.",
          links: [{ label: "Interpretation bulletin", href: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda-compliance-help/pipeda-interpretation-bulletins/interpretations_10_sensible/" }],
        },
        {
          name: "Principles and Priorities for Responsible Innovation in Neurotechnology for Canada",
          by: "Illes et al., Canadian Journal of Neurological Sciences",
          text: "Proposed principles and priorities for responsible innovation in neurotechnology in Canada.",
          links: [{ label: "Read the paper", href: "https://doi.org/10.1017/cjn.2024.322" }],
        },
        {
          name: "In Quebec",
          by: "Commission d'accès à l'information",
          text: "We found no position from the Commission that deals specifically with neural data. Its rules on biometrics are the closest starting point.",
          links: [{ label: "The Commission on biometrics", href: "https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/biometrie" }],
        },
      ],
    },
    {
      title: "Six texts to read",
      intro: "",
      items: [
        {
          name: "Towards new human rights in the age of neuroscience and neurotechnology",
          by: "Ienca and Andorno, 2017, Life Sciences, Society and Policy",
          text: "The proposal of the four rights.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1186/s40504-017-0050-1" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/28444626/" },
          ],
        },
        {
          name: "Four ethical priorities for neurotechnologies and AI",
          by: "Yuste et al., 2017, Nature",
          text: "Privacy, identity, agency and equality: the four priorities.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1038/551159a" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/29120438/" },
          ],
        },
        {
          name: "Novel Neurorights: From Nonsense to Substance",
          by: "Bublitz, 2022, Neuroethics",
          text: "The critique: develop existing rights instead of creating new ones.",
          links: [{ label: "Read the paper", href: "https://doi.org/10.1007/s12152-022-09481-3" }],
        },
        {
          name: "Minding Rights: Mapping Ethical and Legal Foundations of 'Neurorights'",
          by: "Ligthart et al., 2023, Cambridge Quarterly of Healthcare Ethics",
          text: "An attempt at a common, minimal understanding of the rights at stake, co-written by proponents and critics.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1017/S0963180123000245" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/37183686/" },
          ],
        },
        {
          name: "Safeguarding Brain Data: Assessing the Privacy Practices of Consumer Neurotechnology Companies",
          by: "Neurorights Foundation, 2024",
          text: "An analysis of the privacy policies of 30 consumer neurotechnology companies.",
          links: [{ label: "The foundation's reports", href: "https://www.neurorightsfoundation.org/research/reports" }],
        },
        {
          name: "Safeguarding Neural Data",
          by: "Young et al., 2026, Neurology",
          text: "A recent overview of the US state laws and the federal bill.",
          links: [
            { label: "Read the paper", href: "https://doi.org/10.1212/WNL.0000000000214942" },
            { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/42060878/" },
          ],
        },
      ],
    },
    {
      title: "Six people to follow",
      intro: "",
      items: [
        {
          name: "Nita Farahany",
          by: "Duke University School of Law",
          text: "A scholar of the ethical, legal and social implications of emerging technologies, and the author of The Battle for Your Brain (2023).",
          links: [
            { label: "Duke page", href: "https://law.duke.edu/fac/farahany" },
            { label: "The book", href: "https://us.macmillan.com/books/9781250272959/thebattleforyourbrain/" },
          ],
        },
        {
          name: "Diana Saville",
          by: "BrainMind",
          text: "Co-founder and President of BrainMind, whose Neuroethics Initiative convened the 2026 summit Asilomar for the Brain and Mind, on shared ethical principles and practical tools for responsible neuroinnovation.",
          links: [
            { label: "BrainMind team", href: "https://brainmind.org/team" },
            { label: "Neuroethics Initiative", href: "https://brainmind.org/neuroethics" },
          ],
        },
        {
          name: "Ricardo Chavarriaga",
          by: "Zurich University of Applied Sciences (ZHAW)",
          text: "Leads the Responsible AI Innovation group. He joined the Swiss delegation in the negotiations on the UNESCO recommendation, and until 2026 chaired the IEEE Standards Association group on neurotechnologies for brain-machine interfaces.",
          links: [
            { label: "ZHAW page", href: "https://www.zhaw.ch/en/about-us/person/char" },
            { label: "ZHAW on his role", href: "https://www.zhaw.ch/en/about-us/news/news-releases/news-detail/event-news/cai-contributes-actively-to-the-development-of-recommendations-on-the-responsible-development-of-neurotechnologies" },
          ],
        },
        {
          name: "Jennifer Chandler",
          by: "University of Ottawa",
          text: "Holds the Canada Research Chair (Tier 1) in the Law and Ethics of Brain Technologies.",
          links: [{ label: "University of Ottawa page", href: "https://www.uottawa.ca/faculty-law/common-law/faculty/chandler-jennifer" }],
        },
        {
          name: "Eric Racine",
          by: "Institut de recherches cliniques de Montréal (IRCM)",
          text: "A bioethics researcher who leads the Pragmatic Health Ethics Research Unit and has contributed to the development of neuroethics.",
          links: [{ label: "IRCM page", href: "https://www.ircm.qc.ca/en/researchers/eric-racine" }],
        },
        {
          name: "Marcello Ienca",
          by: "Technical University of Munich",
          text: "Co-author of the 2017 proposal. He studies the ethically sustainable development of AI systems and neurotechnologies.",
          links: [{ label: "TUM page", href: "https://www.professoren.tum.de/en/ienca-marcello" }],
        },
      ],
    },
  ],
  cardSections: [
    {
      title: "International texts",
      intro: "None of these is a law: they are recommendations, reports, declarations and voluntary frameworks.",
      items: [
        { name: "UNESCO", href: "https://www.unesco.org/en/ethics-neurotech/recommendation", text: "The Recommendation on the Ethics of Neurotechnology, adopted by the General Conference in November 2025." },
        { name: "OECD", href: "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457", text: "The Recommendation of the Council on Responsible Innovation in Neurotechnology, adopted in 2019." },
        { name: "United Nations", href: "https://documents.un.org/doc/undoc/gen/g24/133/28/pdf/g2413328.pdf", text: "The 2024 report of the Human Rights Council Advisory Committee on neurotechnology and human rights." },
        { name: "Inter-American Juridical Committee", href: "https://www.oas.org/en/sla/iajc/docs/CJI-RES_281_CII-O-23_corr1_ENG.pdf", text: "A declaration of ten principles on neuroscience, neurotechnologies and human rights, adopted in March 2023." },
        { name: "World Health Organization", href: "https://www.who.int/publications/i/item/9789240109049", text: "A landscape analysis, published in June 2025, of the opportunities and challenges for neurotechnology in global health: neuroimaging, brain-computer interfaces, neuromodulation and neurological devices." },
        { name: "World Economic Forum", href: "https://www.weforum.org/publications/earning-trust-in-neurotechnology", text: "Earning Trust in Neurotechnology introduces the NeuroTrust Commitments and NeuroTrust Index, developed by its Global Future Council on Neurotechnology with Duke University's Cognitive Futures Lab." },
        { name: "European Data Protection Supervisor", href: "https://www.edps.europa.eu/data-protection/our-work/publications/techdispatch/2024-06-03-techdispatch-12024-neurodata_en", text: "TechDispatch 1/2024, a briefing on neurodata published in June 2024." },
      ],
    },
    {
      title: "Organizations",
      intro: "",
      items: [
        { name: "International Neuroethics Society", href: "https://neuroethicssociety.org/meeting/", text: "An association of students, scholars and professionals. Its next annual meeting is in Madrid and online, April 7–9, 2027." },
        { name: "BrainMind", href: "https://brainmind.org/neuroethics", text: "A private community in brain science. Its Neuroethics Initiative offers a free crash course and five ethical tools for startups." },
        { name: "Neurorights Foundation", href: "https://neurorightsfoundation.org/", text: "An organization working to ensure that neurotechnologies are used for social good and safeguarded from misuse." },
        { name: "Institute of Neuroethics", href: "https://instituteofneuroethics.org/", text: "A think and do tank devoted to neuroethics." },
        { name: "Centre for Neurotechnology and Law", href: "https://www.neurotechlaw.com/", text: "A centre that brings together expertise in neuroscience and law." },
        { name: "Future of Privacy Forum", href: "https://fpf.org/blog/the-neural-data-goldilocks-problem-defining-neural-data-in-u-s-state-privacy-laws/", text: "An analysis of how US state laws define neural data." },
        { name: "IEEE Neuroethics Framework", href: "https://brain.ieee.org/publications/ieee-neuroethics-framework/", text: "An evolving ethical framework for neurotechnologies, developed by volunteers." },
      ],
    },
    {
      title: "From NeuroTechX",
      intro: "",
      items: [
        { name: "Safety and ethics", href: "/safety-and-ethics", text: "Practical fundamentals: EEG safety, neural data privacy, neuroethics frameworks and regulatory pathways." },
        { name: "Primer chapter 16", href: "/learn/primer/neuroethics", text: "The Neurotech Primer chapter on neuroethics, with a self-check." },
        { name: "Implanted BCI", href: "/implanted-bci", text: "The human studies that make these questions concrete." },
        { name: "Glossary", href: "/glossary", text: "Neurotechnology terms in plain language." },
      ],
    },
  ],
  missing: "Something missing? Write to",
},
);
