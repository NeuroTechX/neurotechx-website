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
    {
        name: "Neurotech Leuven",
        university: "KU Leuven",
        location: "Leuven, Belgium",
        website: "https://www.ntxl.org/",
        github: "https://github.com/NeuroTech-Leuven",
        instagram: "https://www.instagram.com/neurotechleuven/",
        email: "hq@ntxl.org",
        description: "Community of students, researchers and professionals organising events and student projects that combine neuroscience with engineering, medical technology and computer science. Projects include a brain-computer interface, vibrotactile stimulation for Parkinson's and ultrasound neuromodulation."
    },
    {
        name: "Neurotech@Davis",
        university: "University of California, Davis",
        location: "Davis, CA",
        website: "https://neurotechdavis.com/",
        github: "https://github.com/Neurotech-Davis",
        instagram: "https://www.instagram.com/neurotechdavis/",
        email: "davisneurotech@gmail.com",
        description: "Student group focused on brain-computer interfaces and neurotechnology, with projects, research, education, consulting and publications divisions."
    },
    {
        name: "Triton NeuroTech",
        university: "University of California, San Diego",
        location: "La Jolla, CA",
        website: "https://tritonneurotech.com/",
        github: "https://github.com/Triton-Neurotech",
        instagram: "https://www.instagram.com/tritonneurotech/",
        email: "hello@tritonneurotech.com",
        description: "Student club building brain-computer interfaces, decoding EEG and EMG, and doing neurotech research. Open to all majors, with project teams, Saturday workdays and fall bootcamps."
    },
    {
        name: "MIND",
        university: "University of Calgary",
        location: "Calgary, AB",
        website: "https://minduofc.ca/",
        github: "https://github.com/minduofc",
        instagram: "https://www.instagram.com/mind.uofc/",
        email: "uofc.mind@gmail.com",
        description: "Mechatronics Integration of Neural Dynamics, a club founded in 2024 that focuses on brain-computer interfaces and assistive technologies for people with neuromuscular disabilities. Projects include a brain-controlled car, a custom EEG/EMG board and an exoskeleton arm."
    },
    {
        name: "Neurotech UCB",
        university: "Universidad Católica Boliviana \"San Pablo\"",
        location: "La Paz, Bolivia",
        website: "https://ntxucb.github.io/",
        github: "https://github.com/ntxucb",
        instagram: "https://www.instagram.com/neurotechucb/",
        description: "Student neurotechnology initiative working on neuroscience problems with a technological, data-oriented approach and training others. It runs a Brain Awareness Week programme and EEG projects."
    },
    {
        name: "SURGE NeuroTech Club",
        university: "Dalhousie University",
        location: "Halifax, NS",
        website: "https://surge-neurotech-club.github.io/",
        github: "https://github.com/SURGE-NeuroTech-Club",
        email: "NeuroTechClub@dal.ca",
        description: "Community of neuro-enthusiasts exploring and innovating in neurotechnology, with free drop-in meetings, tutorials and a neuro-hackathon. Open to any level of neuroscience or coding experience."
    },
    {
        name: "WATOLINK",
        university: "University of Waterloo",
        location: "Waterloo, ON",
        website: "https://www.watolink.ca/",
        github: "https://github.com/WATOLINK",
        instagram: "https://www.instagram.com/watolink_uw/",
        email: "business.watolink@gmail.com",
        description: "Student design team building EEG-based brain-computer interface applications, with BCI Wheelchair and BCI Gaming sub-teams. Winner of the 2022 NeuroTechX Student Clubs Competition."
    },
    {
        name: "Synaptech",
        university: "University of Washington",
        location: "Seattle, WA",
        website: "https://synaptechuw.org/",
        github: "https://github.com/synaptech-uw",
        instagram: "https://www.instagram.com/uwsynaptech/",
        email: "synaptechuw@gmail.com",
        description: "UW's neuroengineering student organization, open to all majors. Weekly meetings with hands-on mini projects and guest speakers, student project groups and EEG/EMG hardware lending."
    },
    {
        name: "neuroTUM",
        university: "Technical University of Munich",
        location: "Munich, Germany",
        website: "https://neurotum.com/",
        github: "https://github.com/neuroTUM",
        instagram: "https://www.instagram.com/neuro.tum/",
        email: "team@neurotum.com",
        description: "Student club at the intersection of neuroscience, electrical engineering and robotics. Projects include brain-controlled robotic arms for the Cybathlon, games controlled by neural signals and EEG devices."
    },
    {
        name: "UBC MINT",
        university: "University of British Columbia",
        location: "Vancouver, BC",
        website: "https://ubcmint.github.io/",
        github: "https://github.com/UBCMint",
        instagram: "https://www.instagram.com/ubcmint",
        email: "mintbestubc@gmail.com",
        description: "Multifaceted Innovation in NeuroTechnology, an undergraduate neurotech design team within the UBC Biomedical Engineering Student Team. Current projects include open-source tools for managing brain-signal data and a neurorobot."
    },
    {
        name: "Brainstorm BGU",
        university: "Ben-Gurion University of the Negev",
        location: "Be'er Sheva, Israel",
        website: "https://www.brainstormil.com/bgu",
        instagram: "https://www.instagram.com/brainstormbgu/",
        description: "The first Brainstorm chapter in Israel, started in 2018 by students in the Cognitive and Brain Science Department. It runs the annual BrainGurion hackathon."
    },
    {
        name: "Neurotech @ Vanderbilt",
        university: "Vanderbilt University",
        location: "Nashville, TN",
        website: "https://anchorlink.vanderbilt.edu/organization/vandyneurotech",
        instagram: "https://www.instagram.com/vandyneurotech/",
        description: "Gives students hands-on experience in neurotechnology and neuroengineering. Members are designing and building an EEG-controlled assistive feeding arm, and the club hosts guest lectures from academia and industry."
    },
    {
        name: "NeurAlbertaTech",
        university: "University of Alberta",
        location: "Edmonton, AB",
        website: "https://www.nat.ltd/",
        github: "https://github.com/neuralbertatech",
        instagram: "https://www.instagram.com/nat.ualberta/",
        email: "team@neuralberta.tech",
        description: "University of Alberta student chapter of the Network for Applied Technology (NAT). It supports neurotech project teams, workshops and networking, and NAT runs the annual natHacks hackathon."
    },
    {
        name: "NeuroTech@UMD",
        university: "University of Maryland",
        location: "College Park, MD",
        website: "https://terplink.umd.edu/organization/neurotech",
        github: "https://github.com/NeuroTech-UMD",
        description: "Student organization focused on neurotechnologies such as brain-computer interfaces, with weekly workshops and general body meetings."
    },
    {
        name: "Wavesense",
        university: "Tecnológico de Monterrey, Campus Guadalajara",
        location: "Zapopan, Mexico",
        instagram: "https://www.instagram.com/wavesense_gdl/",
        description: "Student group focused on neurotechnology, using brain signals through brain-computer interfaces for project development. It has hosted the BR41N.IO hackathon on campus."
    },
];
