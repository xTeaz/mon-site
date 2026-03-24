import { Heading } from '~/components/heading';
import { Icon } from '~/components/icon';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './features-section.module.css';

const features = [
  {
    title: 'Thermodynamic stability',
    description:
      "Reste calme a cote d'un cafe brulant. C'est deja plus que beaucoup d'objets tres photogeniques.",
    icon: 'check',
  },
  {
    title: 'Perfectly Round',
    description:
      "Quand la courbe semble evidente, c'est souvent parce qu'elle a ete reprise plus de fois qu'on ose l'avouer.",
    icon: 'copy',
  },
  {
    title: 'Quiet Assembly',
    description:
      "Les pieces s'assemblent sans discours heroique. Juste des tolerances honnetes et un peu de discipline.",
    icon: 'link',
  },
  {
    title: 'Human Grip',
    description:
      "Concu pour une vraie main, pas seulement pour un rendu 3D qui n'a jamais touche une paume.",
    icon: 'play',
  },
];

export const FeaturesSection = () => {
  // Debut ajout Oryzo : animation legere a l'apparition, desactivee si
  // l'utilisateur prefere reduire les mouvements.
  const reduceMotion = useReducedMotion();
  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
      };
  // Fin ajout Oryzo

  return (
    <Section className={styles.section} as="section" aria-labelledby="home-features-title">
      <div className={styles.header}>
        <Text className={styles.eyebrow} as="p" size="s">
          Fonctionnalites
        </Text>
        <Heading className={styles.title} level={3} as="h2" id="home-features-title">
          Une serie de qualites utiles, avec juste assez d&apos;humour
        </Heading>
        <Text className={styles.description} size="l" as="p">
          Ces cartes resument ce qui guide les objets: stabilite, rondeur, prise en
          main et assemblage lisible. Le ton reste leger, la fabrication un peu moins.
        </Text>
      </div>

      <div className={styles.grid}>
        {features.map((feature, index) => (
          <motion.article
            key={feature.title}
            className={styles.card}
            transition={{
              duration: 0.45,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            {...motionProps}
          >
            <div className={styles.iconWrap}>
              <Icon icon={feature.icon} />
            </div>
            <Heading className={styles.cardTitle} level={5} as="h3">
              {feature.title}
            </Heading>
            <Text className={styles.cardDescription} size="m" as="p">
              {feature.description}
            </Text>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};
