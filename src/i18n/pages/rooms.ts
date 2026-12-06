import { bilingual } from '../text';

export default bilingual(
  {
    title: 'Salons vidéo',
    description:
      'Des salons vidéo permanents pour la communauté NeuroTechX : un hall toujours ouvert, des salons par région et des salons de travail. Aucune installation requise.',
    eyebrow: 'Communauté',
    heading: 'Salons vidéo',
    subtitle:
      "Des salons permanents où la communauté se retrouve en ligne. Choisissez un salon et entrez : il s'ouvre dans votre navigateur, sans rien installer.",
    enter: 'Entrer',
    opensNewTab: "s'ouvre dans un nouvel onglet",
    yourTime: 'Chez vous :',
    timeToCome: 'Horaire à venir',
    rooms: {
      lobby: {
        name: 'Hall',
        text: 'Toujours ouvert. Passez dire bonjour, poser une question ou trouver quelqu’un avec qui travailler.',
      },
      europe: {
        name: 'Europe',
        text: 'Le salon des Hacknights de Paris et des sections européennes.',
        when: 'Hacknights de Paris : les mercredis à 9 h 30, heure du Pacifique',
      },
      asiaPacific: {
        name: 'Asie-Pacifique',
        text: "Un salon pour les sections et les membres d'Asie et du Pacifique, à une heure qui leur convient.",
      },
      americas: {
        name: 'Amériques',
        text: 'Un salon pour les sections et les membres des Amériques.',
      },
      workbench1: {
        name: 'Atelier 1',
        text: 'Un salon de travail pour une équipe de projet, une table de hacknight ou une rencontre de section.',
      },
      workbench2: {
        name: 'Atelier 2',
        text: 'Un deuxième salon de travail, quand le premier est occupé.',
      },
    },
    howTitle: 'Comment ça marche',
    how: [
      {
        title: 'Aucune réservation',
        text: "Les salons sont permanents. Entrez quand vous voulez; si personne n'y est, invitez des gens sur Slack.",
      },
      {
        title: 'Une connexion pour ouvrir un salon',
        text: 'Les salons utilisent le serveur public de Jitsi (meet.jit.si). Jitsi demande à la première personne qui ouvre un salon de se connecter avec un compte Google, GitHub ou Facebook. Les suivantes entrent sans compte.',
      },
      {
        title: 'Des salons publics',
        text: 'Toute personne qui a le lien peut entrer. Ne partagez rien de confidentiel, et sachez que notre code de conduite s’applique.',
      },
    ],
    conduct: 'Code de conduite',
    credit: 'Une idée empruntée à',
    creditAfter: ', qui tient des salons permanents pour la communauté des neurosciences ouvertes.',
  },
  {
    title: 'Video rooms',
    description:
      'Standing video rooms for the NeuroTechX community: an always-open lobby, regional rooms and working rooms. Nothing to install.',
    eyebrow: 'Community',
    heading: 'Video rooms',
    subtitle:
      'Standing rooms where the community meets online. Pick a room and walk in: it opens in your browser, with nothing to install.',
    enter: 'Enter',
    opensNewTab: 'opens in a new tab',
    yourTime: 'Your time:',
    timeToCome: 'Time to be announced',
    rooms: {
      lobby: {
        name: 'Lobby',
        text: 'Always open. Drop in to say hello, ask a question or find someone to work with.',
      },
      europe: {
        name: 'Europe',
        text: 'The room for the Paris Hacknights and the European chapters.',
        when: 'Paris Hacknights: Wednesdays at 9:30 AM Pacific',
      },
      asiaPacific: {
        name: 'Asia-Pacific',
        text: 'A room for chapters and members in Asia and the Pacific, at an hour that suits them.',
      },
      americas: {
        name: 'Americas',
        text: 'A room for chapters and members in the Americas.',
      },
      workbench1: {
        name: 'Workbench 1',
        text: 'A working room for a project team, a hacknight table or a chapter meeting.',
      },
      workbench2: {
        name: 'Workbench 2',
        text: 'A second working room, for when the first one is busy.',
      },
    },
    howTitle: 'How it works',
    how: [
      {
        title: 'No booking',
        text: 'The rooms are permanent. Walk in whenever you like; if nobody is there, invite people on Slack.',
      },
      {
        title: 'One sign-in to open a room',
        text: 'The rooms run on the public Jitsi server (meet.jit.si). Jitsi asks the first person who opens a room to sign in with a Google, GitHub or Facebook account. Everyone after that joins without an account.',
      },
      {
        title: 'Public rooms',
        text: 'Anyone with the link can walk in. Do not share anything confidential, and note that our code of conduct applies.',
      },
    ],
    conduct: 'Code of conduct',
    credit: 'An idea borrowed from',
    creditAfter: ', which keeps standing rooms for the open neuroscience community.',
  },
);
