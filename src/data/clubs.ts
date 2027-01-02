export interface StudentClub {
    name: string;
    university: string;
    location: string;
    logo?: string; // Path to a logo in public/images/clubs
    website?: string;
    github?: string;
    instagram?: string;
    email?: string;
    description: string;
}

export const studentClubs: StudentClub[] = [
    {
        name: "NeuroTech Berkeley",
        university: "University of California, Berkeley",
        location: "Berkeley, CA",
        website: "https://neurotech.studentorg.berkeley.edu/",
        github: "https://github.com/NeuroTech-Berkeley",
        description: "Focusing on BCI projects, education, and the annual California Neurotechnology Conference."
    },
    {
        name: "NeuroTechSC",
        university: "University of California, Santa Cruz",
        location: "Santa Cruz, CA",
        website: "https://neurotech.ucsc.edu/",
        description: "Exploring the intersection of neuroscience and technology through hardware and software projects."
    },
    // Add your club here via PR!
    {
        name: "MINT (Michigan NeuroTech)",
        university: "University of Michigan",
        location: "Ann Arbor, MI",
        website: "https://mint.engin.umich.edu/",
        description: "Michigan's premier neurotechnology student design team."
    },
    {
        name: "Polycortex",
        university: "Polytechnique Montréal",
        location: "Montréal, QC",
        description: "Student committee dedicated to neurotechnology and biomedical engineering."
    },
    {
        name: "McGill NeuroTech",
        university: "McGill University",
        location: "Montréal, QC",
        website: "https://mcgillneurotech.wixsite.com/mcgill-neurotech",
        github: "https://github.com/NTX-McGill",
        email: "mcgillneurotech@gmail.com",
        description: "Undergraduate-led group building brain-computer interface projects, with monthly BCI Nights and a year-long team project."
    },
    {
        name: "SynapsÉTS",
        university: "École de technologie supérieure",
        location: "Montréal, QC",
        website: "https://synapsets.etsmtl.ca/",
        email: "synapsets@ens.etsmtl.ca",
        description: "Scientific student club specializing in brain-computer interfaces, with projects that include an exoskeleton."
    },
    {
        name: "UoM NeuroTech Society",
        university: "University of Manchester",
        location: "Manchester, UK",
        website: "https://linktr.ee/neurotechnologysociety",
        github: "https://github.com/UoM-Neurotechnology-Society",
        description: "Student society running talks on EEG, neuroimaging and neuromorphic computing, plus a Python for Everyone series. Recorded sessions are on its YouTube channel."
    },
    {
        name: "UChicago Neurotech",
        university: "University of Chicago",
        location: "Chicago, IL",
        logo: "/images/clubs/uchicago.png",
        website: "https://uchicago-neurotech.github.io/",
        github: "https://github.com/uchicago-neurotech",
        email: "iroblesrazzaq@uchicago.edu",
        description: "Students build brain-computer interfaces, record and decode EEG signals, and take part in neuroscience research on campus."
    },
    {
        name: "Longhorn Neurotech",
        university: "The University of Texas at Austin",
        location: "Austin, TX",
        website: "https://lhneurotech.net/",
        description: "Members explore neural engineering through brain-computer interface projects, guest talks, and the NeuroTechX student competition."
    },
    {
        name: "Imperial College Neurotech Society",
        university: "Imperial College London",
        location: "London, UK",
        website: "https://iclneurotech.co.uk/",
        email: "Neurotechnologysoc@imperial.ac.uk",
        description: "Students build neurotechnology projects and organize the London Neurotechnology Hackathon and symposia."
    },
    {
        name: "UCL Neuroscience Society – Neurotech Division",
        university: "University College London",
        location: "London, UK",
        website: "https://www.uclneurosoc.com/committee-202526",
        description: "The society’s Neurotech Division brings together student officers working on neurotechnology, outreach, and communications."
    },
    {
        name: "Oxford Neurotech",
        university: "University of Oxford",
        location: "Oxford, UK",
        website: "https://oxneurotech.com/",
        github: "https://github.com/OxNeurotech",
        email: "oxneurotech@gmail.com",
        description: "Students use EEG signals in projects on music and cognitive load, and host talks on neurotechnology."
    },
    {
        name: "Neurotech X Columbia",
        university: "Columbia University",
        location: "New York, NY",
        website: "https://neurotech-x-columbia.github.io/",
        description: "Members research brain-computer interfaces and NeuroAI and host talks with researchers from academia and industry."
    },
    {
        name: "Neurotech@Penn",
        university: "University of Pennsylvania",
        location: "Philadelphia, PA",
        website: "https://pennclubs.com/club/neurotechpenn-nap/",
        description: "Undergraduate and graduate students use brain-computer interface hardware in team projects and hackathons."
    },
    {
        name: "Johns Hopkins Undergraduate Brain Computer Interface Society",
        university: "Johns Hopkins University",
        location: "Baltimore, MD",
        website: "https://jhu.campusgroups.com/jhubcis/home/",
        description: "Undergraduates collaborate on neuroengineering projects and meet to discuss brain-computer interface research."
    },
    {
        name: "CruX UCLA",
        university: "University of California, Los Angeles",
        location: "Los Angeles, CA",
        website: "https://www.cruxucla.com/",
        description: "Members learn through technical workshops, mentorship, and intercollegiate brain-computer interface competitions."
    },
    {
        name: "Neurotech at USC",
        university: "University of Southern California",
        location: "Los Angeles, CA",
        website: "https://engage.usc.edu/Neurotechusc/club_signup",
        description: "Students work on year-long research projects and run workshops on fMRI and EEG data analysis."
    },
    {
        name: "Merlin Neurotech",
        university: "Queen’s University",
        location: "Kingston, ON",
        website: "https://linktr.ee/merlin_neurotech",
        description: "Students explore neurotechnology through team projects and brain-computer interface hackathons."
    },
    {
        name: "NeuroTech UW",
        university: "University of Wisconsin-Madison",
        location: "Madison, WI",
        website: "https://neurotechuw.com",
        email: "neurotechuw@outlook.com",
        description: "Students from every major build brain-computer interfaces and decode neural data through hands-on projects, workshops, and talks with researchers. No experience needed."
    },
    {
        name: "NeuroTech@UIUC",
        university: "University of Illinois Urbana-Champaign",
        location: "Urbana-Champaign, IL",
        website: "https://uiucneurotech.web.illinois.edu/team/",
        email: "uiucneurotech@gmail.com",
        description: "Student teams work on virtual reality neurofeedback, publish a neurotechnology magazine, and run educational outreach."
    },
    {
        name: "NeurotechUofT",
        university: "University of Toronto",
        location: "Toronto, ON",
        website: "https://neurotechuoft.ca/",
        description: "This student design team develops neurotechnology for post-stroke rehabilitation and Parkinson’s tremor research."
    },
    {
        name: "Synapse @ Georgia Tech",
        university: "Georgia Institute of Technology",
        location: "Atlanta, GA",
        website: "https://synapseatgt.org/",
        email: "gatechsynapse@gmail.com",
        description: "Georgia Tech's neurotechnology club: student teams building EEG and brain-computer interface projects, a journal club and hands-on workshops. No experience needed."
    },
    {
        name: "Neurotech@Rice",
        university: "Rice University",
        location: "Houston, TX",
        website: "https://linktr.ee/neurotechrice",
        email: "neurotech.rice@gmail.com",
        description: "Student club helping Rice students learn about careers in neurotechnology and research in neuroengineering. It has run an industry panel and entered the NeuroTechX Student Club Competition."
    },
    {
        name: "CLANK",
        university: "Arizona State University",
        location: "Tempe, AZ",
        website: "https://sundevilcentral.eoss.asu.edu/clank/home/",
        instagram: "https://www.instagram.com/clank_at_asu/",
        email: "clank.asu@gmail.com",
        description: "Undergraduate neural engineering club started in fall 2026. Members learn the essential tools of neurotechnology and plan monthly guest talks by researchers."
    },
    {
        name: "NexoScience",
        university: "Gebze Technical University",
        location: "Gebze, Türkiye",
        website: "https://www.nexoscience.org/",
        instagram: "https://www.instagram.com/nexo_science/",
        description: "Student science community within the university's Molecular Biology and Genetics Club. It publishes the student magazines GENESIS and VALENCE and is starting NeuroTechX activities on campus."
    },
    {
        name: "Neurotech at NC State",
        university: "North Carolina State University",
        location: "Raleigh, NC",
        website: "https://ncsuneurotech.org/",
        instagram: "https://www.instagram.com/neurotech.ncsu/",
        email: "neurotech-org@ncsu.edu",
        description: "Student club dedicated to educating students about neurotechnology, building hands-on projects and serving its campus and community. Projects include a Pong neurotechnology demo and low-cost Arduino communication switches for children at Hilltop Home, and the club hosted a BR41N.IO hackathon in April 2026."
    },
    {
        name: "CompNeuroSociety",
        university: "Florida State University",
        location: "Tallahassee, FL",
        website: "https://compneurosociety.com/",
        instagram: "https://www.instagram.com/compneurosocietyfsu/",
        description: "FSU's computational neuroscience student organization. It runs free workshops, journal clubs and semester-long research projects for undergraduate and graduate students in every major, with no experience needed."
    },
    {
        name: "Purdue IEEE Systems, Man, and Cybernetics (SMC)",
        university: "Purdue University",
        location: "West Lafayette, IN",
        website: "https://www.purdueieee.org/committee/smc",
        instagram: "https://www.instagram.com/purdue.ieee.smc",
        email: "smc@purdueieee.org",
        description: "Purdue IEEE committee, formerly the Neurotech Committee, developing EEG-based brain-computer interfaces for nervous system injury recovery. Members are building a 128-electrode EEG and using machine learning to turn neural signals into speech."
    },
];
