import { Button } from '~/components/button';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import styles from './error.module.css';

export function Error({ error }) {
  const getMessage = () => {
    switch (error.status) {
      case 404:
        return {
          summary: 'Page introuvable',
          message:
            "Cette page n'existe pas ou n'est plus disponible. Le plus simple est de revenir au portfolio principal.",
        };
      case 405:
        return {
          summary: 'Methode non autorisee',
          message: error.data,
        };
      default:
        return {
          summary: 'Erreur inattendue',
          message: error.statusText || error.data || error.toString(),
        };
    }
  };

  const { summary, message } = getMessage();

  return (
    <Section className={styles.page} as="section">
      <div className={styles.panel}>
        {error.status ? (
          <Text className={styles.code} as="p" size="s">
            Erreur {error.status}
          </Text>
        ) : null}
        <Heading className={styles.title} level={2} as="h1">
          {summary}
        </Heading>
        <Text className={styles.description} size="l" as="p">
          {message}
        </Text>
        <Button secondary iconHoverShift className={styles.button} href="/" icon="chevron-right">
          Retour a l'accueil
        </Button>
      </div>
    </Section>
  );
}
