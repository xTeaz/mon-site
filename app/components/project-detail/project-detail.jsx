import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Link } from '~/components/link';
import { Text } from '~/components/text';
import { getSiblingProjects } from '~/data/projects';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionColumns,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import styles from './project-detail.module.css';

const documentSlots = ['Croquis', 'Photos', 'Notes', 'Cotes'];

export const ProjectDetailPage = ({ project }) => {
  const siblingProjects = getSiblingProjects(project.slug);

  return (
    <ProjectContainer className={styles.page}>
      <ProjectHeader
        title={project.title}
        description={project.description}
        roles={project.roles}
      />

      <ProjectSection>
        <ProjectSectionContent className={styles.leadLayout}>
          <div className={styles.heroImageWrap}>
            <img
              className={styles.heroImage}
              src={project.image}
              alt={project.alt}
              decoding="async"
            />
          </div>
          <ProjectTextRow className={styles.leadText} width="s">
            <Text className={styles.eyebrow} as="p" size="s">
              {project.axis}
            </Text>
            <ProjectSectionHeading level={3} as="h2">
              Vue d&apos;ensemble
            </ProjectSectionHeading>
            <ProjectSectionText>{project.lead}</ProjectSectionText>
          </ProjectTextRow>
        </ProjectSectionContent>
      </ProjectSection>

      {project.sections.map((section, index) => (
        <ProjectSection key={section.title} light={index % 2 === 1}>
          <ProjectSectionContent className={styles.sectionLayout}>
            <ProjectTextRow width="s">
              <Text className={styles.eyebrow} as="p" size="s">
                Detail
              </Text>
              <ProjectSectionHeading level={3} as="h2">
                {section.title}
              </ProjectSectionHeading>
              <ProjectSectionText>{section.text}</ProjectSectionText>
            </ProjectTextRow>
            <div className={styles.pointGrid}>
              {section.points.map(point => (
                <article key={point} className={styles.pointCard}>
                  <Text size="m" as="p">
                    {point}
                  </Text>
                </article>
              ))}
            </div>
          </ProjectSectionContent>
        </ProjectSection>
      ))}

      <ProjectSection>
        <ProjectSectionContent>
          <ProjectSectionColumns className={styles.documentsLayout}>
            <ProjectTextRow width="s">
              <Text className={styles.eyebrow} as="p" size="s">
                Documents
              </Text>
              <ProjectSectionHeading level={3} as="h2">
                Croquis, images et annotations a venir
              </ProjectSectionHeading>
              <ProjectSectionText>
                Cette partie est prevue pour accueillir plus tard les images de
                travail, les sequences de fabrication et les explications detaillees.
              </ProjectSectionText>
            </ProjectTextRow>
            <div className={styles.documentGrid}>
              {documentSlots.map(slot => (
                <article key={slot} className={styles.documentCard}>
                  <Text className={styles.documentLabel} as="p" size="s">
                    A ajouter
                  </Text>
                  <Text size="m" as="p">
                    {slot}
                  </Text>
                </article>
              ))}
            </div>
          </ProjectSectionColumns>
        </ProjectSectionContent>
      </ProjectSection>

      <ProjectSection>
        <ProjectSectionContent className={styles.navigationLayout}>
          <ProjectTextRow width="s">
            <Text className={styles.eyebrow} as="p" size="s">
              Suite
            </Text>
            <ProjectSectionHeading level={3} as="h2">
              Continuer la visite
            </ProjectSectionHeading>
            <ProjectSectionText>
              Les autres axes sont accessibles ici, avec la meme logique de page detail
              prete a recevoir du contenu plus profond.
            </ProjectSectionText>
          </ProjectTextRow>

          <div className={styles.navGrid}>
            {siblingProjects.map(item => (
              <Link key={item.slug} className={styles.navCard} href={item.path}>
                <Text className={styles.documentLabel} as="p" size="s">
                  {item.axis}
                </Text>
                <ProjectSectionHeading className={styles.navTitle} level={5} as="h3">
                  {item.title}
                </ProjectSectionHeading>
                <Text size="m" as="p">
                  {item.summary}
                </Text>
              </Link>
            ))}
          </div>

          <div className={styles.actions}>
            <Button href="/projets" iconEnd="arrow-right">
              Retour aux projets
            </Button>
            <Button secondary href="/contact">
              Prendre contact
            </Button>
          </div>
        </ProjectSectionContent>
      </ProjectSection>

      <Footer />
    </ProjectContainer>
  );
};
