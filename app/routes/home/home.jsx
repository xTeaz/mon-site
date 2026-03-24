import img1 from '~/assets/img1.png';
import img3 from '~/assets/img3.jpg';
import img4 from '~/assets/img4.jpg';
import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import styles from './home.module.css';

const selectedWorks = [
  {
    title: 'Matieres et assemblages',
    description:
      "Une attention portee aux textures, aux contrastes de surface et a la maniere dont un objet s'articule concretement.",
    image: img1,
    alt: 'Tableau de references et de recherches materielles.',
    href: '/projets#matieres',
  },
  {
    title: 'Gestes et usages',
    description:
      "Des prototypes pour verifier le rapport au corps, au confort, a la prise en main et au rythme d'utilisation.",
    image: img3,
    alt: "Prototype de volume ou d'assise en cours d'experimentation.",
    href: '/projets#usages',
  },
  {
    title: 'Mise en scene des objets',
    description:
      "Une approche qui considere aussi la presentation, la lecture visuelle et le contexte spatial dans lequel l'objet apparait.",
    image: img4,
    alt: "Composition graphique de presentation d'objets.",
    href: '/projets#mise-en-scene',
  },
];

const markers = [
  'Johann Boillot',
  "Designer d'objet",
  'DNMADE Objet, 3e annee',
  'France',
];

export const meta = () => {
  return baseMeta({
    title: 'Portfolio',
    description:
      "Portfolio de Johann Boillot, designer d'objet. Une pratique centree sur les matieres, la fabrication, les prototypes et les mises en situation.",
  });
};

export const Home = () => {
  return (
    <div className={styles.home}>
      <Section className={styles.hero} as="section" id="intro">
        <div className={styles.heroIntro}>
          <Text className={styles.eyebrow} as="p" size="s">
            Portfolio 2026
          </Text>
          <Heading className={styles.title} level={0} as="h1">
            Johann Boillot
          </Heading>
          <Text className={styles.lead} size="xl" as="p">
            Designer d&apos;objet et etudiant en 3e annee de DNMADE Objet. Mon travail
            avance par la matiere, la fabrication, le prototype et l&apos;observation des
            gestes d&apos;usage.
          </Text>
          <Text className={styles.body} size="l" as="p">
            Ce site rassemble une selection de recherches, de mises en forme et
            d&apos;experimentations. L&apos;ambition n&apos;est pas de tout montrer, mais de
            presenter des pieces de travail claires, construites et situees.
          </Text>
          <div className={styles.actions}>
            <Button href="/projets" iconEnd="arrow-right">
              Voir les projets
            </Button>
            <Button secondary href="/presentation">
              Lire la presentation
            </Button>
          </div>
        </div>
        <aside className={styles.heroNote}>
          <Text className={styles.noteLabel} as="p" size="s">
            Repères
          </Text>
          <ul className={styles.markerList}>
            {markers.map(item => (
              <li key={item} className={styles.markerItem}>
                <Text as="span" size="s">
                  {item}
                </Text>
              </li>
            ))}
          </ul>
        </aside>
      </Section>

      <Section className={styles.selection} as="section">
        <div className={styles.sectionHeader}>
          <Heading className={styles.sectionTitle} level={3} as="h2">
            Travaux selectionnes
          </Heading>
          <Text className={styles.sectionText} size="l" as="p">
            Une lecture courte de la pratique: recherches de matiere, essais d&apos;usage,
            mise en scene et documentation.
          </Text>
        </div>
        <div className={styles.cardGrid}>
          {selectedWorks.map(work => (
            <article key={work.title} className={styles.card}>
              <img className={styles.cardImage} src={work.image} alt={work.alt} />
              <div className={styles.cardBody}>
                <Text className={styles.cardLabel} as="p" size="s">
                  Selection
                </Text>
                <Heading className={styles.cardTitle} level={4} as="h3">
                  {work.title}
                </Heading>
                <Text className={styles.cardDescription} size="m" as="p">
                  {work.description}
                </Text>
                <Button secondary href={work.href} iconEnd="arrow-right">
                  Ouvrir
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className={styles.approach} as="section" id="presentation">
        <div className={styles.approachNote}>
          <Text className={styles.noteLabel} as="p" size="s">
            Positionnement
          </Text>
          <Text className={styles.noteText} size="l" as="p">
            Objet
          </Text>
          <Text className={styles.noteText} size="l" as="p">
            Matiere
          </Text>
          <Text className={styles.noteText} size="l" as="p">
            Usage
          </Text>
        </div>
        <div className={styles.approachText}>
          <Text className={styles.eyebrow} as="p" size="s">
            Presentation
          </Text>
          <Heading className={styles.sectionTitle} level={3} as="h2">
            Une pratique attentive a la forme, au contact et au contexte
          </Heading>
          <Text className={styles.sectionText} size="l" as="p">
            J&apos;aborde l&apos;objet comme une relation a construire: une presence
            materielle, une posture, une maniere d&apos;activer, de tenir, de ranger ou de
            faire circuler. Les maquettes et prototypes servent a verifier ces rapports
            concrets.
          </Text>
          <Text className={styles.sectionText} size="l" as="p">
            Le portfolio prend une forme editoriale volontairement sobre, afin de laisser
            les projets respirer et de faire apparaitre les continuites entre recherche,
            fabrication et presentation.
          </Text>
          <Button secondary href="/presentation" iconEnd="arrow-right">
            En savoir plus
          </Button>
        </div>
      </Section>

      <Section className={styles.snapshot} as="section">
        <div className={styles.snapshotText}>
          <Text className={styles.eyebrow} as="p" size="s">
            Instantanes
          </Text>
          <Heading className={styles.sectionTitle} level={3} as="h2">
            Croquis, references, images de travail
          </Heading>
          <Text className={styles.sectionText} size="l" as="p">
            Une page plus libre pour montrer ce qui nourrit les projets: images de
            recherche, essais graphiques, cadrages, details et fragments de processus.
          </Text>
          <Button href="/instantanes" iconEnd="arrow-right">
            Voir les instantanes
          </Button>
        </div>
        <div className={styles.snapshotImage}>
          <img src={img1} alt="Selection de references et d'images de recherche." />
        </div>
      </Section>
      <Footer />
    </div>
  );
};
