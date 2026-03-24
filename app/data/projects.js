import img1 from '~/assets/img1.png';
import img3 from '~/assets/img3.jpg';
import img4 from '~/assets/img4.jpg';

export const projects = [
  {
    slug: 'matieres',
    path: '/projets/matieres',
    axis: 'Axe 01',
    title: 'Matieres et assemblages',
    summary: 'Textures, jonctions, tensions de surface.',
    hubSummary: "Comprendre ce que la matiere absorbe, retient et raconte avant meme l'usage.",
    description:
      "Une lecture de projet centree sur la matiere, les assemblages et la facon dont la fabrication guide deja la forme.",
    lead:
      "Cette page est concue comme une base claire pour accueillir plus tard des essais de matiere, des croquis de structure et des details d'assemblage.",
    roles: ['Matiere', 'Assemblage', 'Prototype'],
    image: img1,
    alt: 'Planche de recherches materielles et de references visuelles.',
    sections: [
      {
        title: 'Intention',
        text:
          "Explorer ce que la matiere autorise ou refuse, puis laisser ces contraintes devenir des choix de forme.",
        points: [
          'Comparer plusieurs textures et densites',
          'Observer les lignes de jonction et leurs effets',
          'Distinguer ce qui releve du geste ou de la structure',
        ],
      },
      {
        title: 'Processus',
        text:
          "La page pourra accueillir des essais photographies, des coupes, des notes de fabrication et des variantes d'assemblage.",
        points: [
          'Croquis de details',
          'Tests de surface',
          "Photos d'atelier a integrer",
        ],
      },
      {
        title: 'Mise en forme',
        text:
          "Le but n'est pas d'accumuler, mais de montrer comment une logique de matiere devient une presence lisible.",
        points: [
          'Sequence avant / apres prototype',
          'Notes sur les ajustements utiles',
          'Documents techniques a ajouter',
        ],
      },
    ],
  },
  {
    slug: 'usages',
    path: '/projets/usages',
    axis: 'Axe 02',
    title: 'Gestes et usages',
    summary: 'Prise en main, posture, confort, rythme.',
    hubSummary: "Verifier la relation au corps, au geste et au confort avant de figer l'objet.",
    description:
      "Une page detail pour montrer comment les prototypes servent a tester la posture, la prise en main et le rythme d'utilisation.",
    lead:
      "Cette structure est prete a accueillir des photos de maquettes, des observations d'usage et des corrections successives.",
    roles: ['Usage', 'Posture', 'Prototype'],
    image: img3,
    alt: "Prototype de volume ou d'assise en phase d'experimentation.",
    sections: [
      {
        title: 'Intention',
        text:
          "Construire des objets qui se lisent aussi par le corps: tenir, poser, ranger, contourner, approcher.",
        points: [
          'Observer la main et la posture',
          'Identifier les zones de confort',
          'Tester des gestes simples mais decisifs',
        ],
      },
      {
        title: 'Processus',
        text:
          "La page pourra documenter des essais d'echelle, des corrections de volume et des retours d'usage tres concrets.",
        points: [
          'Serie de maquettes a ajouter',
          'Comparaison des prises en main',
          'Annotations sur les corrections utiles',
        ],
      },
      {
        title: 'Mise en situation',
        text:
          "Le detail ne devra pas seulement montrer l'objet, mais aussi la situation dans laquelle il prend sens.",
        points: [
          "Photos de contexte a integrer",
          "Notes sur le confort d'usage",
          'Sequence de test a completer',
        ],
      },
    ],
  },
  {
    slug: 'mise-en-scene',
    path: '/projets/mise-en-scene',
    axis: 'Axe 03',
    title: 'Mise en scene',
    summary: 'Cadrage, distance, restitution, rythme.',
    hubSummary: "Donner a l'objet un contexte lisible pour que sa lecture reste calme, nette et sensible.",
    description:
      "Une page detail pour accueillir les cadrages, les vues d'ensemble, les supports et les choix de restitution du projet.",
    lead:
      "Cette base est prete pour des images de presentation, des sequences editoriales et des documents de diffusion a ajouter par la suite.",
    roles: ['Restitution', 'Image', 'Narration'],
    image: img4,
    alt: "Composition de presentation d'objets dans un cadrage editorial.",
    sections: [
      {
        title: 'Intention',
        text:
          "Penser la restitution comme une partie du projet, pas comme une couche posee a la fin.",
        points: [
          'Regler la distance de lecture',
          'Choisir un rythme de presentation',
          "Faire tenir ensemble objet, image et contexte",
        ],
      },
      {
        title: 'Processus',
        text:
          "La page pourra reunir planches, cadrages, tests de sequence et variantes de presentation selon le support.",
        points: [
          'Planche editoriale a ajouter',
          'Vues detaillees a integrer',
          'Support de diffusion a documenter',
        ],
      },
      {
        title: 'Restitution',
        text:
          "L'objectif est de montrer comment le projet circule entre image, espace et documentation sans perdre sa clarte.",
        points: [
          'Mise en page a enrichir',
          'Notes de scenographie a ajouter',
          'Elements de diffusion a completer',
        ],
      },
    ],
  },
];

export const featuredProjects = projects.map(project => ({
  slug: project.slug,
  path: project.path,
  axis: project.axis,
  title: project.title,
  summary: project.summary,
  hubSummary: project.hubSummary,
  image: project.image,
  alt: project.alt,
}));

export function getProjectBySlug(slug) {
  return projects.find(project => project.slug === slug);
}

export function getSiblingProjects(currentSlug) {
  return projects.filter(project => project.slug !== currentSlug);
}
