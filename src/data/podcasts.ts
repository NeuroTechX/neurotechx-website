// Neurotech podcasts shown on /reports under "Who to listen to".
// Hosts, links and activity checked against each show's own feed on 2026-11-28.
// Only shows that published an episode in the last few months are listed.

export interface Podcast {
    name: string;
    by: string;
    about: string;
    fr: string;
    href: string;
}

export const podcasts: Podcast[] = [
    {
        name: 'The Business of Neurotech',
        by: 'Adam Fraser',
        about: 'Interviews on the commercial side of the field: how work in neuromodulation, BCI and medical devices becomes a company, from funding to business model.',
        fr: "Des entrevues sur le volet commercial du domaine : comment des travaux en neuromodulation, en ICM et en dispositifs médicaux deviennent une entreprise, du financement au modèle d'affaires.",
        href: 'https://www.businessofneurotech.com/',
    },
    {
        name: 'fus Forward',
        by: 'Charles Caskey and Keith Murphy',
        about: 'Conversations about non-invasive focused ultrasound for stimulating the brain, hosted by a Vanderbilt professor and a start-up co-founder.',
        fr: "Des conversations sur les ultrasons focalisés non invasifs pour stimuler le cerveau, animées par un professeur de Vanderbilt et un cofondateur d'entreprise en démarrage.",
        href: 'https://podcasts.apple.com/us/podcast/fus-forward/id1857021050',
    },
    {
        name: 'The Open Loop',
        by: 'Chay Carter, Carter Sciences',
        about: 'How neurotechnology gets built, tested, funded and scaled, in conversations with the people and companies doing it.',
        fr: "Comment la neurotechnologie est conçue, testée, financée et mise à l'échelle, en conversation avec les personnes et les entreprises qui la font.",
        href: 'https://podcasts.apple.com/us/podcast/the-open-loop/id1896593801',
    },
    {
        name: 'Neural Implant Podcast',
        by: 'Ladan Jiracek',
        about: 'Long-running interviews with the people behind brain-machine interfaces and neural implants, with more than 250 episodes.',
        fr: "Une longue série d'entrevues avec les personnes derrière les interfaces cerveau-machine et les implants neuronaux, qui compte plus de 250 épisodes.",
        href: 'https://podcasts.apple.com/us/podcast/neural-implant-podcast-the-people-behind-brain/id1225709429',
    },
];
