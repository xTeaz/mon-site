import { Link } from '~/components/link';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Link',
};

export const Default = () => (
  <StoryContainer style={{ fontSize: 18 }}>
    <Link href="mailto:johannboillot@gmail.com">Lien principal</Link>
    <Link secondary href="/projets">
      Lien secondaire
    </Link>
  </StoryContainer>
);
