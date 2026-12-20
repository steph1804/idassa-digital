// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// lastmod za članke bloga (iz date / updated u frontmatteru)
const lastmod = {};
for (const f of fs.readdirSync('./src/content/blog')) {
  if (!f.endsWith('.md')) continue;
  const fm = fs.readFileSync(`./src/content/blog/${f}`, 'utf8').split('---')[1] || '';
  const m = fm.match(/^updated:\s*(.+)$/m) || fm.match(/^date:\s*(.+)$/m);
  if (m) lastmod[`https://idassa.digital/blog/${f.replace(/\.md$/, '')}/`] = new Date(m[1].trim().replace(/^["']|["']$/g, '')).toISOString();
}

export default defineConfig({
  site: 'https://idassa.digital',
  integrations: [sitemap({ filter: (page) => !page.includes('/poveznice/'), serialize(item) { if (lastmod[item.url]) item.lastmod = lastmod[item.url]; return item; } })],
});
