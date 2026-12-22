import rss from '@astrojs/rss';
import settings from '../data/settings.json';
import { getPublishedPoems } from '../lib/poems';

export async function GET(context) {
  const poems = await getPublishedPoems();

  return rss({
    title: settings.site_name,
    description: settings.description,
    site: context.site,
    items: poems.map((poem) => ({
      title: poem.data.title,
      pubDate: poem.data.date,
      description: poem.data.excerpt ?? '',
      link: `/poemas/${poem.id}/`,
    })),
    customData: '<language>es</language>',
  });
}
