import { bilingual } from '../text';

export type TopicsText = {
    title: string;
    description: string;
    eyebrow: string;
    subtitle: string;
    primer: string;
    primerLink: string;
    missing: string;
};

export default bilingual<TopicsText>(
{
    title: "Sujets",
    description: "Les pages thématiques de NeuroTechX : pour chaque sujet, l'essentiel, les articles clés, les personnes à suivre, les rencontres, les outils ouverts et le Canada.",
    eyebrow: "Apprendre",
    subtitle: "Une page par sujet : l'essentiel, les articles clés, les personnes à suivre, les rencontres, les outils ouverts et ce qui se fait au Canada.",
    primer: "Vous débutez? Commencez par le Primer, puis revenez ici pour ce qui a changé depuis.",
    primerLink: "Ouvrir la page Apprendre",
    missing: "Un sujet manque? Écrivez à",
},
{
    title: "Topics",
    description: "NeuroTechX topic pages: for each topic, the essentials, key papers, people to follow, meetings, open tools and Canada.",
    eyebrow: "Learn",
    subtitle: "One page per topic: the essentials, the key papers, people to follow, meetings, open tools and what is happening in Canada.",
    primer: "New to the field? Start with the Primer, then come back here for what has changed since.",
    primerLink: "Open the Learn page",
    missing: "A topic missing? Write to",
},
);
