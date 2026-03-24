import { Heading } from '~/components/heading';
import { Icon } from '~/components/icon';
import { Text } from '~/components/text';
import { classes } from '~/utils/style';
import { useEffect, useId, useRef, useState } from 'react';
import styles from './modal.module.css';

export const Modal = ({ children, className, description, title, triggerLabel }) => {
  // Debut ajout Oryzo : la modale encapsule son cycle open / close pour
  // rester reutilisable sans remonter cet etat dans la page.
  const [isOpen, setIsOpen] = useState(false);
  const dialogId = useId();
  const titleId = useId();
  const descriptionId = useId();
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const triggerNode = triggerRef.current;
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      triggerNode?.focus();
    };
  }, [isOpen]);
  // Fin ajout Oryzo

  return (
    <div className={classes(styles.root, className)}>
      <button
        className={styles.trigger}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={dialogId}
        ref={triggerRef}
      >
        <Icon className={styles.triggerIcon} icon="play" />
        <span>{triggerLabel}</span>
      </button>

      {isOpen && (
        <div className={styles.overlay}>
          <button
            className={styles.backdrop}
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Fermer la video"
          />
          <div
            className={styles.dialog}
            id={dialogId}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
          >
            <div className={styles.header}>
              <div className={styles.headerText}>
                <Text className={styles.eyebrow} as="p" size="s">
                  Video
                </Text>
                <Heading className={styles.title} level={4} as="h2" id={titleId}>
                  {title}
                </Heading>
                {description && (
                  <Text className={styles.description} size="m" as="p" id={descriptionId}>
                    {description}
                  </Text>
                )}
              </div>
              <button
                className={styles.closeButton}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer la video"
                ref={closeButtonRef}
              >
                <Icon icon="close" />
              </button>
            </div>

            <div className={styles.content}>{children}</div>
          </div>
        </div>
      )}
    </div>
  );
};
