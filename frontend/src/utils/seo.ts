import type { ProjectSample } from '../data/portfolioData';

export const DEFAULT_SEO = {
  title: 'Mayilvanan.V — 3D & Full-Stack Web Developer',
  description:
    'Hire Mayilvanan.V for MERN stack web development, e-commerce stores, custom web apps, SEO, branding, and 3D websites. Start your project today.',
  keywords: [
    'Mayilvanan.V',
    'freelance web developer',
    'full-stack web developer',
    'MERN stack developer',
    'web development services',
    'e-commerce website development',
    'custom web applications',
    'social media marketing',
    'branding and UI UX design',
    'SEO optimization',
    'growth strategy',
    'React developer',
    'TypeScript developer',
    'Three.js 3D website',
    'interactive 3D portfolio',
    'landing page design',
    'responsive website design',
    'business website developer',
  ],
  image: '/assets/optimized/hero-portrait.webp',
  imageAlt: 'Mayilvanan.V — Creative 3D & Full-Stack Web Developer Portfolio',
};

const DYNAMIC_JSONLD_ID = 'dynamic-project-jsonld';

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function setCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const origin = window.location.origin;
  return `${origin}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function applyProjectOrHomeSeo(project: ProjectSample | null) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const baseUrl = window.location.origin + window.location.pathname;

  if (!project) {
    const absImage = toAbsoluteUrl(DEFAULT_SEO.image);
    document.title = DEFAULT_SEO.title;
    setCanonical(baseUrl);
    setMetaTag('name', 'description', DEFAULT_SEO.description);
    setMetaTag('name', 'keywords', DEFAULT_SEO.keywords.join(', '));
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:title', DEFAULT_SEO.title);
    setMetaTag('property', 'og:description', DEFAULT_SEO.description);
    setMetaTag('property', 'og:url', baseUrl);
    setMetaTag('property', 'og:image', absImage);
    setMetaTag('property', 'og:image:alt', DEFAULT_SEO.imageAlt);
    setMetaTag('name', 'twitter:title', DEFAULT_SEO.title);
    setMetaTag('name', 'twitter:description', DEFAULT_SEO.description);
    setMetaTag('name', 'twitter:image', absImage);
    setMetaTag('name', 'twitter:image:alt', DEFAULT_SEO.imageAlt);

    const existing = document.getElementById(DYNAMIC_JSONLD_ID);
    if (existing) existing.remove();
    return;
  }

  const title =
    project.seo?.title ?? `${project.title} — Mayilvanan.V Project Showcase`;
  const description = project.seo?.description ?? project.summary;
  const keywords = project.seo?.keywords ?? [
    project.title,
    project.category,
    ...project.stack,
    'Mayilvanan.V',
  ];
  const canonicalUrl = `${baseUrl}#output/${project.id}`;
  const absImage = toAbsoluteUrl(project.image);

  document.title = title;
  setCanonical(canonicalUrl);
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'keywords', keywords.join(', '));
  setMetaTag('property', 'og:type', 'article');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', absImage);
  setMetaTag('property', 'og:image:alt', project.imageAlt);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', absImage);
  setMetaTag('name', 'twitter:image:alt', project.imageAlt);

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: title,
    description,
    url: project.liveUrl ?? canonicalUrl,
    image: absImage,
    keywords: keywords.join(', '),
    genre: project.category,
    creator: {
      '@type': 'Person',
      name: 'Mayilvanan.V',
    },
    ...(project.liveUrl
      ? { sameAs: project.liveUrl }
      : {}),
  };

  let script = document.getElementById(DYNAMIC_JSONLD_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = DYNAMIC_JSONLD_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaData);
}
