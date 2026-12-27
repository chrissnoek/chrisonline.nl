// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Required for absolute canonical URLs, Open Graph images and the sitemap.
  site: 'https://www.chrisonline.nl',
  // De site blijft statisch: elke pagina wordt geprerenderd, behalve de enkele
  // on-demand route(s) die expliciet `export const prerender = false` zetten
  // (de AI-chat-endpoint). De Netlify-adapter draait die als één Function.
  output: 'static',
  adapter: netlify(),
  // Astro 7 haalt standaard spaties tussen regels weg ('jsx'). Met true blijven
  // ze staan, zoals in "© 2026 Chris Snoek" onderaan elke pagina.
  compressHTML: true,

  integrations: [
    // Hulpmiddelen voor handmatige scans bestaan alleen in de lokale Astro-server.
    {
      name: 'interne-scan',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command !== 'dev') return;
          injectRoute({
            pattern: '/intern/ai-scan',
            entrypoint: './src/internal/scan.astro',
            prerender: false,
          });
          for (const name of ['ai-scan', 'ai-vermeldingen']) {
            injectRoute({
              pattern: '/api/' + name,
              entrypoint: './src/internal/api/' + name + '.ts',
              prerender: false,
            });
          }
        },
      },
    },
    mdx(),
    // React: het chat-eiland gebruikt @ai-sdk/react (useChat). Het eiland levert
    // zijn runtime alleen op pagina's waar het staat (de homepage).
    react(),
    sitemap({
      // A clean, modern lastmod helps crawlers; one entry per page.
      changefreq: 'monthly',
      priority: 0.7,
      // Noindex-routes horen niet in de sitemap: de bedankpagina en persoonlijke
      // voorstelpagina's onder /voor/.
      filter: (page) => !page.includes('/bedankt/') && !page.includes('/voor/'),
    }),
  ],

  // Native Astro v6 Fonts API (stable): self-hosts + subsets de fonts,
  // generates fallback metrics (zero CLS) and injects the preload links.
  fonts: [
    {
      // Inter komt uit het npm-pakket en niet van fontsource(): die levert nu een
      // versie met optische maten, die 25 KB groter is en grote letters anders tekent.
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [
              'U+0000-00FF',
              'U+0131',
              'U+0152-0153',
              'U+02BB-02BC',
              'U+02C6',
              'U+02DA',
              'U+02DC',
              'U+0304',
              'U+0308',
              'U+0329',
              'U+2000-206F',
              'U+20AC',
              'U+2122',
              'U+2191',
              'U+2193',
              'U+2212',
              'U+2215',
              'U+FEFF',
              'U+FFFD',
            ],
          },
        ],
      },
    },
    // Display-face: Instrument Serif voor h1/h2 en grote uitspraken. Romein én
    // cursief (de cursief draagt nadruk in koppen). Body en UI blijven Inter.
    {
      provider: fontProviders.fontsource(),
      name: 'Instrument Serif',
      cssVariable: '--font-display',
      weights: ['400'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  // Tasteful, fast page transitions by default; Astro disables these
  // automatically under prefers-reduced-motion.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
