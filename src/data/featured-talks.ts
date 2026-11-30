// Recent talks from open science communities, shown first on /education/webinars.
// Titles, speakers and dates checked against each video's YouTube page on 2026-11-29.
// Newest first. Descriptions: French first, then English.

export interface FeaturedTalk {
    id: string; // YouTube video id
    publishedAt: string;
    channelTitle: string;
    title: string; // as published (English)
    fr: string;
    en: string;
}

export const featuredTalks: FeaturedTalk[] = [
    {
        id: 'JEEqMrKMWQQ',
        publishedAt: '2026-11-12',
        channelTitle: 'Neuromatch',
        title: 'AISS Seminar - Towards a Digital Model of Cognition in the Human Brain',
        fr: "Jean-Rémi King (FAIR, Meta) compare des modèles de langage, de son et de vidéo aux réponses du cerveau enregistrées en EEG, MEG, iEEG et IRMf.",
        en: 'Jean-Rémi King (FAIR, Meta) compares language, sound and video models with brain responses recorded with EEG, MEG, iEEG and fMRI.',
    },
    {
        id: 'Ps87bsF0v0k',
        publishedAt: '2026-11-11',
        channelTitle: 'Neuromatch',
        title: 'From Channels to Circuits: Real Research Projects on the Open Brain Institute Platform',
        fr: "Natali Barros Zulaica (Open Brain Institute) présente des projets d'étudiants-chercheurs, de la modélisation d'un canal ionique aux circuits neuronaux.",
        en: 'Natali Barros Zulaica (Open Brain Institute) presents scholar research projects, from modelling single ion channels to neural circuits.',
    },
    {
        id: '02LYdvefbS0',
        publishedAt: '2026-10-22',
        channelTitle: 'Neuromatch',
        title: 'AISS Seminar - Inductive Biases in Natural Systems',
        fr: "Michael J. Tarr (Carnegie Mellon) explique comment des biais inductifs issus de l'évolution façonnent des systèmes cérébraux spécialisés.",
        en: 'Michael J. Tarr (Carnegie Mellon) on how evolved inductive biases shape specialised systems in the brain.',
    },
    {
        id: '9PrjIULcUJs',
        publishedAt: '2026-08-20',
        channelTitle: 'Neuromatch',
        title: 'AISS Seminar - Emerging Questions in AI Welfare',
        fr: "Winnie Street et Geoff Keeling (Google) examinent si des systèmes d'IA pourraient un jour avoir un bien-être à prendre en compte.",
        en: 'Winnie Street and Geoff Keeling (Google) ask whether AI systems could ever have welfare that matters morally.',
    },
    {
        id: 'pW_LXnFsGmc',
        publishedAt: '2026-07-22',
        channelTitle: 'Neuromatch',
        title: 'AISS Seminar - Discovering Interpretable Symbolic Models of Human and Animal Behavior with LLMs',
        fr: "Kim Stachenfeld (Google DeepMind, Columbia) montre comment des modèles de langage peuvent découvrir des modèles interprétables de l'apprentissage.",
        en: 'Kim Stachenfeld (Google DeepMind, Columbia) shows how language models can discover interpretable models of learning.',
    },
];
