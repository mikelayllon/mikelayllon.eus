// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL / SITE_BASE are set by the GitHub Pages workflow while the site lives on
// mikelayllon.github.io. On the final domain they stay empty.
const site = process.env.SITE_URL || 'https://mikelayllon.eus';
const base = process.env.SITE_BASE || '/';

// Internal links written in Markdown as "/koadernoa" get the base path prepended,
// so they keep working while the site lives under /mikelayllon.eus on GitHub Pages.
function rehypeBaseLinks() {
  const prefix = base.replace(/\/$/, '');
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const h = node.properties?.href;
      if (prefix && typeof h === 'string' && h.startsWith('/') && !h.startsWith('//') && !h.startsWith(prefix + '/')) {
        node.properties.href = prefix + h;
      }
    }
    (node.children || []).forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  markdown: { rehypePlugins: [rehypeBaseLinks] },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'eu',
        locales: { eu: 'eu', en: 'en' },
      },
    }),
  ],
});
