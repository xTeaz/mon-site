import { redirect } from '@remix-run/cloudflare';

export function loader() {
  return redirect('/presentation');
}

export default function UsesRedirect() {
  return null;
}
