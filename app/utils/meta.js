import config from '~/config.json';

const { name, url, description: defaultDescription } = config;

function isAbsoluteUrl(value) {
  return typeof value === 'string' && /^https?:\/\//.test(value);
}

export function baseMeta({
  title,
  description = defaultDescription,
  prefix = name,
  ogImage,
}) {
  const titleText = [prefix, title].filter(Boolean).join(' | ');
  const meta = [
    { title: titleText },
    { name: 'description', content: description },
    { name: 'author', content: name },
    { name: 'language', content: 'fr' },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:title', content: titleText },
    { property: 'og:site_name', content: name },
    { property: 'og:type', content: 'website' },
    { property: 'og:description', content: description },
    { property: 'twitter:card', content: ogImage ? 'summary_large_image' : 'summary' },
    { property: 'twitter:title', content: titleText },
    { property: 'twitter:description', content: description },
  ];

  if (isAbsoluteUrl(url)) {
    meta.push({ property: 'og:url', content: url });
  }

  if (ogImage) {
    meta.push({ property: 'og:image', content: ogImage });
    meta.push({ property: 'og:image:alt', content: `Apercu du portfolio de ${name}` });
    meta.push({ property: 'twitter:image', content: ogImage });
  }

  return meta;
}
