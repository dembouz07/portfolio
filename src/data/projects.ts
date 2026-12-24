import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 11,
    title: 'PHOENIX — Logiciels, Cloud & DevOps',
    description:
      'Site professionnel de PHOENIX, qui accompagne les entreprises de Dakar et du Sénégal en développement logiciel sur mesure, Cloud et DevOps. Il présente les services, les solutions, les réalisations, l’équipe et un blog, avec un parcours direct vers la demande de devis.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Responsive design'],
    imageUrl: '/assets/phoenix.webp',
    imageWidth: 1440,
    imageHeight: 758,
    link: 'https://www.phoenix.sn/',
  },
  {
    id: 10,
    title: 'LimTay — Caisse web & gestion de boutique',
    description:
      'Caisse web pour les commerçants du Sénégal : ventes en F CFA, stock, crédits clients et commandes en ligne. La caisse continue de fonctionner hors connexion une fois le catalogue chargé.',
    tags: ['Application web', 'Point de vente', 'Mode hors ligne', 'Cloudflare'],
    imageUrl: '/assets/limtay.webp',
    imageWidth: 1440,
    imageHeight: 810,
    link: 'https://limtay.ousseynoufayeisidk.workers.dev/',
    status: 'En phase de test',
  },
  {
    id: 9,
    title: 'Check Performance — QCM & soft skills',
    description:
      'Plateforme d’évaluation et de développement des compétences pensée pour trois publics : un espace d’apprentissage gratuit pour les élèves, des outils de création et de suivi de QCM pour les formateurs, et un parcours soft skills dédié aux entreprises.',
    tags: ['React', 'Vite', 'QCM', 'Responsive design'],
    imageUrl: '/assets/check-performance-qcm.webp',
    imageWidth: 1440,
    imageHeight: 900,
    link: 'https://qcm-nine.vercel.app/',
  },
  {
    id: 8,
    title: 'Clean & Net — Application mobile',
    description:
      'Application iOS/iPad de nettoyage à la demande. Côté client : besoin, devis instantané, signature électronique, suivi des interventions et factures. Côté intervenant : missions géolocalisées, pointage, photos avant/après et contrôle qualité assisté par IA.',
    tags: ['Mobile', 'iOS', 'App Store'],
    imageUrl: '/assets/clean-net-app-mobile.webp',
    imageWidth: 1440,
    imageHeight: 758,
    link: 'https://apps.apple.com/sn/app/clean-et-net/id6778542126?l=fr-FR',
  },
  {
    id: 7,
    title: 'Clean & Net — Site professionnel',
    description:
      'Site vitrine pour une entreprise de nettoyage en Île-de-France. Il présente les services, les secteurs d’intervention, une méthode claire en trois étapes et un parcours simple de demande de devis ou de rappel.',
    tags: ['WordPress', 'PHP', 'CSS', 'JavaScript'],
    imageUrl: '/assets/clean-net-site.webp',
    imageWidth: 1440,
    imageHeight: 758,
    link: 'https://www.cleanetnet.fr/',
  },
  {
    id: 6,
    title: 'ACADERYM — Formation professionnelle',
    description:
      'Plateforme web premium pour un organisme de formation. Catalogue, formats pédagogiques, méthode en cinq étapes et demande de devis ont été organisés pour rendre l’offre claire et faciliter la conversion.',
    tags: ['WordPress', 'PHP', 'CSS', 'RGPD'],
    imageUrl: '/assets/acaderym-formation.webp',
    imageWidth: 1440,
    imageHeight: 756,
    link: 'https://acaderym.com/',
  },
  {
    id: 1,
    title: 'Plateforme collaborative SoftWeb',
    description:
      'Application de gestion de projet de bout en bout avec organisation flexible, communication centralisée et traçabilité complète des actions.',
    tags: ['Laravel', 'Tailwind CSS', 'React', 'PostgreSQL'],
    imageUrl: 'https://image.noelshack.com/fichiers/2026/01/5/1767385696-softweb.png',
    link: 'https://www.softweb.fun',
  },
  {
    id: 2,
    title: 'Librairie en ligne',
    description:
      'Plateforme complète dédiée aux lecteurs et aux professionnels du livre, avec un parcours de découverte et de gestion du catalogue.',
    tags: ['Laravel', 'Tailwind CSS', 'PostgreSQL', 'JavaScript'],
    imageUrl: 'https://image.noelshack.com/fichiers/2025/17/7/1745780195-laravel.png',
    link: '#',
  },
  {
    id: 3,
    title: 'Gestion des présences',
    description:
      'Logiciel destiné aux établissements pour le pointage des professeurs, le suivi des absences et la gestion des cours.',
    tags: ['Java', 'CSS', 'JPA', 'Maven'],
    imageUrl: 'https://image.noelshack.com/fichiers/2025/17/7/1745780500-java.png',
    link: '#',
  },
  {
    id: 4,
    title: 'Observabilité avec Elasticsearch & Kibana',
    description:
      'Intégration d’Elasticsearch pour indexer, filtrer et analyser de grands volumes de données, avec une visualisation lisible des logs dans Kibana pour renforcer la traçabilité.',
    tags: ['Laravel', 'Elasticsearch', 'PostgreSQL', 'Kibana'],
    imageUrl: 'https://image.noelshack.com/fichiers/2025/18/2/1745950528-devops11.png',
    link: '#',
  },
  {
    id: 5,
    title: 'Gestion de prêts informatiques',
    description:
      'Application desktop qui centralise les emprunts de matériel, les demandes de prêt et de retour, ainsi que les alertes en cas de retard.',
    tags: ['WinDev', 'HFSQL'],
    imageUrl: 'https://image.noelshack.com/fichiers/2025/17/7/1745781899-windev.jpg',
    link: '#',
  },
];
