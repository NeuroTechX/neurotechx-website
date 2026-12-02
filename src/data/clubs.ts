export interface StudentClub {
    name: string;
    university: string;
    location: string;
    logo: string; // Path to image in /public/clubs/ or external URL
    website?: string;
    github?: string;
    email?: string;
    description: string;
}

export const studentClubs: StudentClub[] = [
    {
        name: "NeuroTech Berkeley",
        university: "University of California, Berkeley",
        location: "Berkeley, CA",
        logo: "/images/clubs/berkeley.png", // Placeholder
        website: "https://neurotech.berkeley.edu",
        github: "https://github.com/NeuroTech-Berkeley",
        description: "Focusing on BCI projects, education, and the annual California Neurotechnology Conference."
    },
    {
        name: "NeuroTechSC",
        university: "University of California, Santa Cruz",
        location: "Santa Cruz, CA",
        logo: "/images/clubs/ucsc.png",
        website: "https://neurotech.ucsc.edu/",
        description: "Exploring the intersection of neuroscience and technology through hardware and software projects."
    },
    // Add your club here via PR!
    {
        name: "MINT (Michigan NeuroTech)",
        university: "University of Michigan",
        location: "Ann Arbor, MI",
        logo: "/images/clubs/michigan.png",
        website: "https://mint.engin.umich.edu/",
        description: "Michigan's premier neurotechnology student design team."
    },
    {
        name: "Polycortex",
        university: "Polytechnique Montréal",
        location: "Montréal, QC",
        logo: "/images/clubs/polycortex.png",
        description: "Student committee dedicated to neurotechnology and biomedical engineering."
    },
    {
        name: "Synapse",
        university: "McGill University",
        location: "Montréal, QC",
        logo: "/images/clubs/synapse.png",
        description: "McGill's undergraduate neurotechnology group."
    },
    {
        name: "UoM NeuroTech Society",
        university: "University of Manchester",
        location: "Manchester, UK",
        logo: "/images/clubs/manchester.png",
        website: "https://linktr.ee/neurotechnologysociety",
        description: "Student society running talks on EEG, neuroimaging and neuromorphic computing, plus a Python for Everyone series. Recorded sessions are on its YouTube channel."
    },
    {
        name: "UChicago Neurotech",
        university: "University of Chicago",
        location: "Chicago, IL",
        logo: "https://uchicago-neurotech.github.io/images/branding/logo.svg",
        website: "https://uchicago-neurotech.github.io/",
        github: "https://github.com/uchicago-neurotech",
        email: "iroblesrazzaq@uchicago.edu",
        description: "Students build brain-computer interfaces, record and decode EEG signals, and take part in neuroscience research on campus."
    }
];
