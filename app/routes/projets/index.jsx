import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import img1 from '~/assets/img1.png';
import img3 from '~/assets/img3.jpg';
import img4 from '~/assets/img4.jpg';
import styles from './projets.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Projets',
    description:
      "Selection de travaux autour des matieres, des usages, des prototypes et de la mise en scene d'objet.",
  });
};

const sections = [
  {
    id: 'matieres',
    title: 'Matieres et assemblages',
    image: img1,
    alt: 'References et recherches materielles.',
    intro:
      "Une premiere couche de travail consiste a comprendre la matiere: ce qu'elle absorbe, ce qu'elle renvoie, ce qu'elle autorise en terme de structure, de texture et de jonction.",
    body:
      "Je m'interesse aux details de fabrication, aux tensions entre souple et rigide, ainsi qu'a la maniere dont un assemblage peut deja raconter l'objet avant meme son usage complet.",
  },
  {
    id: 'usages',
    title: 'Gestes, posture et usage',
    image: img3,
    alt: 'Prototype de volume ou de posture.',
    intro:
      "Le prototype permet de verifier un rapport concret: prendre, porter, ranger, se poser, s'appuyer, contourner. Ce sont ces gestes qui donnent une justesse a la forme.",
    body:
      "Je travaille souvent par ajustements successifs, en acceptant que la maquette soit un outil de lecture autant qu'un outil de correction. Le confort, la presence et l'equilibre sont testes tres tot.",
  },
  {
    id: 'mise-en-scene',
    title: 'Mise en scene et restitution',
    image: img4,
    alt: "Presentation graphique d'un ensemble d'objets.",
    intro:
      "Un projet ne s'arrete pas a sa fabrication. Il faut aussi le montrer, lui donner une distance de lecture, un contexte et une place dans l'espace ou sur la page.",
    body:
      "Cette attention a la scenarisation me permet de construire des presentations plus calmes, plus lisibles et plus sensibles. L'image, le cadrage et la sequence participent pleinement au projet.",
  },
];

export default function Projets() {
  return (
    <div className={styles.page}>
      <Section className={styles.hero} as="section">
        <div className={styles.header}>
          <Text className={styles.eyebrow} as="p" size="s">
            Projets
          </Text>
          <Heading className={styles.title} level={2} as="h1">
            Une selection de travaux organisee par axes de pratique
          </Heading>
          <Text className={styles.intro} size="l" as="p">
            Cette page ne cherche pas l&apos;exhaustivite. Elle rassemble trois entrees
            qui reviennent regulierement dans mon travail: la matiere, l&apos;usage et la
            mise en scene.
          </Text>
        </div>
        <nav className={styles.summaryGrid} aria-label="Navigation des sections projets">
          {sections.map(section => (
            <a key={section.id} href={`#${section.id}`} className={styles.summaryCard}>
              <Text className={styles.summaryLabel} as="p" size="s">
                Axe
              </Text>
              <Heading className={styles.summaryTitle} level={5} as="h2">
                {section.title}
              </Heading>
            </a>
          ))}
        </nav>
      </Section>

      <Section className={styles.content} as="section">
        {sections.map(section => (
          <article key={section.id} id={section.id} className={styles.project}>
            <div className={styles.projectImageWrap}>
              <img className={styles.projectImage} src={section.image} alt={section.alt} />
            </div>
            <div className={styles.projectText}>
              <Text className={styles.eyebrow} as="p" size="s">
                Selection
              </Text>
              <Heading className={styles.projectTitle} level={3} as="h2">
                {section.title}
              </Heading>
              <Text className={styles.projectParagraph} size="l" as="p">
                {section.intro}
              </Text>
              <Text className={styles.projectParagraph} size="l" as="p">
                {section.body}
              </Text>
            </div>
          </article>
        ))}
      </Section>

      <Section className={styles.closing} as="section">
        <div className={styles.closingPanel}>
          <Heading className={styles.closingTitle} level={4} as="h2">
            Pour une lecture plus libre du processus
          </Heading>
          <Text className={styles.closingText} size="l" as="p">
            La page Instantanes complete cette selection par des images de recherche, de
            croquis et de documentation.
          </Text>
          <div className={styles.actions}>
            <Button href="/instantanes" iconEnd="arrow-right">
              Voir les instantanes
            </Button>
            <Button secondary href="/contact">
              Prendre contact
            </Button>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
