import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import styles from './testimonials-section.module.css';

const STAR = String.fromCharCode(9733);

export const TestimonialsSection = ({ items = [] }) => {
  if (!items.length) return null;

  return (
    <Section className={styles.section} as="section" aria-labelledby="home-testimonials-title">
      {/* Debut ajout Oryzo : la section reste purement declarative et peut
      accepter des avis reels plus tard sans changement structurel. */}
      <div className={styles.header}>
        <Text className={styles.eyebrow} as="p" size="s">
          Temoignages
        </Text>
        <Heading className={styles.title} level={3} as="h2" id="home-testimonials-title">
          Des retours sobres, venus de personnes qui aiment vraiment les objets bien
          penses
        </Heading>
        <Text className={styles.description} size="l" as="p">
          Quelques avis sur la methode, la lisibilite des prototypes et la maniere dont
          les pieces trouvent leur place entre intention et usage.
        </Text>
      </div>

      <div className={styles.grid}>
        {items.map(item => (
          <article key={`${item.author}-${item.message}`} className={styles.card}>
            <div
              className={styles.rating}
              role="img"
              aria-label={`${item.rating} sur 5 etoiles`}
            >
              {Array.from({ length: 5 }, (_, index) => (
                <span key={`${item.author}-${index}`} data-filled={index < item.rating}>
                  {STAR}
                </span>
              ))}
            </div>
            <Text className={styles.message} size="m" as="blockquote">
              &ldquo;{item.message}&rdquo;
            </Text>
            <Text className={styles.author} size="s" as="p">
              {item.author}
            </Text>
          </article>
        ))}
      </div>
      {/* Fin ajout Oryzo */}
    </Section>
  );
};
