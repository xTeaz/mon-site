import img1 from '~/assets/img1.png';
import img3 from '~/assets/img3.jpg';
import img4 from '~/assets/img4.jpg';
import presentationVideo from '~/assets/flatline-alt.mp4';
import presentationCaptions from '~/assets/presentation-video-fr.vtt';
import { Button } from '~/components/button';
import { FeaturesSection } from '~/components/features-section';
import { FlipCard } from '~/components/flip-card';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Modal } from '~/components/modal';
import { Section } from '~/components/section';
import { TestimonialsSection } from '~/components/testimonials-section';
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

// Debut ajout Oryzo : le contenu additionnel reste porte par des tableaux
// simples pour faciliter les futures modifications editoriales.
const flipCards = [
  {
    title: 'Assemblage en tension',
    description: "Un volume observe sous l'angle du maintien, de la stabilite et du rythme.",
    anecdote:
      "Le revers de cette piece vient d'une serie de tests ou l'objet glissait un peu trop bien. Une bonne idee sur plan, beaucoup moins quand il fallait vraiment le saisir.",
    image: img1,
    alt: "Planche de recherches montrant des essais d'assemblage et de composition.",
  },
  {
    title: 'Prototype de contact',
    description: "Un objet pense pour la prise en main avant meme d'etre completement fige.",
    anecdote:
      "Les arrets de doigts n'etaient pas prevus au debut. Ils sont apparus apres plusieurs essais, quand la main a commence a contredire poliment le dessin initial.",
    image: img3,
    alt: "Prototype photographique montrant un travail de volume et de posture.",
  },
  {
    title: 'Objet en situation',
    description: "Une mise en scene qui sert autant la lecture du projet que sa presence.",
    anecdote:
      "Le detail au verso rappelle que la presentation n'est pas un decor. Elle sert a verifier comment l'objet existe quand il partage vraiment un espace avec d'autres usages.",
    image: img4,
    alt: "Composition de presentation d'objet avec un cadrage editorial.",
  },
];

const testimonials = [
  {
    rating: 5,
    message:
      "Un travail tres precis, sans rigidite. On sent qu'il y a de la methode, puis juste ce qu'il faut de surprise pour que l'objet reste vivant.",
    author: 'Camille R. / scenographie',
  },
  {
    rating: 5,
    message:
      "Les prototypes parlent deja des usages. C'est rare, et franchement utile quand il faut prendre des decisions sans roman de 80 pages.",
    author: 'Luc M. / accompagnement de projet',
  },
  {
    rating: 4,
    message:
      "Le niveau de detail est eleve, mais jamais gratuit. Meme les ajustements discrets semblent avoir une raison. C'est presque suspect.",
    author: 'Ines T. / fabrication',
  },
];

