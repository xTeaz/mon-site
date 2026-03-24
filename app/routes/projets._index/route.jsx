import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { featuredProjects } from '~/data/projects';
import { baseMeta } from '~/utils/meta';
import styles from '../projets/projets.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Projets',
    description:
      "Trois entrees de lecture pour parcourir la matiere, l'usage et la mise en scene du travail de Johann Boillot.",
  });
};

export default function ProjetsIndexRoute() {
  return (
    <div className={styles.page}>
      <Section className={styles.hero} as="section">
        <Text className={styles.eyebrow} as="p" size="s">
          Projets
        </Text>
        <Heading className={styles.title} level={2} as="h1">
          Trois axes, trois pages detail, plus de place pour lire ensuite
        </Heading>
        <Text className={styles.intro} size="l" as="p">
          Une entree legere ici, puis une page dediee pour chaque axe quand un projet
          retient vraiment l&apos;attention.
        </Text>
      </Section>

      <Section className={styles.gridSection} as="section" aria-labelledby="projets-grid-title">
        <Heading className={styles.hiddenTitle} level={3} as="h2" id="projets-grid-title">
          Selection des projets
        </Heading>
        <div className={styles.cardGrid}>
          {featuredProjects.map(project => (
            <Link key={project.slug} className={styles.card} href={project.path}>
              <img
                className={styles.cardImage}
                src={project.image}
                alt={project.alt}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.cardBody}>
                <Text className={styles.cardLabel} as="p" size="s">
                  {project.axis}
                </Text>
                <Heading className={styles.cardTitle} level={4} as="h2">
                  {project.title}
                </Heading>
                <Text className={styles.cardSummary} size="m" as="p">
                  {project.hubSummary}
                </Text>
                <Text className={styles.cardCta} size="s" as="p">
                  Voir le detail
                </Text>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className={styles.closing} as="section">
        <Text className={styles.eyebrow} as="p" size="s">
          Suite
        </Text>
        <Heading className={styles.closingTitle} level={4} as="h2">
          Besoin d&apos;une vue plus libre du processus ?
        </Heading>
        <div className={styles.actions}>
          <Button href="/instantanes" iconEnd="arrow-right">
            Voir les instantanes
          </Button>
          <Link secondary href="/contact">
            Contacter Johann
          </Link>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
