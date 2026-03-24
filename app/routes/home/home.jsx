import earthModel from '~/assets/earth.glb';
import img1 from '~/assets/img1.png';
import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { featuredProjects } from '~/data/projects';
import { useHydrated } from '~/hooks/useHydrated';
import { baseMeta } from '~/utils/meta';
import { Suspense, lazy } from 'react';
import styles from './home.module.css';

const LazyObjectScene = lazy(() =>
  import('~/components/object-scene/object-scene').then(module => ({
    default: module.ObjectScene,
  }))
);
const sceneRange = 220;

const scrollSteps = [
  {
    label: 'Matiere',
    caption: 'Observer ce que la forme gagne quand la contrainte devient visible.',
  },
  {
    label: 'Usage',
    caption: 'Laisser le geste corriger la ligne avant de la figer.',
  },
  {
    label: 'Restitution',
    caption: "Donner a l'objet un contexte net, sans bruit autour.",
  },
];

export const meta = () => {
  return baseMeta({
    title: 'Portfolio',
    description:
      "Portfolio de Johann Boillot, designer d'objet. Une page d'accueil tres visuelle pour entrer dans la matiere, l'usage et la mise en scene.",
  });
};

export const Home = () => {
  const hydrated = useHydrated();

  return (
    <div className={styles.home}>
      <Section className={styles.hero} as="section" id="intro">
        <Text className={styles.eyebrow} as="p" size="s">
          Portfolio 2026
        </Text>
        <Heading className={styles.title} level={0} as="h1">
          Johann Boillot
        </Heading>
        <Text className={styles.statement} size="xl" as="p">
          Concu pour les sens, pense pour les usages.
        </Text>
        <Text className={styles.lead} size="l" as="p">
          Une entree directe dans la matiere, le geste et la mise en scene.
        </Text>
        <div className={styles.actions}>
          <Button href="/projets" iconEnd="arrow-right">
            Voir les projets
          </Button>
        </div>
      </Section>

      {/* Debut ajout Oryzo : l'objet reste present pendant le scroll, tandis que
      les indications textuelles defilent a cote pour garder une lecture aeree. */}
      <Section className={styles.sceneSection} as="section" aria-labelledby="home-scene-title">
        <div className={styles.sceneIntro}>
          <Text className={styles.eyebrow} as="p" size="s">
            Parcours
          </Text>
          <Heading className={styles.sceneTitle} level={2} as="h2" id="home-scene-title">
            Un objet accompagne la descente avant de laisser place aux projets
          </Heading>
        </div>

        <div className={styles.sceneLayout} style={{ '--scene-range': sceneRange }}>
          <Suspense fallback={<SceneFallback />}>
            {hydrated ? (
              <LazyObjectScene
                className={styles.scene}
                modelUrl={earthModel}
                poster={img1}
                alt="Modele 3D provisoire anime par le scroll."
                scrollRange={sceneRange}
                mouseReactive
              />
            ) : (
              <SceneFallback />
            )}
          </Suspense>

          <div className={styles.sceneSteps}>
            {scrollSteps.map(step => (
              <article key={step.label} className={styles.sceneStep}>
                <Text className={styles.sceneLabel} as="p" size="s">
                  {step.label}
                </Text>
                <Text className={styles.sceneCaption} size="l" as="p">
                  {step.caption}
                </Text>
              </article>
            ))}
          </div>
        </div>
      </Section>
      {/* Fin ajout Oryzo */}

      <Section className={styles.projects} as="section" aria-labelledby="home-projects-title">
        <div className={styles.projectsIntro}>
          <Text className={styles.eyebrow} as="p" size="s">
            Projets
          </Text>
          <Heading className={styles.projectsTitle} level={2} as="h2" id="home-projects-title">
            Trois entrees pour aller plus loin
          </Heading>
        </div>

        <div className={styles.cardGrid}>
          {featuredProjects.map(project => (
            <Link key={project.slug} className={styles.projectCard} href={project.path}>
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
                <Heading className={styles.cardTitle} level={4} as="h3">
                  {project.title}
                </Heading>
                <Text className={styles.cardSummary} size="m" as="p">
                  {project.summary}
                </Text>
                <Text className={styles.cardCta} size="s" as="p">
                  Voir le projet
                </Text>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className={styles.closing} as="section" aria-labelledby="home-contact-title">
        <Text className={styles.eyebrow} as="p" size="s">
          Contact
        </Text>
        <Heading className={styles.closingTitle} level={3} as="h2" id="home-contact-title">
          Une lecture plus profonde commence par un projet qui retient l&apos;attention.
        </Heading>
        <div className={styles.closingActions}>
          <Button href="/contact" iconEnd="arrow-right">
            Prendre contact
          </Button>
          <Link secondary href="https://github.com/xTeaz/mon-site/tree/main/app/assets">
            Ressources ouvertes
          </Link>
        </div>
      </Section>

      <Footer />
    </div>
  );
};

function SceneFallback() {
  return (
    <div className={styles.sceneFallbackRoot}>
      <div className={styles.sceneFallbackStage}>
        <img
          className={styles.sceneFallbackImage}
          src={img1}
          alt=""
          role="presentation"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