const resources = [
  {
    title: 'Modele 3D GLB',
    description:
      "Un fichier de reference publie dans le depot pour partager une base de travail, de revue ou de test d'integration.",
    href: 'https://github.com/xTeaz/mon-site/blob/main/app/assets/volkihar-knight.glb',
    linkLabel: 'Ouvrir le modele',
  },
  {
    title: 'Bibliotheque des assets',
    description:
      "Le dossier GitHub qui rassemble les images, videos et autres supports techniques utilises par le site.",
    href: 'https://github.com/xTeaz/mon-site/tree/main/app/assets',
    linkLabel: 'Explorer les ressources',
  },
];
// Fin ajout Oryzo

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
          <Text className={styles.heroStatement} size="xl" as="p">
            Concu pour les sens, pense pour les usages.
          </Text>
          <Text className={styles.lead} size="xl" as="p">
            Mes objets ne sont pas de simples creations, ils resultent d&apos;une
            recherche minutieuse et de procedes innovants.
          </Text>
          <Text className={styles.body} size="l" as="p">
            Designer d&apos;objet et etudiant en 3e annee de DNMADE Objet, je developpe
            des pieces qui avancent par la matiere, la fabrication, le prototype et
            l&apos;observation fine des gestes d&apos;usage.
          </Text>
          <Text className={styles.heroQuote} size="l" as="p">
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
            {/* Debut ajout Oryzo : la modale reste auto-geree pour limiter la logique dans la page. */}
            <Modal
              triggerLabel="Voir la video"
              title="Presentation de la demarche"
              description="Une capsule courte pour donner le ton, montrer la matiere et rappeler le rapport entre forme, usage et fabrication."
            >
              <video
                className={styles.heroVideo}
                controls
                playsInline
                preload="metadata"
                poster={img1}
              >
                <source src={presentationVideo} type="video/mp4" />
                <track
                  default
                  kind="captions"
                  src={presentationCaptions}
                  srcLang="fr"
                  label="Sous-titres francais"
                />
                Votre navigateur ne peut pas lire cette video.
              </video>
            </Modal>
            {/* Fin ajout Oryzo */}
          </div>
        </div>
        <aside className={styles.heroNote}>
          <div className={styles.heroImageWrap}>
            <img
              className={styles.heroImage}
              src={img1}
              alt="Planche de references materielles utilisee comme visuel principal du hero."
              decoding="async"
            />
          </div>
          <div className={styles.heroNoteBody}>
            <Text className={styles.noteLabel} as="p" size="s">
              Reperes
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
          </div>
        </aside>
      </Section>

      {/* Debut ajout Oryzo : les nouvelles sections sont injectees sans changer l'architecture Remix. */}
      <FeaturesSection />

      <Section className={styles.flipSection} as="section" aria-labelledby="home-flip-title">
        <div className={styles.sectionHeader}>
          <Heading className={styles.sectionTitle} level={3} as="h2" id="home-flip-title">
            Retourner l&apos;objet pour lire ce qu&apos;il raconte
          </Heading>
          <Text className={styles.sectionText} size="l" as="p">
            Chaque carte montre une creation au recto, puis une anecdote de
            conception au verso. Le composant reste pilote par les donnees pour
            qu&apos;un futur developpeur puisse ajouter d&apos;autres objets sans toucher a
            sa structure.
          </Text>
        </div>
        <div className={styles.flipGrid}>
          {flipCards.map(card => (
            <FlipCard
              key={card.title}
              title={card.title}
              description={card.description}
              anecdote={card.anecdote}
              image={card.image}
              alt={card.alt}
            />
          ))}
        </div>
      </Section>
      {/* Fin ajout Oryzo */}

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
              <img
                className={styles.cardImage}
                src={work.image}
                alt={work.alt}
                loading="lazy"
                decoding="async"
              />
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
          <img
            src={img1}
            alt="Selection de references et d'images de recherche."
            loading="lazy"
            decoding="async"
          />
        </div>
      </Section>

      <TestimonialsSection items={testimonials} />

      {/* Debut ajout Oryzo : bloc ressources et appel final avant le footer. */}
      <Section className={styles.resources} as="section" aria-labelledby="home-resources-title">
        <div className={styles.resourcesIntro}>
          <Text className={styles.eyebrow} as="p" size="s">
            Ressources
          </Text>
          <Heading className={styles.sectionTitle} level={3} as="h2" id="home-resources-title">
            Recherche ouverte, references partagees
          </Heading>
          <Text className={styles.sectionText} size="l" as="p">
            Une selection courte pour prolonger la visite: quelques supports techniques
            et un acces direct au depot GitHub quand il faut regarder les objets de plus
            pres.
          </Text>
        </div>
        <div className={styles.resourceGrid}>
          {resources.map(item => (
            <article key={item.title} className={styles.resourceCard}>
              <Text className={styles.cardLabel} as="p" size="s">
                Open source
              </Text>
              <Heading className={styles.cardTitle} level={4} as="h3">
                {item.title}
              </Heading>
              <Text className={styles.cardDescription} size="m" as="p">
                {item.description}
              </Text>
              <Link className={styles.resourceLink} href={item.href}>
                {item.linkLabel}
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section className={styles.finalCallout} as="section" aria-labelledby="home-contact-title">
        <Text className={styles.eyebrow} as="p" size="s">
          Contact
        </Text>
        <Heading className={styles.sectionTitle} level={3} as="h2" id="home-contact-title">
          Si cet exercice vous a intrigue, imaginez ce que nous pouvons faire ensemble.
        </Heading>
        <Text className={styles.finalText} size="l" as="p">
          Je peux partager davantage de recherches, de prototypes et de pistes de
          fabrication si vous souhaitez prolonger la discussion.
        </Text>
        <Button href="/contact" iconEnd="arrow-right">
          Entrer en contact
        </Button>
      </Section>
      {/* Fin ajout Oryzo */}

      <Footer />
    </div>
  );
};
