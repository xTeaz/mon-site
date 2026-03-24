import { redirect } from '@remix-run/cloudflare';

export function loader() {
  return redirect('/projets');
}

export default function LegacyProjectRedirect() {
  return null;
}
