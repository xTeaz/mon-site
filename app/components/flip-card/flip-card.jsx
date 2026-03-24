import { Heading } from '~/components/heading';
import { Text } from '~/components/text';
import { classes } from '~/utils/style';
import { useRef, useState } from 'react';
import styles from './flip-card.module.css';

export const FlipCard = ({ alt, anecdote, className, description, image, title }) => {
  // Debut ajout Oryzo : le composant gere un flip au clic, mais accepte aussi
  // un petit geste horizontal pour donner une interaction plus tangible.
  const [isFlipped, setIsFlipped] = useState(false);
  const pointerStartX = useRef(null);
  const ignoreNextClick = useRef(false);

  const toggleFlip = () => setIsFlipped(currentValue => !currentValue);

  const handlePointerDown = event => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = event => {
    if (pointerStartX.current === null) return;

    const deltaX = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(deltaX) > 32) {
      ignoreNextClick.current = true;
      toggleFlip();
    }
  };

  const resetPointer = () => {
    pointerStartX.current = null;
  };

  const handleClick = () => {
    if (ignoreNextClick.current) {
      ignoreNextClick.current = false;
      return;
    }

    toggleFlip();
  };
  // Fin ajout Oryzo

  return (
    <button
      className={classes(styles.card, className)}
      type="button"
      data-flipped={isFlipped}
      aria-pressed={isFlipped}
      aria-label={`${isFlipped ? 'Revenir au recto' : 'Retourner la carte'} : ${title}`}
      onClick={handleClick}
      onPointerCancel={resetPointer}
      onPointerDown={handlePointerDown}
      onPointerLeave={resetPointer}
      onPointerUp={handlePointerUp}
    >
      <span className={styles.inner}>
        <span className={classes(styles.face, styles.front)}>
          <img className={styles.image} src={image} alt={alt} loading="lazy" decoding="async" />
          <span className={styles.content}>
            <Text className={styles.label} as="span" size="s">
              Recto
            </Text>
            <Heading className={styles.title} level={5} as="span">
              {title}
            </Heading>
            <Text className={styles.description} size="m" as="span">
              {description}
            </Text>
          </span>
        </span>

        <span className={classes(styles.face, styles.back)}>
          <span className={styles.backBody}>
            <Text className={styles.label} as="span" size="s">
              Verso
            </Text>
            <Heading className={styles.title} level={5} as="span">
              {title}
            </Heading>
            <Text className={styles.description} size="m" as="span">
              {anecdote}
            </Text>
          </span>
          <Text className={styles.hint} size="s" as="span">
            Cliquer ou glisser pour changer de face.
          </Text>
        </span>
      </span>
    </button>
  );
};
