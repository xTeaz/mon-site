import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import config from '~/config.json';
import styles from './contact.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Contact',
    description:
      "Prendre contact avec Johann Boillot pour un echange autour d'un projet, d'un stage ou d'une presentation de portfolio.",
  });
};

export const Contact = () => {
  return (
    <Section className={styles.contact} as="section">
      <div className={styles.panel}>
        <Text className={styles.eyebrow} as="p" size="s">
          Contact
        </Text>
        <Heading className={styles.title} level={2} as="h1">
          Un contact simple, direct et utile
        </Heading>
        <Text className={styles.text} size="l" as="p">
          Le site privilegie une prise de contact directe par email. C&apos;est le moyen
          le plus fiable pour echanger autour d&apos;un projet, d&apos;une candidature, d&apos;un
          stage ou d&apos;une presentation de portfolio.
        </Text>
        <Text className={styles.text} size="l" as="p">
          Je reponds aux demandes liees au design d&apos;objet, aux recherches de matiere,
          aux maquettes, aux prototypes et aux projets de mise en espace.
        </Text>
        <div className={styles.actions}>
          <Button href={`mailto:${config.email}`} icon="send">
            {config.email}
          </Button>
          <Button secondary href="/projets">
            Revenir aux projets
          </Button>
        </div>
      </div>
      <Footer className={styles.footer} />
    </Section>
  );
};
