import { json } from '@remix-run/cloudflare';
import { createAppSessionStorage } from '~/utils/session.server';

export async function action({ request, context }) {
  const formData = await request.formData();
  const theme = formData.get('theme') === 'light' ? 'light' : 'dark';
  const { getSession, commitSession } = createAppSessionStorage({ request, context });

  const session = await getSession(request.headers.get('Cookie'));
  session.set('theme', theme);

  return json(
    { status: 'success' },
    {
      headers: {
        'Set-Cookie': await commitSession(session),
      },
    }
  );
}
