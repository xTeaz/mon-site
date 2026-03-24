import { createCookieSessionStorage } from '@remix-run/cloudflare';

const SESSION_COOKIE_NAME = '__session';
const SESSION_SECRET_FALLBACK = 'development-session-secret';

export function createAppSessionStorage({ request, context }) {
  const isSecure = new URL(request.url).protocol === 'https:';
  const secret = context.cloudflare?.env?.SESSION_SECRET || SESSION_SECRET_FALLBACK;

  return createCookieSessionStorage({
    cookie: {
      name: SESSION_COOKIE_NAME,
      httpOnly: true,
      maxAge: 604_800,
      path: '/',
      sameSite: 'lax',
      secrets: [secret],
      secure: isSecure,
    },
  });
}
