import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import styles from './presentation.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Presentation',
    description:
      "Presentation de Johann Boillot, etudiant en design d'objet. Une pratique centree sur les matieres, les gestes et la mise en situation.",
  });
};

const focusPoints = [
  'Observer les usages et les postures',
  'Travailler la matiere par essais',
  'Construire des prototypes lisibles',
  "Situer l'objet dans un contexte et un espace",
];

export default function Presentation() {
  return (
    <div className={styles.page}>
      <Section className={styles.hero} as="section">
        <div className={styles.noteCard}>
          <Text className={styles.eyebrow} as="p" size="s">
            DNMADE Objet
          </Text>
          <Text className={styles.noteLine} size="l" as="p">
            Recherche
          </Text>
          <Text className={styles.noteLine} size="l" as="p">
            Fabrication
          </Text>
          <Text className={styles.noteLine} size="l" as="p">
            Mise en situation
          </Text>
        </div>
        <div className={styles.textBlock}>
          <Text className={styles.eyebrow} as="p" size="s">
            Presentation
          </Text>
          <Heading className={styles.title} level={2} as="h1">
            Johann Boillot, designer d&apos;objet en formation
          </Heading>
          <Text className={styles.intro} size="l" as="p">
            Etudiant en 3e annee de DNMADE Objet en France, je developpe une pratique
            qui avance par allers-retours entre recherche, fabrication, maquette et mise
            en situation.
          </Text>
          <Text className={styles.paragraph} size="l" as="p">
            Je m&apos;interesse aux objets pour ce qu&apos;ils rendent possible: une posture,
            un contact, une organisation de l&apos;espace, un rapport sensible a la matiere.
            Les projets cherchent moins l&apos;effet que la justesse.
          </Text>
        </div>
      </Section>

      <Section className={styles.content} as="section">
        <div className={styles.column}>
          <Heading className={styles.sectionTitle} level={4} as="h2">
            Ce qui structure ma pratique
          </Heading>
          <ul className={styles.list}>
            {focusPoints.map(point => (
              <li key={point} className={styles.listItem}>
                <Text size="m" as="span">
                  {point}
                </Text>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.column}>
          <Heading className={styles.sectionTitle} level={4} as="h2">
            Une ecriture de portfolio volontairement sobre
          </Heading>
          <Text className={styles.paragraph} size="l" as="p">
            Le site prend une forme editoriale minimale afin de mettre les projets au
            premier plan. Les images, la typographie et le rythme des sections cherchent
            a rester calmes, nets et lisibles.
          </Text>
          <Text className={styles.paragraph} size="l" as="p">
            Cette sobriete ne vise pas l&apos;effacement, mais une presence plus juste:
            laisser apparaitre les essais, les choix de matiere et les logiques de
            fabrication sans ajouter de bruit inutile.
          </Text>
          <div className={styles.actions}>
            <Button href="/projets" iconEnd="arrow-right">
              Voir les projets
            </Button>
            <Button secondary href="/contact">
              Contacter Johann
            </Button>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
