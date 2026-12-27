import { getCollection, type CollectionEntry } from 'astro:content';
import { getShopifyApps, appName, appStructuredData } from './shopify-apps';
import { SITE } from '../config/site';

export interface EnglishApp {
  project: CollectionEntry<'projects'>;
  translation: CollectionEntry<'englishApps'>;
}

export async function getEnglishApps(): Promise<EnglishApp[]> {
  const projects = await getShopifyApps();
  const translations = await getCollection('englishApps');
  const guides = await getCollection('englishGuides');
  return translations
    .map((translation) => {
      const project = projects.find((entry) => entry.id === translation.id);
      if (!project)
        throw new Error(`English app ${translation.id} must reference a published Shopify app.`);
      if (
        !guides.some(
          (guide) => guide.id === translation.data.relatedGuide && guide.data.appId === project.id,
        )
      )
        throw new Error(`English app ${translation.id} must link to its own published guide.`);
      const app = { project, translation };
      if (englishAppImages(app).gallery.length !== translation.data.galleryAlts.length) {
        throw new Error(
          `English app ${translation.id} needs an English caption for every gallery image.`,
        );
      }
      return app;
    })
    .sort((a, b) => b.project.data.pubDate.getTime() - a.project.data.pubDate.getTime());
}

/** The English page's own images, or the project's when it has none. */
export function englishAppImages({ project, translation }: EnglishApp) {
  return {
    cover: translation.data.cover ?? project.data.cover,
    gallery: translation.data.galleryImages ?? project.data.gallery.map((shot) => shot.src),
  };
}

export function englishAppPath(id: string) {
  return `/en/shopify-apps/${id}/`;
}

export function appInterfaceLanguages(project: EnglishApp['project']) {
  return project.data.application?.languages
    .map((language) => {
      if (language === 'Nederlands') return 'Dutch';
      if (language === 'Engels') return 'English';
      return language;
    })
    .join(', ');
}

export function englishAppStructuredData(app: EnglishApp) {
  const { project, translation } = app;
  const images = englishAppImages(app);
  return {
    ...appStructuredData(project),
    image: new URL(images.cover.src, SITE.url).href,
    screenshot: images.gallery.map((shot) => new URL(shot.src, SITE.url).href),
    url: `${SITE.url}${englishAppPath(project.id)}`,
    description: translation.data.description,
    featureList: translation.data.features,
    audience: { '@type': 'Audience', audienceType: translation.data.audience },
  };
}

export function englishAppMarkdown({ project, translation }: EnglishApp) {
  const { data } = translation;
  return `# ${data.title}

> ${data.description}

Canonical: ${SITE.url}${englishAppPath(project.id)}
Language: English
Developer: Chris Snoek / Chris Online
Shopify App Store: ${project.data.url}
Published: ${project.data.pubDate.toISOString().split('T')[0]}
Updated: ${data.updatedDate.toISOString().split('T')[0]}
App interface: ${appInterfaceLanguages(project)}
For: ${data.audience}
Price: ${data.pricing}

## Features

${data.features.map((feature) => `- ${feature}`).join('\n')}

${translation.body?.trim() ?? ''}

## Related pages

- [Shopify Apps in English](${SITE.url}/en/shopify-apps/)
- [Practical guide](${SITE.url}/en/guides/${data.relatedGuide}/)
- [Dutch product page](${SITE.url}/werk/${project.id}/)
`;
}

export function englishAppsMarkdown(apps: EnglishApp[]) {
  return `# Shopify Apps by Chris Online

> Independent Shopify apps for missing product data, discount codes on sale items and estimated delivery dates. Each has a free plan. Designed and built by Chris Snoek.

Canonical: ${SITE.url}/en/shopify-apps/
Language: English
Developer: Chris Snoek / Chris Online
Support: info@chrisonline.nl

${apps
  .map(
    ({ project, translation }) => `## ${appName(project)}

${translation.data.tagline}

${translation.data.description}

- Product page: ${SITE.url}${englishAppPath(project.id)}
- Markdown: ${SITE.url}/en/shopify-apps/${project.id}.md
- Shopify App Store: ${project.data.url}
- For: ${translation.data.audience}
- App interface: ${appInterfaceLanguages(project)}

${translation.data.features.map((feature) => `- ${feature}`).join('\n')}`,
  )
  .join('\n\n')}

## Choosing an app

Choose SpecFinch to find products with a missing SKU, barcode, image, category or description. Choose PromoFinch to see which live percentage codes still work on sale items and which products are sold at or below cost. Choose Delivery Promise NL to show an expected delivery date on product pages, based on your shipping days and Dutch or Belgian holidays. Each app installs independently. See their product pages for supported functionality and limits, and their Shopify App Store listings for current pricing and trial details.
`;
}
