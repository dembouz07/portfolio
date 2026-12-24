import type { Competition } from '../types';

export const competitions: Competition[] = [
  {
    id: 4,
    title: 'AWS Certified Cloud Practitioner',
    organizer: 'Amazon Web Services',
    rank: 'Foundational',
    category: 'certification',
    description:
      'Certification officielle AWS de niveau Foundational, qui valide les connaissances essentielles du Cloud AWS : concepts du cloud, sécurité et conformité, services principaux, facturation et tarification.',
    technologies: ['AWS', 'Cloud', 'Sécurité', 'Facturation'],
    imageUrl: '/assets/aws-cloud-practitioner.webp',
    imageWidth: 997,
    imageHeight: 1270,
  },
  {
    id: 1,
    title: 'Mémoire de fin de cycle',
    organizer: 'Institut Supérieur d’Informatique',
    date: 'Décembre 2025',
    rank: 'Très Bien',
    category: 'soutenance',
    description: 'Développement et présentation d’une plateforme collaborative de gestion de projet.',
    technologies: ['Laravel', 'React', 'Tailwind', 'Elasticsearch'],
    achievements: [
      'Développement d’une plateforme complète de gestion de projet collaboratif.',
      'Respect des délais et des exigences fonctionnelles du cahier des charges.',
    ],
    imageUrl: 'https://image.noelshack.com/fichiers/2026/05/4/1769717060-sou.jpg',
    certificateUrl: '#',
  },
  {
    id: 2,
    title: 'Hackathon TechInnov IPP',
    organizer: 'Institut Polytechnique Panafricain',
    date: 'Juillet 2025',
    rank: '3e place',
    category: 'hackathon',
    description: 'Conception d’une solution innovante pour simplifier l’approvisionnement dans le secteur du BTP.',
    technologies: ['Angular', 'Laravel', 'Tailwind'],
    achievements: [
      'Prix du meilleur projet technique.',
      'Récompense de l’innovation sociale.',
    ],
    imageUrl: 'https://image.noelshack.com/fichiers/2026/05/4/1769710520-ipp.jpg',
    certificateUrl: '#',
  },
  {
    id: 3,
    title: 'ODC Champions Competition',
    organizer: 'Orange Digital Center MEA',
    date: 'Novembre 2025',
    rank: 'Participant',
    category: 'competition',
    description:
      'Participation à une compétition internationale de programmation réunissant de jeunes talents d’Afrique et du Moyen-Orient autour de défis techniques et collaboratifs.',
    technologies: ['Algorithmique', 'Python', 'Java', 'C++'],
    achievements: [
      'Sélection en équipe pour représenter l’Institut Supérieur d’Informatique.',
      'Résolution de défis de programmation dans un temps limité.',
    ],
    imageUrl: 'https://image.noelshack.com/fichiers/2026/05/4/1769719165-odc.png',
    certificateUrl: '#',
  },
];
