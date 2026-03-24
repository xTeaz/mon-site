import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import img1 from '~/assets/img1.png';
import img2 from '~/assets/img2.jpg';
import img3 from '~/assets/img3.jpg';
import img4 from '~/assets/img4.jpg';
import styles from './instantanes.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Instantanes',
    description:
      "Une selection d'images de travail, de references et de recherches visuelles qui accompagnent la pratique de Johann Boillot.",
  });
};

const snapshots = [
  {
    src: img1,
    alt: 'References et images de recherche.',
    label: 'References',
    description: "Images, objets et details qui nourrissent la direction d'un projet.",
  },
  {
    src: img2,
    alt: 'Croquis et recherches de forme.',
    label: 'Croquis',
    description: 'Dessins, variations et hypotheses de volume avant la mise en forme.',
  },
  {
    src: img3,
    alt: 'Prototype et objet experimental.',
    label: 'Prototype',
    description: 'Tests de presence, de confort, de posture et de relation au corps.',
  },
  {
    src: img4,
    alt: "Mise en page ou composition d'objets.",
    label: 'Presentation',
    description: "Documents de restitution, cadrages et mises en scene d'objet.",
  },
];

export default function Instantanes() {
  return (
    <div className={styles.page}>
      <Section className={styles.hero} as="section">
        <div className={styles.header}>
          <Text className={styles.eyebrow} as="p" size="s">
            Instantanes
          </Text>
          <Heading className={styles.title} level={2} as="h1">
            Une page d&apos;images pour saisir le processus
          </Heading>
          <Text className={styles.intro} size="l" as="p">
            References, fragments, essais de forme, cadrages et documents de travail.
            Cette selection montre moins des projets finis qu&apos;une maniere de regarder,
            de classer et d&apos;avancer.
          </Text>
        </div>
      </Section>

      <Section className={styles.gridSection} as="section">
        <div className={styles.grid}>
          {snapshots.map(item => (
            <figure key={item.label} className={styles.card}>
              <img src={item.src} alt={item.alt} className={styles.cardImage} />
              <figcaption className={styles.cardBody}>
                <Text className={styles.cardLabel} as="p" size="s">
                  {item.label}
                </Text>
                <Text className={styles.cardText} as="p" size="m">
                  {item.description}
                </Text>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Footer />
    </div>
  );
}
